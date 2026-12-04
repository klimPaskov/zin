// Where the ZIN content builder reads and writes. The ZIN root comes from this file's location (tools/content/lib ->
// repository root); everything outside the repository is an environment variable whose default is the owner's
// machine, so a plain `node tools/content/build.mjs` keeps working there and another machine sets the variables.
//   HOI4_AGENT_TOOLS  hoi4-agent-tools checkout (shared atomic rewrite engine used by apply.mts)
//   ZIN_ART           art working directory: raw/ sheets, flags/ slices, jobs/ (provenance.jsonl), models/
//   ZIN_ART_WORKING   1 makes the builder read that working directory too (art lanes previewing their own sheets); unset, a build reads
//                     only the repository, so a build of one commit is the same bytes on any machine and whatever the lanes write
//   HOI4_GAME         Hearts of Iron IV install (modifier documentation)
//   ZIN_LORE_VAULT    the owner's lore vault export; when absent the copy already in docs/lore/vault/ is used
//   GPTIMAGE_LIB      gptimage library src/ directory (imagegen.mjs)
import { existsSync, readdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const slash = p => p.split(path.sep).join('/');
const env = (name, fallback) => slash(path.resolve(process.env[name] || fallback));

export const ZIN = slash(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'));
export const AGENT_TOOLS = env('HOI4_AGENT_TOOLS', 'C:/Users/klimp/Documents/Projects/hoi4-agent-tools');
export const ART = env('ZIN_ART', `${AGENT_TOOLS}/.tmp/zin-art`);
export const GAME = env('HOI4_GAME', 'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV');
export const LORE_VAULT = env('ZIN_LORE_VAULT', 'C:/Users/klimp/Downloads/ZIN_Lore_Vault');
// The installed release of HOI4 Agent Tools: HOI4_AGENT_TOOLS_RUNTIME, else the newest runtime-v<digits> folder the worker installed
// (a fixed version breaks when old runtimes are cleaned up).
const RUNTIMES = env('HOI4_AGENT_TOOLS_RUNTIMES', 'C:/Users/klimp/AppData/Local/hoi4-agent-tools');
const newestRuntime = () => {
  const names = existsSync(RUNTIMES) ? readdirSync(RUNTIMES).filter(n => /^runtime-v\d+$/.test(n) && existsSync(`${RUNTIMES}/${n}/node_modules/hoi4-agent-tools`)) : [];
  names.sort((a, b) => Number(b.slice(9)) - Number(a.slice(9)));
  return names.length ? `${RUNTIMES}/${names[0]}/node_modules/hoi4-agent-tools` : `${RUNTIMES}/runtime-v470/node_modules/hoi4-agent-tools`;
};
export const RELEASED_TOOL = process.env.HOI4_AGENT_TOOLS_RUNTIME || newestRuntime();
export const GPTIMAGE_LIB = env('GPTIMAGE_LIB', 'C:/Users/klimp/tools/gptimage/src');
// Generated sources already tracked in the mod: the fallback for any raw sheet or provenance missing from ART.
export const ART_SOURCE = `${ZIN}/art/source`;
// The staged tree never lives inside the repository.
export const DEFAULT_STAGING = slash(path.join(os.tmpdir(), 'zin-content-staged'));

// The art working directory is an explicit opt-in (ZIN_ART_WORKING=1). The job scripts of the art lanes keep writing to ART; the builder reads from it
// only when a lane asks to preview its own sheets. Every other build reads art/source/ alone, so a clean worktree is isolated.
export const ART_WORKING = process.env.ZIN_ART_WORKING === '1';
// A file of the working directory (rel under ART) when the opt-in is on and the file exists, otherwise null.
export const workingFile = rel => ART_WORKING && existsSync(`${ART}/${rel}`) ? `${ART}/${rel}` : null;

// A raw generated sheet: the copy tracked under art/source/ (with the opt-in, the working directory's sheet first).
export const rawFile = rel => workingFile(`raw/${rel}`) ?? `${ART_SOURCE}/${rel}`;
// ZIN_PROVENANCE names another provenance log to read (a private build that includes lines held back while a Linux window is open).
export const provenanceFile = () => process.env.ZIN_PROVENANCE || workingFile('jobs/provenance.jsonl') || `${ART_SOURCE}/provenance.jsonl`;

// Refuse a staging directory inside the repository: Staged.write() empties it first.
export function stagingDir(arg) {
  const dir = path.resolve(arg || DEFAULT_STAGING), rel = path.relative(ZIN, dir);
  if (rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))) throw new Error(`Staging directory must be outside the ZIN repository: ${dir}`);
  return dir;
}
