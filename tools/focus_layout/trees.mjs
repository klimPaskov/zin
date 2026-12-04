// The focus tree data the layout tools read and write: docs/design/focus/*.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const FOCUS_DIR = path.join(ZIN, 'docs/design/focus');
const { expandCopies, absolutePositions } = await import(pathToFileURL(path.join(ZIN, 'tools/content/lib/focus_model.mjs')).href);

export function readTrees() {
  return fs.readdirSync(FOCUS_DIR).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(FOCUS_DIR, f), 'utf8')));
}

// The root of each module a tree copies, as a compiled id: it keeps the row the tree's spec gives it.
export function moduleRoot(trees, cp) {
  const mod = trees.find(t => t.id === cp.from).focuses.filter(f => f.module === cp.module);
  const keys = new Set(mod.map(f => f.key));
  return { mod, root: mod.find(f => !(f.prerequisite ?? []).flat().some(k => keys.has(k))) };
}
export function pinnedFocuses() {
  const trees = readTrees(), pins = new Set();
  for (const t of trees) for (const cp of t.copy ?? []) pins.add(`zin_${t.id}_${moduleRoot(trees, cp).root.key}`);
  return pins;
}

// Effective absolute positions of every tree, copies expanded: Map tree id -> Map key -> { x, y }.
export function positions() {
  const { trees } = expandCopies(readTrees());
  return new Map([...trees].map(([id, t]) => [id, absolutePositions(t).pos]));
}
