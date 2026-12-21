// Optional authoring-tool integration. The npm package and Vite preview do not depend on it.
import { cp, mkdir, readFile, writeFile, readdir, copyFile, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { execFileSync } from 'node:child_process';
const skill = process.env.BAOYU_DESIGN_HOME ?? join(homedir(), '.codex/skills/baoyu-design');
const target = 'review-system';
await mkdir(target, { recursive: true });
for (const path of ['styles.css', 'tokens', 'src/components', 'src/motion', 'guidelines', 'README.md']) await cp(path, `${target}/${path}`, { recursive: true });
await rm(`${target}/src/motion/core.d.ts`, { force: true });
await copyFile('src/motion/core.js', `${target}/src/components/MotionCore.tsx`);
const motionFile = `${target}/src/components/Motion.tsx`;
await writeFile(motionFile, (await readFile(motionFile, 'utf8')).replace('../motion/core', './MotionCore'));
const run = (script, args = []) => execFileSync('node', [join(skill, 'agents', script), target, ...args], { stdio: 'inherit' });
run('compile-design-system.mjs');
const { namespace } = JSON.parse(await readFile(`${target}/_ds_manifest.json`, 'utf8'));
for (const name of await readdir(`${target}/src/components`)) {
  if (!name.endsWith('.card.html')) continue;
  const file = `${target}/src/components/${name}`;
  let html = await readFile(file, 'utf8');
  html = html.replace(/window\.MobbinUiKit_[a-f0-9]+/g, `window.${namespace}`);
  // Lower-case utility exports are intentionally not exposed by the review compiler.
  html = html.replace(',iconNames,', ',').replace('iconNames.map(icon =>', `${JSON.stringify(['search','x','check','plus','menu','loader','chevron-down','chevron-right','arrow-up-right','copy','download','heart','bookmark','grid','list','settings','user','external-link','alert-circle','info','check-circle','file-text','globe','code','more-horizontal','filter','arrow-left','bell','mail','lock','eye','trash'])}.map(icon =>`);
  await writeFile(file, html);
}
run('compile-design-system.mjs');
run('check-design-system.mjs');
run('build-preview.mjs', ['--out', resolve('preview.html'), '--title', 'Mobbin Style · 组件审查']);
for (const folder of ['public', 'site']) {
  await mkdir(folder, { recursive: true });
  await copyFile('preview.html', `${folder}/preview.html`);
}
