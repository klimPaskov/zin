// Takes the files the owner drops into C:/Users/klimp/Music/ZIN station/<mood>/ and slots them into the station.
//
//   node tools/music/ingest_owner.mjs [--drop "C:/Users/klimp/Music/ZIN station"] [--force]
//
// Layout of the drop folder: peace/, hopeful/, tension/, war/, losing/, and region/<region key>/ (cold_lands, north_lands,
// east_lands, west_lands, middle_lands, dark_lands, ember_lands, magical_lands, south_lands, lands_of_the_sun, tritons_islands,
// islands_of_the_south). File names read "Artist - Title.ext"; for "Artist - Album - 10 - Title.ext" the first part is the
// artist and the last part the title. mp3, flac, wav, ogg, m4a and opus are accepted.
// Each file is converted to Ogg Vorbis (44.1 kHz, quality 5, -16 LUFS) into audio/source/music/zin_owner_<slug>.ogg and
// recorded in audio/source/music/manifest.json as "owner-supplied, copyrighted" with the SHA-256 of the original and the ogg.
// The owner accepted the takedown risk of shipping these (answers 231 and 234); the files are never fetched from anywhere.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const OUT = path.join(ZIN, 'audio/source/music');
const MANIFEST = path.join(OUT, 'manifest.json');
const MOODS = ['peace', 'hopeful', 'tension', 'war', 'losing', 'region'];
const REGIONS = ['cold_lands', 'north_lands', 'east_lands', 'west_lands', 'middle_lands', 'dark_lands', 'ember_lands', 'magical_lands', 'south_lands', 'lands_of_the_sun', 'tritons_islands', 'islands_of_the_south'];
const EXT = new Set(['.mp3', '.flac', '.wav', '.ogg', '.m4a', '.opus']);

const args = process.argv.slice(2);
const drop = args.includes('--drop') ? args[args.indexOf('--drop') + 1] : 'C:/Users/klimp/Music/ZIN station';
const force = args.includes('--force');
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const slug = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40);

function parseName(file) {
  const base = path.basename(file, path.extname(file));
  const parts = base.split(' - ').map(s => s.trim()).filter(Boolean);
  if (parts.length < 2) return { artist: 'Unknown artist', title: base };
  return { artist: parts[0], title: parts[parts.length - 1] };
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p); else if (EXT.has(path.extname(name).toLowerCase())) yield p;
  }
}

if (!existsSync(drop)) throw new Error(`No drop folder at ${drop}`);
mkdirSync(OUT, { recursive: true });
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { note: 'Written by tools/music/station_audio.mjs and tools/music/ingest_owner.mjs.', tracks: {} };
let count = 0;
for (const file of walk(drop)) {
  const rel = path.relative(drop, file).split(path.sep);
  const mood = rel[0];
  if (!MOODS.includes(mood)) { console.log(`skip ${rel.join('/')}: the first folder must be one of ${MOODS.join(', ')}`); continue; }
  let regions = [];
  if (mood === 'region') {
    if (rel.length < 3 || !REGIONS.includes(rel[1])) { console.log(`skip ${rel.join('/')}: region files go in region/<region key>/`); continue; }
    regions = [rel[1]];
  }
  const { artist, title } = parseName(file);
  const id = `owner_${slug(title)}`;
  const outName = `zin_${id}.ogg`;
  const outFile = path.join(OUT, outName);
  const original = readFileSync(file);
  const shaIn = sha256(original);
  const prev = manifest.tracks[id];
  if (!force && prev && prev.sha256Original === shaIn && existsSync(outFile)) { console.log(`skip ${id}: unchanged`); continue; }
  const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', file, '-vn', '-map_metadata', '-1',
    '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.4', '-ar', '44100', '-ac', '2', '-c:a', 'libvorbis', '-q:a', '5', outFile], { encoding: 'utf8' });
  if (r.status !== 0) { console.log(`FAIL ${rel.join('/')}: ${r.stderr}`); process.exitCode = 1; continue; }
  const dur = Number.parseFloat(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', outFile], { encoding: 'utf8' }).stdout);
  const ogg = readFileSync(outFile);
  manifest.tracks[id] = {
    title, artist, group: mood, regions, kind: 'owner-supplied-copyrighted', file: `audio/source/music/${outName}`,
    pageUrl: null, downloadUrl: null, originalName: path.basename(file),
    licence: 'owner-supplied, copyrighted', licenceConfidence: 'the owner supplied the file and accepted the takedown risk (answers 231 and 234)',
    credit: `${title} - ${artist}`,
    sha256Original: shaIn, bytesOriginal: original.length, sha256Ogg: sha256(ogg), bytesOgg: ogg.length, durationSeconds: Math.round(dur * 10) / 10,
    conversion: 'ffmpeg loudnorm I=-16 TP=-1.5 LRA=11, 0.4 s fade-in, 44.1 kHz stereo, libvorbis q5',
  };
  console.log(`ok   ${id}  ${mood}${regions.length ? '/' + regions[0] : ''}  ${manifest.tracks[id].durationSeconds}s`);
  count++;
}
// Merge into the file as it is now, so a run that overlaps another keeps the other's entries.
const latest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : { note: manifest.note, tracks: {} };
latest.tracks = Object.fromEntries(Object.entries({ ...latest.tracks, ...manifest.tracks }).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(MANIFEST, JSON.stringify(latest, null, 1) + '\n');
console.log(`${count} owner file(s) ingested`);
