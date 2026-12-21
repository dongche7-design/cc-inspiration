import { execFileSync } from 'node:child_process';
import { mkdir, copyFile } from 'node:fs/promises';
const result = JSON.parse(execFileSync('npm', ['pack', '--json'], { encoding: 'utf8' }));
const filename = result[0].filename;
for (const target of ['public', 'site']) {
  await mkdir(target, { recursive: true });
  await copyFile(filename, `${target}/${filename}`);
  await copyFile('README.md', `${target}/README.md`);
  await copyFile('tokens/tokens.json', `${target}/tokens.json`);
}
console.log(`Local package ready: ${filename}`);
