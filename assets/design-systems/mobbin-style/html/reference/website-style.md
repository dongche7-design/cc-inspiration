# Mobbin 官网首页：设计风格与 Design Token

来源：[https://mobbin.com/](https://mobbin.com/)。采集日期：2026-12-03（Asia/Shanghai）。**本报告分析官网公开营销首页；不使用 `/sites/.../preview` 或 `/discover` 外层工具界面的 Token。**

依据：重新获取的公开 HTML、2 份官网营销样式表、无痕窗口的真实官网截图；另一个独立浏览会话也确认最终 URL 为根首页。精确值来自 CSS 声明及 HTML class 绑定，不冒充 live computed style。原始值、alias、媒体条件与文件出处保存在 [tokens.json](tokens.json) 和 [evidence/sources.json](evidence/sources.json)。

截图为原生桌面浏览器窗口，3346×2158 图像像素，包含浏览器工具栏；未取得受控 1440×900 内容视口或移动端截图。移动端数值以下均标注为 CSS 规则 / 计算推导。Hover、focus、动效与无障碍未做完整运行验收。

![Mobbin 官网实际画面](images/homepage-browser.jpg)

[完整 Token 数据](tokens.json) · [CSS Token 摘录](tokens.css) · [HTML 与样式绑定](evidence/dom-style-bindings.json) · [样式表解析记录](evidence/parsed-css-rules.json)

## Visual Theme & Atmosphere

Mobbin 的官网是以设计参考内容为核心的产品营销站。它先用大号标题和图标替换动画表达设计生态，再通过真实屏幕、功能展示、客户故事、AI 接入和最终注册入口说明价值。

视觉基底是白色、近黑色与低透明度中性灰。彩色来自应用 Logo、品牌图像和真实界面素材；它们承载内容与活力。主 CTA 使用黑白对比，页面结构依靠排版、留白、浅灰容器和大圆角建立。

### Key Characteristics

- 居中的多行大标题，词语之间嵌入动态应用图标。
- 标题使用 Saans 可变字体及精细的非整数百字重。
- 白底、近黑文字、浅灰次级按钮与纯黑主操作。
- 真实屏幕内容和卡片组成主要视觉素材。
- 大留白由明确的营销间距 Token 按断点切换。
- 卡片圆角与页面底边圆角分别定义。
- 正文浅色区域与深色页脚组合；深色页脚不等于整站提供暗色切换。

## Color Palette & Roles

下列角色按官网 `.light` 语义映射解析。HSL 转 Hex 属于确定性格式换算；带 alpha 的 HSL 保留为原始权威值，Hex alpha 有 8 位量化误差。透明色不能当作固定的不透明灰使用。

| Hex / 原始 CSS | 角色 | Where seen / 来源 |
| --- | --- | --- |
| `#FFFFFF` | 页面主背景 | `--background-primary → --neutral-0`；main / Hero 的 `bg-background-primary` |
| `#141414` | 正文 / 标题 | `--text-primary → --neutral-100`；body 和 h1 |
| `#141414` | 主 CTA 背景 | `--background-inverse`；Join for free 的 `bg-background-inverse` |
| `#FFFFFF` | 主 CTA 文字 | `--text-inverse`；Join for free 的 `text-text-inverse` |
| `#262626` | 主 CTA hover / active 背景 | `--background-inverse-hover → --neutral-90`；官网按钮 class |
| `#707070` | 次级文字 | `--text-secondary → --neutral-60`；副标题 class |
| `#878787` | 三级文字 | `--text-tertiary → --neutral-50`；声明，不能推断首屏每个元素都使用 |
| `#4040400F` / `hsl(0 0% 25% / 6%)` | 次级分区表面 | `--background-secondary → --opacity-black-6` |
| `#40404014` / `hsl(0 0% 25% / 8%)` | 次级 CTA / 浅边界 | `--background-tertiary`、`--border-secondary`；See plans 的背景 class |
| `#0066FF` | 声明的品牌 / 链接色 | `--background-brand`、`--text-link-primary → --blue-70`；主 CTA 仍为黑色 |

### Notes

首屏应用图标中的紫、蓝、粉等属于展示内容，未自动提升为品牌主色。站点 CSS 包含通用 red / green / amber 等色阶，但没有把这些色阶都认定为官网首页正在使用的状态色。

## Typography Rules

官网的 `--font-saans` 来源于 HTML 根节点绑定的字体变量 class；CSS @font-face 声明 `saans`，字重范围 **100–900**，font-display 为 swap。Fallback 使用本地 Arial，并包含字形度量校正。CSS 另声明 Recital serif 栈，但本轮没有把未核验用途的 serif 栈当作默认正文字体。字体文件未打包分发。

### Hierarchy

表中顺序为 **字号 / 行高 / 字重 / 字距**。sm 默认；md 从 768px；lg 从 1200px。全部来自 `--mk-*` 原始声明。

| 类型 | sm | md ≥768px | lg ≥1200px |
| --- | --- | --- | --- |
| Hero 标题 | 44px / 48px / 652 / -.4px | 60px / 60px / 652 / -.6px | 80px / 80px / 652 / -.6px |
| 分区标题 | 32px / 36px / 652 / 0px | 44px / 48px / 652 / -.4px | 44px / 48px / 652 / -.4px |
| 最终 CTA 标题 | 32px / 36px / 652 / 0px | 44px / 48px / 652 / -.4px | 60px / 60px / 652 / -.6px |
| 卡片标题 | 20px / 26px / 600 / 0px | 24px / 30px / 652 / 0px | 24px / 30px / 652 / 0px |
| Hero 副标题 | 20px / 26px / 440 / 0px | 20px / 26px / 440 / 0px | 20px / 26px / 440 / 0px |
| 分区副标题 | 16px / 22px / 456 / .2px | 16px / 22px / 456 / .2px | 16px / 22px / 456 / .2px |

通用工具类：`.text-body` 为 **16px / 22px / 456 / 0.2px**；`.text-body-bold` 为 **16px / 22px / 600 / 0.2px**；`.text-compact` 为 **14px / 20px / 456 / 0.2px**；`.text-caption` 为 **12px / 16px / 456 / 0.2px**。这些工具类的定义与页面实际绑定分开保留。首页未确认 Mono 排版角色。

### Principles

- Hero 的实际 class 还覆盖了声明字号：`font-size: min(var(--mk-hero-title-size), calc((100vw - 40px) / 9.5)) !important`。
- Hero 另有 `leading-none!`，实际行高为 1；不能机械套用 sm 的 48px 行高。
- 根据上述 CSS 推导：375px 视口约 35.2632px / 35.2632px；768px 为 60px / 60px；1440px 为 80px / 80px。这是公式推导，非移动端实测。
- 保留 652、456、440 等变量字体字重，不自动四舍五入为 600、400。
- 首屏多行结构与动态 Logo 共同决定断行；换字体后需重新验证字宽。

## Component Stylings

### Buttons

| 类型 | 背景 / 文字 | 尺寸 | 状态与来源 |
| --- | --- | --- | --- |
| Join for free | `#141414` / 白色 | 高 44px，左右 padding 16px，圆角 9999px；16px / 22px、600 | `bg-background-inverse`、`text-text-inverse`、`h-44`、`px-16`、`rounded-full`、`text-body-bold` |
| See plans | `hsl(0 0% 25% / 8%)` / `#141414` | 同为高 44px / padding 16px / pill | `bg-background-tertiary`、`text-text-primary`；hover / active 绑定 tertiary-hover |
| Log in / 导航链接 | 透明 / `#141414` | 高 44px，按导航分别 padding 12px 或 16px | hover text-secondary；150ms 颜色过渡 |

按钮值由 HTML class 与对应 CSS 解析。没有为营销首页虚构 destructive 按钮。动态吸顶状态可能改变导航内 CTA 的显隐或表面，不能由默认注册按钮推断所有导航状态。

### Cards

官网专用 `--mk-card-radius: 24px` 由 `.rounded-card` 消费。main 自身另有 `.rounded-b-32`，只将底部两角设为 32px。两种圆角属于不同层级。页面还存在素材边框、演示屏幕和其他局部圆角；完整声明可查 evidence，不把所有容器强行统一为 24px。

### Inputs

官网的注册 CTA 是跳转链接。首屏下方展示的搜索框与设计资源库可能是演示内容，不能把图片中的控件当作营销首页可操作的原生 input。本轮没有导航到 signup 表单补测输入状态，故不输出伪造的输入框参数。

### Navigation

官网顶栏由品牌、MCP / Customers / Pricing、社交入口和 Log in 构成。HTML header 为 sticky / top-0，外层 h-0，不应把外层高度误解为可点击导航只有 0px。样式表定义 mobile-header-height:92px，768px 起改为 124px，1200px 起为 92px；它是布局变量，非本轮对可见栏高的实测。

### Image Treatment

真实屏幕、应用图标和产品卡片是主要视觉素材。Hero 图标穿插文字并随时间替换。保留图片、录屏和可交互元素之间的区别；不从素材像素推断其内部字体、间距或真实 Token。

### Distinctive

- 词语＋动态品牌图标组成的 Hero 标题。
- 横向应用图标 / 截图展示带，形成内容丰富度证据。
- 单一资源库中 Apps、Sites、Screens、Flows 等模块的卡片展示。
- AI / MCP 区域与客户案例，用产品画面和客户叙述补充能力说明。

## Layout Principles

### Spacing Scale

官网提供完整营销留白语义。下表为原始 `--mk-*` 值，按 sm / md / lg 切换，不来自预览页的 gap 频次。

| Token | sm | md ≥768px | lg ≥1200px |
| --- | --- | --- | --- |
| `--mk-hero-top` | 128px | 160px | 200px |
| `--mk-hero-bottom` | 40px | 64px | 80px |
| `--mk-hero-heading` | 24px | 32px | 40px |
| `--mk-cta-row` | 40px | 64px | 64px |
| `--mk-cta-heading` | 20px | 32px | 32px |
| `--mk-section` | 80px | 120px | 160px |
| `--mk-section-content` | 40px | 64px | 80px |
| `--mk-heading` | 20px | 20px | 20px |
| `--mk-final-cta` | 128px | 160px | 200px |

### Grid

官网主体网格 class 使用最大宽度 `--breakpoint-min-1728:1728px`，两侧 padding 20px、横向 gap 20px。默认 6 栏，768px 起 8 栏，1200px 起 16 栏。Hero 内容默认跨 6 栏；768px 起从第 2 栏跨 6 栏；1200px 起从第 3 栏跨 12 栏；1440px 起从第 4 栏跨 10 栏。以上是 HTML class 绑定和 CSS 规则，未把原生窗口截图像素宽度当成 CSS 布局宽度。

### Whitespace

首屏依靠 Hero top、标题组距、CTA row 与 Hero bottom 共同控制节奏。分区主要通过 section 80 / 120 / 160px 构造呼吸感；这比给每个元素增加随机 margin 更接近官网原本的组织方式。

### Radius Scale

确认的关键层级：营销卡片 24px；main 底角 32px；主次按钮 pill 9999px。其他圆角须结合对应元素单独选择。不要把资源库工具页的 28px 缩略图圆角当作官网卡片默认值。

## Depth & Elevation

### Levels

命名是本次整理，变量名及值为官网 CSS 声明。

| 整理名 | 原始 Token | Shadow |
| --- | --- | --- |
| flat | 普通页面与大块白色背景 | 主要依靠色差、留白、细边界；不添加通用重阴影 |
| image inset | `--shadow-image-inset-value` | `inset 0 0 0 .5px #0000001a`（浅色） |
| logo inset | `--shadow-logo-inset-value` | `inset 0 0 0 .5px #0000001a`（浅色） |
| dropdown | `--shadow-dropdown-value` | `0 8px 24px #0000001f`（声明，未打开对应浮层验收） |
| overlay | `--shadow-value` | `0 12px 80px #00000029`（声明） |

### Philosophy

主要信息分区保持平面。素材屏幕、Logo、浮层可以有局部阴影，页面的整体层次仍依赖排版、表面色和内容尺度。不要将阴影声明的存在解释为每张默认卡片都使用同一 elevation。

## Interaction & Motion

### Hover States

Join for free 的 hover / active 绑定 inverse-hover，浅色解析为 `#262626`。See plans 绑定 tertiary-hover；导航文字绑定 text-secondary。CSS 规则已确认，未逐项模拟鼠标与按压状态。

### Focus States

按钮 / 导航包含 focus-visible ring-4，ring 颜色为 `hsl(var(--blue-60) / 50%)`。颜色角色、ring 宽度和当前默认边框属于不同概念；未运行完整键盘与对比度验收。

### Transitions

全局默认时长 `.15s`；`.ease-out` 解析为 `cubic-bezier(0,0,.2,1)`。按钮使用 transition-colors；导航显式 duration-150。Logo 文字替换与展示区素材带存在动态视觉，本次未记录逐帧时序，不能给出无证据的动画周期。

样式表存在 prefers-reduced-motion 条件。官网也有 no-preference 下的平滑滚动规则；不将所有动画默认应用到 reduced-motion 用户。

## Responsive Behavior

### Breakpoints

| 宽度 | 来源与主要行为 |
| --- | --- |
| 默认 / sm | 营销 sm Token；6 栏；Hero 还受 vw 公式约束 |
| ≥768px | `:root` 切换 mk-md；8 栏；首屏标题上限 60px |
| ≥1200px | `:root` 切换 mk-lg；16 栏；首屏标题上限 80px |
| ≥1440px | Hero 内容列位置与跨度调整 |
| 1728px | 内容最大宽度 Token；不是所有内容都扩展到该宽度 |

CSS 还包含 560、720、840、980、1024、1280、1536、1920px 等局部规则，不能据此宣称每个断点都影响 Hero。

### Touch Targets

主 / 次 CTA 的 class 高度为 44px。其他入口的实际可点击区域未在受控移动视口核验；不声明全站触控目标已通过验收。

### Collapsing Strategy

响应式标题、留白语义与网格栏数共同变化。大屏由16栏上的窄居中 Hero 构图控制行宽；小屏使用6栏与字号上限公式。没有移动端实测截图，因此复杂内容的最终堆叠顺序应在复用前验证。

### Image Behavior

Hero 图标与截图素材随布局重排。不能把营销预览素材中的小屏内容，当作官网本身的移动端页面截图。

### Theme Scope

公开 HTML 根为 `.light`，真实截图也是浅色官网。页脚 / 局部区域使用深色语义；CSS 的 `.dark` 定义可以服务局部容器，不能据此声称官网会跟随系统暗色偏好整体切换。本轮未完成系统暗色偏好仿真。

## Agent Prompt Guide

### Quick Color Reference

```css
--page-bg: #FFFFFF;
--body-fg: #141414;
--secondary-fg: #707070;
--tertiary-fg: #878787;
--cta-bg: #141414;
--cta-fg: #FFFFFF;
--cta-hover: #262626;
--secondary-surface: hsl(0 0% 25% / 6%);
--secondary-action: hsl(0 0% 25% / 8%);
--declared-brand: #0066FF;
```

本段别名为报告整理；[tokens.css](tokens.css) 保留原站变量名和两档媒体覆盖。CSS 文件是参考摘录，不是完整的运行时主题包；字体变量、组件工具类与动效仍需工程实现。

### Example Prompts

1. 参考 Mobbin 官网的视觉组织：白底、Saans 或经过字宽校验的回退字体、近黑大标题、黑色 pill 主 CTA；图标与截图素材提供色彩。
2. 实现桌面营销 Hero：首屏字号上限80px、字重652、行高1，保留 `min(token, (100vw - 40px)/9.5)` 规则；不要直接使用资源库44px详情标题。
3. 以 24px 营销卡片圆角和 80 / 120 / 160px 分区留白组织功能与案例；在768px和1200px切换营销 Token。

### Iteration Guide

- 先保留排版和留白节奏，再替换内容与品牌素材。
- 品牌色声明与主 CTA 实际黑色分开处理。
- 字重652等值属于可变字体；替换字体必须检查支持范围。
- 根主题与局部深色区域独立验证。
- 不混用官网 `--mk-*` 与资源库预览页尺寸。
- 后续补测受控桌面 / 手机视口、hover / focus 与动效，再用于工程交付。
