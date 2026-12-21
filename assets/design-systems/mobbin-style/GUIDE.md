# Mobbin Style

这是 CC 保存的第一套可复用设计系统，参考 Mobbin **营销官网**的白底、近黑主操作、透明浅灰面板和柔和圆角。适合资源 / 灵感平台、内容浏览页与简洁产品站。7 类基础组件、15 个布局与动效导出、32 个本地 SVG，同时提供普通 HTML 和 React 开发入口。不是 Mobbin 官方组件库。

## 先选择目标技术栈

| 需要做的事 | 应读取的入口 |
| --- | --- |
| 改一个普通 HTML / 交付单 HTML | [HTML 改造提示词](html/APPLY_PROMPT.md)、[HTML 接入说明](html/START_HERE.md)、[CSS](html/mobbin.css)、[JS](html/mobbin.js)、[片段](html/snippets.json) |
| 只提供一个参考文件给另一个 Agent | [完整单文件风格包](html/Mobbin-HTML-Style-Pack.html)，内嵌规范、Token、组件、图标、提示词 |
| 开发 / 修改 React 页面 | [React 改造提示词](react/APPLY_PROMPT.md)、[组件 API 与用法](react/README.md)、[组件源码](react/src/index.ts)、[package.json](react/package.json) |
| 安装现有 React 项目需要的组件 | [本地 npm 包](downloads/mtkit-mobbin-ui-0.2.0.tgz)，安装后导入 `@mtkit/mobbin-ui` 和 `@mtkit/mobbin-ui/styles.css` |
| 查看规范 / Token / 图标 | [设计规范](html/design.md)、[Token JSON](html/tokens.json)、[原始提取报告](html/reference/website-style.md)、[图标目录](html/assets/icons/) |
| 下载完整源包 | [HTML 复用包](downloads/mobbin-html-style-pack.zip)、[React 工程源包](downloads/mobbin-ui-kit-source.zip) |

本目录是跨聊天的源资产库。开发前复制所需资产到目标项目，或在目标项目安装此处的本地 npm 包。不要在本目录直接写业务页面；不依赖曾在工作区启动的 localhost 预览端口。

## HTML

HTML 用 `mb-theme` 作用域和 `mb-*` 组件类，无 React / npm 运行时依赖。读取目标代码，保留业务文字、资源、链接、ID 与原事件；已有交互优先沿用，只给缺失交互的组件加 data-mb-*。按 APPLY_PROMPT 修改，单文件交付可内联 CSS / JS / 图标。原页面图片、视频和数据接口不会因此自动离线。

## React、npm 与构建工具

React 组件包为 `@mtkit/mobbin-ui@0.2.0`，包含 TypeScript 声明、ESM 与打包 CSS。React 18.3.1 已验证；peer 范围包含 React 19，19 尚未单独验收。图标已本地包含。

在目标 React 项目运行 `npm install "本目录的绝对路径/downloads/mtkit-mobbin-ui-0.2.0.tgz"`，再导入组件和 CSS。已有业务构建方式照常保留。

`react/` 还保存独立工程：package.json、锁文件、TS / Vite 配置、构建 / 打包脚本、测试和组件预览。需要研究或重新构建时先将工程复制到目标位置，再运行 `npm ci`、`npm run dev`、`npm test`、`npm run build`。可选的离线审查页再生成依赖 baoyu-design，普通组件使用与 Vite 构建不依赖它。

## 共同规则与边界

- 主操作 #141414、hover #262626，白底，浅灰表面，44px 胶囊按钮、24px 卡片、16/22 正文，150ms 克制反馈。
- 设计原则 / 颜色大体一致，但 HTML 与 React 是各自版本的实现；使用目标分支的 Token / CSS，不同时加载两套。后续改动不要把某一分支的主题变量混入另一分支。
- Saans 使用系统字体替代，Lucide 替代官网通用图标。组件 API、状态色与缺失交互为独立补充；来源已标注。
- 基础证据采样于 2026-12-03，动效证据于 2026-12-04 通过公开营销首页 CSS / JS 与实时 DOM 核对，不宣称与今天官网逐像素一致。
- HTML 的 11 项检查和 React 的 22 项检查记录已随包保存；新业务页面仍需检查关键流程、响应式及可访问状态。

注册字段见 [manifest.json](manifest.json)；此处所有资源为本 Skill 内的持久副本。历史源码压缩包和 HTML / React 单独目录均保留，当前下载包已更新至本轮版本，另保留旧版 npm 包供回溯。

## 页面布局与动效 1.1

- [可重播的单文件预览](motion/preview.html)、[React 实际预览源码](react/demo/MotionLab.tsx)（Vite 启动后访问 `/?view=motion`）。
- [动效与布局说明](motion/MOTION.md)、[动效 Token](motion/motion-tokens.json)、[来源证据](motion/evidence/sources.json)。
- HTML：先加载基础 CSS / JS，再加载 [动效 CSS](html/mobbin-motion.css) 与 [运行时](html/mobbin-motion.js)，按 [片段](html/motion-snippets/) 显式启用。完整单文件风格包已内嵌以上动效资源、规则与片段。
- React：从同一个 `@mtkit/mobbin-ui@0.2.0` 导入 HeroIntro / Line / Support / IconSlot、Reveal / Group、MotionDeck / Scene、PageTransition、LoadGate；布局为 FeatureGrid / Tile / Split、StoryRail / Card。正常 CSS 导入已包含动效，不另加框架。
- 首屏分行入场、行内图标、Reveal、展示层参数来自官网；图标素材、轮换顺序和部分透明度做了适配。加载门控与整页进退场是独立补充实现，未宣称为官网统一预加载 / router 源码。
- LoadGate 绑定真实 Promise / loading，不强制等待；PageTransition 接收现有路由 pageKey。保留业务事件和可访问焦点，减少动态效果时即时显示，快速翻页只完成最后请求。动效按场景选择，不默认加到所有内容。

可调用示例：“用 CC 的灵感里的 Mobbin Style 改这个 HTML，包含首屏、模块滚动入场和页面转场；保留我的数据与路由。”新增其他设计系统仍各用独立 manifest，不会覆盖本系统。

## 品牌风格

[跨页观察](brand.json) 覆盖官网首页、关于和定价页。按场景查 style.rules 的适用条件和例外。1440px 页面里的标题字号只用于核对样本，接入时沿用组件的语义 Token 与响应式布局。
