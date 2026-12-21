# Mobbin HTML 风格复用包

**用途：把另一个现有 HTML 改为 Mobbin 官网参考风格。无需 React、npm、联网或构建步骤。**

1. 解压本包，把整个文件夹与目标 HTML 一起交给 Codex / Claude / Cursor。
2. 复制 `APPLY_PROMPT.md`，填入目标 HTML 路径，发送给 Agent。
3. Agent 先读 `design.md`、`tokens.json` 和 `snippets/`，再保留原内容与功能进行改造。
4. 需要单 HTML 交付时，让 Agent 把 `mobbin.css` / `mobbin.js` 内联进结果。图标已包含在 JS 中，不需要额外图片链接。

**只方便提供一个参考文件？** 直接把 `Mobbin-HTML-Style-Pack.html`（与 `preview.html` 内容相同）和目标 HTML 一起交给 Agent。参考页内嵌完整 CSS、JS、Token JSON、改造提示词和七类 HTML 片段；可以离线打开。

本包提供风格、组件和明确的改造约束。它不会仅靠引入一份 CSS 就自动识别任意 HTML 的卡片、Tabs 或导航；Agent 需要根据原页面结构映射样式，并处理原 CSS 冲突。

## 文件

| 文件 | 用途 |
| --- | --- |
| `APPLY_PROMPT.md` | 可直接复制的改造指令 |
| `design.md` | 视觉风格、布局、组件、状态和改造规则 |
| `mobbin.css` | Token + 七类组件 + 可选页面布局，无 @import 或远程依赖 |
| `mobbin.js` | 本地图标、Tabs 键盘、搜索清空、菜单、标签移除和加载 API |
| `tokens.json` | 每个 Token 的值和来源 |
| `snippets/*.html`、`snippets.json` | 七类可复制 HTML 组件 |
| `preview.html` | **完整单文件参考包**，内含所有规范与交互示例 |
| `starter.html` | 引用本地 CSS / JS 的页面骨架 |
| `starter.single.html` | 已内联 CSS / JS 的单文件骨架 |
| `assets/icons/` | 32 个 SVG + 完整许可证；可用内联 SVG、img 或 JS 图标 |
| `reference/` | 原始官网提取报告与 Token 证据 |
| `scripts/build.py` | 可选：修改素材后重新生成 JS、片段索引与单文件页；仅需 Python 3 |
| `CHECKS.md` | 本次验证情况 |

## 手动接入一个现有 HTML

在 `<head>` 的原样式之后引入：

```html
<link rel="stylesheet" href="./mobbin-html-kit/mobbin.css">
<script src="./mobbin-html-kit/mobbin.js" defer></script>
```

给 `<body>` 或要改造的局部容器**追加** `mb-theme`，保留原有 class / id：

```html
<body class="existing-page mb-theme">
  <button id="saveButton" class="existing-save mb-button mb-button--primary"
    type="button">保存更改</button>
</body>
```

`mb-theme` 是 Token 的作用域；不会修改页面外部的主题变量。CSS 只通过 `mb-*` 类启用组件规则，布局类同样需要显式添加。原样式若有更高优先级或内联属性，需要在目标 HTML 中逐项调整；不要大量追加 `!important`。

原页面按钮若使用子节点索引 / `innerHTML` 绑定逻辑，先核对代码再加包装；不需要图标和 loading 的按钮只添加类即可。

## JS API 与事件

JS 页面加载后自动初始化显式 `data-mb-*` 元素，可重复调用 `MobbinHTML.init(container)` 初始化新插入的节点。同一个容器不会重复绑定组件事件。无需交互的页面可以只用 CSS + 内联 / img SVG，不加载 JS。

```js
// 由真实业务的异步完成状态收尾，不使用固定延时冒充完成。
MobbinHTML.setLoading(saveButton, true, '正在保存');
try { await saveExistingData(); }
finally { MobbinHTML.setLoading(saveButton, false); }

MobbinHTML.setSearchState(searchContainer, {
  loading: false, disabled: false, error: '搜索失败，请重试', hint: ''
});
MobbinHTML.selectTab(tabsContainer, 'saved');
```

| 标记 / 事件 | 含义 |
| --- | --- |
| `data-mb-icon="search"` | 从 JS 内置的本地图标中渲染；`data-mb-size` 指定尺寸；独立含义用 `data-mb-label` |
| `data-mb-search` | 输入变化时同步清空按钮；清空后触发原生 input 事件并恢复焦点 |
| `data-mb-submit="event"` | **可选**：接管 Enter 并触发 `mb:search`，`event.detail.value` 是搜索词；已有表单或 Enter 逻辑时省略该属性 |
| `data-mb-tabs` | `data-mb-tab` / `data-mb-panel` 值对应，自动 ARIA / roving tabindex；`mb:tabchange` 提供 `detail.value` |
| `data-mb-activation="manual"` | Tabs 用方向键只移动焦点，用 Enter / Space 确认 |
| `data-mb-header` | 菜单按钮与菜单用 `data-mb-menu-toggle` / `data-mb-menu` 标记；窄屏展开，Escape 关闭 |
| `data-mb-dismiss` | 移除最近的 Badge；先发可取消的 `mb:beforedismiss`，再发 `mb:dismiss`。业务若依赖数据删除，应取消默认行为后调用原业务函数 |

图标列表见 `MobbinHTML.iconNames` 或 `assets/icons/`。给多份片段里的 id 加唯一前缀；不要复制同一个 ID 到多个位置。已有 Tabs / 搜索 / 导航逻辑时只迁移外观，避免同时启用两套行为。

## 交付方式与范围

- 多文件：复制 CSS / JS / 需要的图片资源，修正相对路径。
- 单 HTML：将 CSS 放到 `<style>`，JS 放到 `</body>` 前 `<script>`；目标原有脚本、资源、表单与路由继续保留。内联 JS 中的图标不需要再复制 SVG 文件。
- “单文件风格包”不自动内联目标站点原有视频、图片或接口数据；这些按目标页面原有加载方式保留。
- 字体用系统字体替代 Saans，图标用 Lucide 替代；不是 Mobbin 官方组件库。字体和图标来源见 `THIRD_PARTY_NOTICES.md`。


## 页面布局与动效（1.1）

新增 [MOTION.md](MOTION.md)、[动效 Token](motion-tokens.json)、[动效 HTML 片段](motion-snippets/) 和 [可重播演示](motion-preview.html)。在基础 CSS / JS 之后加 mobbin-motion.css / mobbin-motion.js 即可。仅用基础组件时无需加载这一层。完整单文件参考已内嵌动效 CSS / JS、规范与 Token；其预览入口可查看所有新能力。
