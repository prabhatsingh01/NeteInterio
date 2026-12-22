import { existsSync } from 'node:fs';
import path from 'node:path';

/** Walks up from this file to the project folder, from both src/ and dist/. */
export function findRoot(start = import.meta.dirname): string {
  let dir = start;
  while (!existsSync(path.join(dir, 'client', 'package.json'))) {
    const parent = path.dirname(dir);
    if (parent === dir) return process.cwd();
    dir = parent;
  }
  return dir;
}
