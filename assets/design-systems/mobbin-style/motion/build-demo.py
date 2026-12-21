from pathlib import Path
import html,json,subprocess,argparse
root=Path(__file__).resolve().parent
workspace=root.parent
parser=argparse.ArgumentParser();parser.add_argument('--html-kit',type=Path);parser.add_argument('--react-kit',type=Path);args=parser.parse_args()
htmlkit=args.html_kit or (workspace/'mobbin-html-kit' if (workspace/'mobbin-html-kit').exists() else workspace/'html')
reactkit=args.react_kit or (workspace/'mobbin-ui-kit' if (workspace/'mobbin-ui-kit').exists() else workspace/'react')
subprocess.run([str(reactkit/'node_modules/.bin/esbuild'),str(root/'html-entry.js'),'--bundle','--format=iife','--target=es2020','--outfile='+str(htmlkit/'mobbin-motion.js')],check=True)
(htmlkit/'mobbin-motion.css').write_text((root/'motion.css').read_text())
items=[('灵感检索','search'),('界面收藏','bookmark'),('页面流程','list'),('组件片段','grid'),('主题规范','settings'),('协作交付','user')]
features=[]
for index,(title,icon) in enumerate(items):
 scenes=''.join(f'<div class="mb-scene" data-mb-scene="{number}"'+(' hidden' if number else '')+f'><div class="mini-app"><div class="mini-app__row"><span class="mini-app__icon" data-mb-icon="{glyph}"></span><div class="mini-app__line"></div></div><p class="mini-app__title">{title} · {label}</p><div class="mini-app__row"><div class="mini-app__line"></div></div><div class="mini-app__row"><div class="mini-app__line short"></div></div></div></div>' for number,(glyph,label) in enumerate([(icon,'整理'),('check','预览'),('heart','保留')]))
 features.append(f'<div data-mb-reveal><article class="mb-feature-tile"><div><h3 class="mb-feature-tile__title">{title}</h3><p class="mb-feature-tile__description">用一致的层级与节奏，组织这一类内容。</p></div><div class="mb-motion-deck" data-mb-deck data-mb-value="0" data-mb-preset="showcase"><div class="mb-scene-stack showcase-area">{scenes}</div><div class="tile-buttons"><button class="mb-button mb-button--ghost" type="button" data-mb-go="0" aria-label="{title}：整理">1</button><button class="mb-button mb-button--ghost" type="button" data-mb-go="1" aria-label="{title}：预览">2</button><button class="mb-button mb-button--ghost" type="button" data-mb-go="2" aria-label="{title}：保留">3</button></div></div></article></div>')
html_usage='''<link rel="stylesheet" href="mobbin.css">
<link rel="stylesheet" href="mobbin-motion.css">
<script src="mobbin.js" defer></script>
<script src="mobbin-motion.js" defer></script>
<!-- 显式标记才启用，不接管原页面已有路由。 -->
<section data-mb-reveal>现有模块内容</section>
<div data-mb-deck data-mb-value="first">
  <div class="mb-scene-stack">
    <section class="mb-scene" data-mb-scene="first">第一页</section>
    <section class="mb-scene" data-mb-scene="second" hidden>第二页</section>
  </div>
  <button type="button" data-mb-go="second">下一页</button>
</div>'''
react_usage='''import { HeroIntro, HeroLine, HeroIconSlot, Icon, Reveal,
  MotionDeck, MotionScene, PageTransition, LoadGate } from '@mtkit/mobbin-ui';
import '@mtkit/mobbin-ui/styles.css';

<Reveal><YourFeatureModule /></Reveal>
<MotionDeck value={page} preset="page">
  <MotionScene value="first"><Overview /></MotionScene>
  <MotionScene value="second"><Detail /></MotionScene>
</MotionDeck>
// 或接入你已有路由（不替换 router），由 pathname 驱动：
<PageTransition pageKey={pathname}>{routeContent}</PageTransition>
// loading 由你的数据请求状态驱动，绝不强制演示时长：
<LoadGate loading={pending}>{content}</LoadGate>'''
values={'@@BASE_CSS@@':(htmlkit/'mobbin.css').read_text(),'@@MOTION_CSS@@':(root/'motion.css').read_text(),'@@BASE_JS@@':(htmlkit/'mobbin.js').read_text(),'@@MOTION_JS@@':(htmlkit/'mobbin-motion.js').read_text(),'@@FEATURES@@':''.join(features),'@@TOKENS@@':(root/'motion-tokens.json').read_text().replace('</','<\\/'),'@@GUIDE@@':json.dumps((root/'MOTION.md').read_text(),ensure_ascii=False).replace('</','<\\/'),'@@HTML_USAGE@@':html.escape(html_usage),'@@REACT_USAGE@@':html.escape(react_usage)}
output=(root/'preview.template.html').read_text()
for key,value in values.items():output=output.replace(key,value)
assert '@@' not in output
(root/'preview.html').write_text(output)
(htmlkit/'motion-preview.html').write_text(output)
(root/'sample-data.json').write_text(json.dumps({'label':'随包示例数据已读取'},ensure_ascii=False))
(htmlkit/'sample-data.json').write_text((root/'sample-data.json').read_text())
print('Built motion preview:',root/'preview.html')
