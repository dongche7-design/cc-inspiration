#!/usr/bin/env python3
"""Regenerate the dependency-free HTML package using only Python's standard library."""
from pathlib import Path
import html
import json
import re

root = Path(__file__).resolve().parents[1]
icons = {}
for file in sorted((root / 'assets/icons').glob('*.svg')):
    icons[file.stem] = re.search(r'<svg\b[^>]*>([\s\S]*)</svg>', file.read_text())[1].strip()
license_text = (root / 'assets/icons/LICENSE').read_text().replace('*/', '* /')
runtime = '/* Selected Lucide SVG icons. Full attribution and license:\n' + license_text + '\n*/\n' + (root / 'mobbin.runtime.js').read_text().replace("const icons = window.__MOBBIN_HTML_ICONS__ || {};", 'const icons = ' + json.dumps(icons, ensure_ascii=False) + ';')
(root / 'mobbin.js').write_text('/* Includes selected Lucide icons; see assets/icons/LICENSE. */\n' + runtime)
snippets = {file.stem: file.read_text() for file in sorted((root / 'snippets').glob('*.html'))}
(root / 'snippets.json').write_text(json.dumps(snippets, ensure_ascii=False, indent=2) + '\n')
css = (root / 'mobbin.css').read_text()
json_script = lambda value: json.dumps(value, ensure_ascii=False).replace('</', '<\\/')
components = []
for index, name in enumerate(['button', 'icon', 'card', 'search', 'tabs', 'badge', 'header'], 1):
    extra = ''
    if name == 'button':
        extra = '<button id="demo-save" class="mb-button mb-button--secondary" type="button">点击体验加载</button>'
    if name == 'search':
        extra = '<div class="mb-row demo-controls"><button class="mb-button mb-button--secondary mb-button--sm" type="button" data-demo-state="default">默认</button><button class="mb-button mb-button--secondary mb-button--sm" type="button" data-demo-state="loading">加载</button><button class="mb-button mb-button--secondary mb-button--sm" type="button" data-demo-state="error">错误</button><button class="mb-button mb-button--secondary mb-button--sm" type="button" data-demo-state="disabled">禁用</button></div><p id="demo-search-result" role="status" class="mb-body mb-muted">输入组件名后按 Enter，体验搜索或空结果。</p>'
    components.append(f'''<section id="{name}" class="reference-section"><div class="section-heading"><span>0{index} / COMPONENT</span><h2>{name.title()}</h2></div><div class="example mb-stack">{snippets[name]}{extra}</div><details><summary>查看可复制 HTML</summary><pre><code>{html.escape(snippets[name])}</code></pre></details></section>''')
page = (root / 'preview.template.html').read_text()
replacements = {
    '@@CSS@@': css,
    '@@RUNTIME@@': runtime,
    '@@COMPONENTS@@': '\n'.join(components),
    '@@ICONS@@': ''.join(f'<div class="icon-cell"><span data-mb-icon="{name}" data-mb-size="24"></span><code>{name}</code></div>' for name in icons),
    '@@TOKENS@@': json_script(json.loads((root / 'tokens.json').read_text())),
    '@@SNIPPETS@@': json_script(snippets),
    '@@PROMPT@@': json_script((root / 'APPLY_PROMPT.md').read_text()),
    '@@DESIGN@@': json_script((root / 'design.md').read_text()),
    '@@PROMPT_TEXT@@': html.escape((root / 'APPLY_PROMPT.md').read_text()),
}
for key, value in replacements.items(): page = page.replace(key, value)
assert '@@' not in page
motion_css = (root / 'mobbin-motion.css').read_text()
motion_js = (root / 'mobbin-motion.js').read_text()
page = page.replace('</head>', '<style id="mb-kit-motion-css">' + motion_css + '</style></head>')
page = page.replace('</body>', '<script id="mb-kit-motion-runtime">' + motion_js + '</script><script id="mb-kit-motion-guide" type="application/json">' + json_script((root / 'MOTION.md').read_text()) + '</script><script id="mb-kit-motion-tokens" type="application/json">' + json_script(json.loads((root / 'motion-tokens.json').read_text())) + '</script></body>')
motion_snippets = {file.stem: file.read_text() for file in sorted((root / 'motion-snippets').glob('*.html'))}
page = page.replace('</body>', '<script id="mb-kit-motion-snippets" type="application/json">' + json_script(motion_snippets) + '</script></body>')
page = page.replace('<nav class="mb-header__nav" aria-label="风格包导航">', '<nav class="mb-header__nav" aria-label="风格包导航"><a href="./motion-preview.html">页面与动效</a>')
(root / 'preview.html').write_text(page)
(root / 'Mobbin-HTML-Style-Pack.html').write_text(page)
(root / 'README.md').write_text((root / 'START_HERE.md').read_text())
starter = f'''<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Your site</title><link rel="stylesheet" href="./mobbin.css"><script src="./mobbin.js" defer></script></head>
<body class="mb-theme" style="margin:0">{snippets['header']}
<main class="mb-container"><section id="overview" class="mb-section"><h1 class="mb-display">保留你的内容，<br>换上一套清晰的风格。</h1><p class="mb-body mb-muted">替换这里的标题和说明，再按需要组合已有组件。</p>{snippets['button']}</section>
<section class="mb-section" id="components"><h2 class="mb-heading">内容与组件</h2><div class="mb-stack">{snippets['search']}{snippets['tabs']}{snippets['card']}</div></section>
<section class="mb-section" id="tokens"><h2 class="mb-heading">统一的基础规范</h2><p class="mb-body mb-muted">白底 · 黑色主操作 · 24px 卡片 · 44px 按钮</p>{snippets['badge']}</section>
<section class="mb-section" id="usage"><h2 class="mb-heading">开始复用</h2><p class="mb-body mb-muted">先读 START_HERE.md，再按 APPLY_PROMPT.md 修改目标 HTML。</p><a class="mb-link" href="./START_HERE.md">查看接入说明</a></section></main></body></html>'''
(root / 'starter.html').write_text(starter)
single = starter.replace('<link rel="stylesheet" href="./mobbin.css">', f'<style>{css}</style>').replace('<script src="./mobbin.js" defer></script>', '')
single = single.replace('</body>', '<script>' + runtime + '</script></body>')
single = single.replace('<a class="mb-link" href="./START_HERE.md">查看接入说明</a>', '<p class="mb-body">在目标容器添加 mb-theme，按实际语义使用 mb-* 类；已有交互优先沿用。</p>')
(root / 'starter.single.html').write_text(single)
print(f'Built: {len(icons)} local icons, {len(snippets)} HTML component snippets, offline reference and starter pages.')
