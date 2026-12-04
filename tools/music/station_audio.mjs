// Fetches and converts the legally downloadable tracks of ZIN's music station (docs/music_station.md).
//
//   node tools/music/station_audio.mjs --work <empty dir for the downloaded originals> [--only id,id] [--force]
//
// Sources: Kevin MacLeod's incompetech library (the catalogue pieces.json gives each file name; the library is CC BY 4.0 per
// https://incompetech.com/music/royalty-free/faq.html), Scott Buckley's own library pages (the page's own "MP3 (Full Mix)" download link; the page must state CC BY 4.0)
// and Wikimedia Commons (the file's API record gives the original URL, SHA-1 and licence). Nothing is taken from a streaming
// site. Every track is converted to Ogg Vorbis (44.1 kHz stereo, quality 5, loudness -16 LUFS) into audio/source/music/ and
// recorded in audio/source/music/manifest.json with its source, licence, credit line and checksums. Originals stay in --work
// (they are large and re-fetchable from the recorded URL); their SHA-256 is in the manifest.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const DATA = path.join(ZIN, 'tools/content/data/music/station.json');
const OUT = path.join(ZIN, 'audio/source/music');
const args0 = process.argv.slice(2);
const MANIFEST = args0.includes('--manifest') ? path.resolve(args0[args0.indexOf('--manifest') + 1]) : path.join(OUT, 'manifest.json');
const BROWSER = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,*/*;q=0.8', 'Accept-Language': 'en-US,en;q=0.9',
};
const API_UA = { 'User-Agent': 'zin-music-fetch/1.0 (Hearts of Iron IV mod; Wikimedia API client)' };

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i < 0 ? null : args[i + 1]; };
const work = opt('work');
if (!work) throw new Error('--work <dir> is required');
const only = opt('only')?.split(',');
const force = args.includes('--force');
mkdirSync(work, { recursive: true });
mkdirSync(OUT, { recursive: true });

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function get(url, headers) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const r = await fetch(url, { headers, redirect: 'follow' });
    if (r.status === 429 || r.status >= 500) { await sleep(4000 * (attempt + 1)); continue; }
    if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
    return r;
  }
  throw new Error(`${url}: too many retries`);
}
const strip = (s) => s.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#8217;|&rsquo;/g, '’').replace(/\s+/g, ' ').trim();

async function fromBuckley(t) {
  const page = await (await get(t.source.page, BROWSER)).text();
  const text = strip(page);
  if (!/CC[- ]?BY\s*4\.0|Attribution 4\.0/i.test(text)) throw new Error(`${t.id}: the page does not state CC BY 4.0 (${t.source.page})`);
  const href = /href="(https:\/\/www\.scottbuckley\.com\.au\/library\/wp-content\/uploads\/[^"]+\.mp3)"/.exec(page)?.[1];
  if (!href) throw new Error(`${t.id}: no MP3 download link on ${t.source.page}`);
  const credit = new RegExp(`'?${t.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'? by Scott Buckley[^.]*\\. [^ ]*scottbuckley[^ ]*`, 'i').exec(text)?.[0];
  const buf = Buffer.from(await (await get(href, BROWSER)).arrayBuffer());
  const original = path.join(work, path.basename(href));
  writeFileSync(original, buf);
  return {
    original, originalName: path.basename(href), downloadUrl: href, pageUrl: t.source.page,
    licence: 'CC BY 4.0', licenceConfidence: 'stated on the track page and on the library terms page',
    credit: credit ?? `"${t.title}" by Scott Buckley - released under CC-BY 4.0. www.scottbuckley.com.au`,
    sha256Original: sha256(buf), bytesOriginal: buf.length,
  };
}

async function fromCommons(t) {
  const title = `File:${t.source.file}`;
  const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|sha1|size|extmetadata&titles=' + encodeURIComponent(title);
  const j = await (await get(api, API_UA)).json();
  const page = Object.values(j.query.pages)[0];
  const ii = page.imageinfo?.[0];
  if (!ii) throw new Error(`${t.id}: Commons has no file "${title}"`);
  const m = ii.extmetadata ?? {};
  const licence = m.LicenseShortName?.value ?? 'unknown';
  if (!/^(public domain|pd|cc0|cc by|cc-by|cc by-sa|cc-by-sa)/i.test(licence)) throw new Error(`${t.id}: licence "${licence}" is not on the allowed list`);
  const buf = Buffer.from(await (await get(ii.url, API_UA)).arrayBuffer());
  const sha1 = createHash('sha1').update(buf).digest('hex');
  if (sha1 !== ii.sha1) throw new Error(`${t.id}: SHA-1 differs from Commons (${sha1} vs ${ii.sha1})`);
  const original = path.join(work, path.basename(new URL(ii.url).pathname));
  writeFileSync(original, buf);
  const artist = strip(m.Artist?.value ?? '');
  const credit = m.Attribution?.value ? strip(m.Attribution.value) : null;
  return {
    original, originalName: path.basename(original), downloadUrl: ii.url, pageUrl: `https://commons.wikimedia.org/wiki/${encodeURI(title.replace(/ /g, '_'))}`,
    licence, licenceConfidence: 'read from the Commons file record (extmetadata LicenseShortName)',
    credit: /^cc by/i.test(licence) || /share|sa/i.test(licence) ? (credit ?? `${t.title}, ${artist || t.artist}. ${licence}. Via Wikimedia Commons.`) : null,
    commonsArtist: artist, sha256Original: sha256(buf), bytesOriginal: buf.length,
  };
}

let pieces;
async function fromIncompetech(t) {
  pieces ??= await (await get('https://incompetech.com/music/royalty-free/pieces.json', BROWSER)).json();
  const piece = pieces.find(p => p.title === t.source.title);
  if (!piece) throw new Error(`${t.id}: incompetech has no piece titled "${t.source.title}"`);
  const url = `https://incompetech.com/music/royalty-free/mp3-royaltyfree/${encodeURIComponent(piece.filename)}`;
  const buf = Buffer.from(await (await get(url, BROWSER)).arrayBuffer());
  const original = path.join(work, piece.filename);
  writeFileSync(original, buf);
  return {
    original, originalName: piece.filename, downloadUrl: url, pageUrl: `https://incompetech.com/music/royalty-free/index.html?isrc=${piece.isrc}`,
    licence: 'CC BY 4.0', licenceConfidence: 'the incompetech library licence (Creative Commons: By Attribution 4.0), stated on its FAQ page; the catalogue entry names no other licence',
    credit: `"${t.title}" Kevin MacLeod (incompetech.com), Licensed under Creative Commons: By Attribution 4.0 License http://creativecommons.org/licenses/by/4.0/`,
    sha256Original: sha256(buf), bytesOriginal: buf.length,
  };
}

function convert(inFile, outFile) {
  const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', inFile, '-vn', '-map_metadata', '-1',
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.4', '-ar', '44100', '-ac', '2', '-c:a', 'libvorbis', '-q:a', '5', outFile], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg failed for ${inFile}: ${r.stderr}`);
  const p = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', outFile], { encoding: 'utf8' });
  return Number.parseFloat(p.stdout);
}

const data = JSON.parse(readFileSync(DATA, 'utf8'));
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { note: 'Written by tools/music/station_audio.mjs and tools/music/ingest_owner.mjs.', tracks: {} };
const failures = [];
for (const t of data.tracks) {
  if (only && !only.includes(t.id)) continue;
  const outName = `zin_${t.id}.ogg`;
  const outFile = path.join(OUT, outName);
  if (!force && manifest.tracks[t.id] && existsSync(outFile)) { console.log(`skip ${t.id}`); continue; }
  try {
    const src = await ({ buckley: fromBuckley, commons: fromCommons, incompetech: fromIncompetech }[t.source.kind])(t);
    const duration = convert(src.original, outFile);
    const ogg = readFileSync(outFile);
    manifest.tracks[t.id] = {
      title: t.title, artist: t.artist, group: t.group, kind: 'free-licence', file: `audio/source/music/${outName}`,
      pageUrl: src.pageUrl, downloadUrl: src.downloadUrl, originalName: src.originalName,
      licence: src.licence, licenceConfidence: src.licenceConfidence, credit: src.credit,
      sha256Original: src.sha256Original, bytesOriginal: src.bytesOriginal,
      sha256Ogg: sha256(ogg), bytesOgg: ogg.length, durationSeconds: Math.round(duration * 10) / 10,
      conversion: 'ffmpeg loudnorm I=-16 TP=-1.5 LRA=11, 0.4 s fade-in, 44.1 kHz stereo, libvorbis q5',
    };
    console.log(`ok   ${t.id}  ${manifest.tracks[t.id].licence}  ${manifest.tracks[t.id].durationSeconds}s  ${(ogg.length / 1e6).toFixed(1)} MB`);
    await sleep(1500);
  } catch (e) { failures.push(`${t.id}: ${e.message}`); console.log(`FAIL ${t.id}: ${e.message}`); }
}
// Merge into the file as it is now, so a run that overlaps another keeps the other's entries.
const latest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { note: manifest.note, tracks: {} };
latest.tracks = Object.fromEntries(Object.entries({ ...latest.tracks, ...manifest.tracks }).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(MANIFEST, JSON.stringify(latest, null, 1) + '\n');
if (failures.length) { console.log(`\n${failures.length} failed`); process.exitCode = 1; }
