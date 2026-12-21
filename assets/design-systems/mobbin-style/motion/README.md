# Mobbin Style · 页面与动效

打开 [preview.html](preview.html) 重播首屏、模块与页面切换。完整规范、来源与 HTML / React API 见 [MOTION.md](MOTION.md)，参数见 [motion-tokens.json](motion-tokens.json)。

可直接复用的独立运行时：core.js（ES Module）、html-entry.js / mobbin-motion.js（浏览器自动初始化），样式 motion.css。实际接入普通页面使用完整 HTML 分支的基础 CSS / 图标；React 从组件包导入。

build-demo.py 是可选预览生成器：使用相邻 React 工程已有 esbuild，读取相邻 HTML 工程。工作区目录名 mobbin-ui-kit / mobbin-html-kit 与保存后的 react / html 均可自动识别，也可通过 --react-kit / --html-kit 指定。浏览器使用不需要这些构建依赖。

官网可验证的首屏、滚动入场和展示层参数，与本包新增的加载门控及整页转场已分开标注。证据保存在 evidence；验证记录在 VALIDATION.json。预览中的慢请求与中性案例仅用于演示。
