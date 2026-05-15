import { rmSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';

const root = process.cwd();
const targets = process.argv.slice(2);

for (const target of targets) {
  const absoluteTarget = resolve(root, target);
  const relativeTarget = relative(root, absoluteTarget);

  if (relativeTarget.startsWith('..') || isAbsolute(relativeTarget)) {
    throw new Error(`Refusing to clean outside the project: ${target}`);
  }

  rmSync(absoluteTarget, { recursive: true, force: true });
}
