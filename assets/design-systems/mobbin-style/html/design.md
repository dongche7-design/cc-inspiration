# Mobbin marketing style → HTML 开发规范

本包仅参考 `https://mobbin.com/` 营销官网在 2026-12-03 留存的 HTML / CSS，非预览外层界面或资源库应用。原始九节报告位于 `reference/website-style.md`，原始提取值在 `reference/source-extracted.json`。以下是供修改现有 HTML 使用的具体规则。

## 1. 颜色

白底 `#FFF`；正文和主操作 `#141414`；主操作 hover `#262626`；次级文字 `#707070`。浅灰面板 `rgb(64 64 64 / 6%)`，hover / 细边框 8%。蓝 `#0066FF` 用于链接与焦点；不把主 CTA 改成蓝色。所有颜色使用 `--mb-*` 语义变量。成功、警示、失败、禁用等补充值已在 `tokens.json` 的 origin 中区分。文字、图标与状态文案共同表达意义，不只靠颜色。

## 2. 字体与层级

官网为 Saans，本包使用系统无衬线栈替代，字形 / 换行会有差别。正文 16/22，字重 456，字距 .2px；按钮 16/22/600。展示标题随断点为 44 / 60 / 80，行高约 1，字重 652；区块标题 32/36 → 44/48；卡片标题 20/26/600 → 24/30/652。`mb-display`、`mb-heading`、`mb-body` 为可选的排版类。依据目标内容保留合理标题层级，不能把所有标题放大成 Hero。

## 3. 组件与状态

| 类别 | 类 / 规则 | 必要状态 |
| --- | --- | --- |
| Button | `mb-button` + `mb-button--primary/secondary/ghost/danger`；44px 高，16px 水平内边距，9999px 圆角；sm36px 是补充尺寸 | hover、active、focus-visible、原生 disabled、loading。操作用 button，导航保留 a href |
| Icon | `data-mb-icon`，或内联 / img 使用 `assets/icons/`；24×24 视框，2px 线宽 | 20/24px 常用尺寸；装饰 aria-hidden；图标按钮给明确名称 |
| Card | `mb-card--surface` / `mb-card--outline`，圆角24px；24px 内边距为组件补充 | 默认 / 选中 / Skeleton；容器不伪装成按钮；空态放清楚的解释和可用操作 |
| Search | label、16px 输入、44px 高、前缀搜索图标、清空、关联说明 | empty、filled、focus、loading、disabled、error；异步结果 / 空态由原业务提供 |
| Tabs | `mb-tabs__list/trigger/panel`；仅在需要时启用 data-mb-tabs | selected、unselected、disabled、focus；左右键 / Home / End 跳过禁用项；manual 激活可选 |
| Badge | 中性分类或品牌 / 成功 / 警示 / 失败；胶囊形 | 语义文案；可移除时按钮有名称并处理数据 / 焦点 |
| Header | 文本品牌、真实导航、操作区；≥768px 横排，窄屏披露菜单 | current、hover、focus、mobile collapsed / expanded、Escape 恢复焦点 |

具体可直接粘贴的 DOM 结构见 `snippets/`，完整 JS API 见 `START_HERE.md`。例子里的 ID 只是示例，重复使用需唯一化；原页面已有 ID 要保留。

## 4. 布局与留白

官网网格最大宽1728，侧距20，间距20，列数6 / 8 / 16，断点768 / 1200；官网营销区块间距80 / 120 / 160。普通业务页不照搬官网全部超大营销间距，依据原信息层级采用24、32、40、64px 局部节奏。本包可选 `mb-container` 最大1180、`mb-grid` 三列转单列，是便于普通 HTML 接入的补充布局。不要强行改成居中大 Hero 或删减原信息。

## 5. 表面与深度

以白底、细边框和透明浅灰面板分层；卡片默认没有投影。菜单可用 `0 8px 24px #0000001f`，覆盖层可用 `0 12px 80px #00000029`，二者为原 CSS 声明。只有浮层需要时才使用，不给每块内容加阴影。避免玻璃模糊、装饰性渐变、满屏彩色图标背景与 emoji。

## 6. 动效

150ms、`cubic-bezier(0,0,.2,1)` 用于背景色、文字色与交互反馈。轻微按压 .98、加载转圈和 Skeleton 是本次补充。尊重 prefers-reduced-motion。用户明确需要时，按 MOTION.md 使用首屏、模块入场、展示切换和页面转场；不把动画扩散到所有高频控件。原业务必要动效保留。

## 7. 响应式

至少检查375×812和1440px；768px 以下 Header 折叠、网格单列，Tabs 可换行，输入框字号不低于16px。长标题 / 链接允许合理换行，使用 min-width:0。不要用 overflow-x:hidden 掩盖宽度溢出。单文件内联后再次验证图片路径与导航目标。

## 8. 可访问与内容

真实 button / input / a；按钮默认 type=button，提交按钮保留 type=submit。输入框有 label，错误和提示通过 aria-describedby 关联；focus-visible 使用2px 蓝框，是本次补充。Tabs trigger 与 panel 对应，Header 当前项 aria-current。原文案、图片、链接、表单字段和业务术语保留；不要复制示例资源标题到目标业务里。说明尽量简短具体，反馈告诉用户发生了什么、下一步能做什么。

## 9. 改造流程 / Agent 提示

先读目标 HTML / CSS / JS，列出现有组件与状态，再把 Token 与样式映射到已有结构。保留业务相关选择器、ID 和事件逻辑；先解决旧 CSS 覆盖，再验证原功能。只迁移实际需要的组件；不凭风格包新增功能或改写内容。默认另存 `.mobbin.html`，需要单 HTML 时内联 CSS / JS / 通用图标。完整复制指令在 `APPLY_PROMPT.md`。

此包提供可开发的 HTML 外观与基础交互，不包含登录、API、路由或业务数据。字体 / 图标替代和补充值已标明，不能称为 Mobbin 官方源码。


## 页面模板与动效 1.1

读取 [MOTION.md](MOTION.md) 与 [motion-tokens.json](motion-tokens.json)。新增首屏标题 / 图标、滚动 Reveal、六宫格 / 图文分栏 / 案例横滑、展示层切换、真实加载门控和整页转场。首屏 / Reveal / 展示层参数有官网依据；加载门控与整页转场为独立补充，非官网路由源码。参考页 [motion-preview.html](motion-preview.html) 可离线重播和检查。
