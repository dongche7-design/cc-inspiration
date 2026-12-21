import { readFile, writeFile } from 'node:fs/promises';
const css = await readFile('tokens/theme.css', 'utf8');
const base = css.split('@media')[0];
const extensionStart = base.indexOf('/* Implementation extensions:');
const tokens = {};
for (const match of base.matchAll(/(--mb-[\w-]+)\s*:\s*([^;{}]+);/g)) {
  const [, name, value] = match;
  const origin = match.index > extensionStart || ['--mb-font', '--mb-focus'].includes(name) ? 'extension' : 'source-derived';
  tokens[name] = { value: value.trim(), origin, source: origin === 'extension' ? 'Independent implementation; README.md provenance table' : 'Mobbin marketing CSS captured 2026-12-03; see source-extracted.json' };
}
const responsive = [...css.matchAll(/@media\s*\(min-width:\s*(\d+)px\)\s*\{\s*:root\s*\{([^}]+)\}/g)].map(([, minWidth, content]) => ({ minWidth: Number(minWidth), overrides: Object.fromEntries([...content.matchAll(/(--mb-[\w-]+)\s*:\s*([^;{}]+);/g)].map(([, key, value]) => [key, value.trim()])) }));
await writeFile('tokens/tokens.json', JSON.stringify({ name: 'Mobbin Style UI', version: '0.2.0', source: 'https://mobbin.com/', capturedDate: '2026-12-03', scope: 'Public marketing homepage; independent component implementation', fontSubstitution: 'Saans → system sans-serif; no proprietary font bundled', tokens, responsive }, null, 2) + '\n');
