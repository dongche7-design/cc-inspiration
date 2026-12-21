# Mobbin Style · 最小组件包

独立实现的 React + TypeScript 组件包，参考 [Mobbin 营销官网](https://mobbin.com/) 的黑白层级、胶囊按钮、24px 卡片与克制动效。提供 Button、Icon、Card、SearchInput、Tabs、Badge、Header 七类组件和可交互预览。不是 Mobbin 官方组件库。

## 直接使用

在现有 React 项目中安装本目录提供的 `mtkit-mobbin-ui-0.2.0.tgz`：

```bash
npm install /绝对路径/mtkit-mobbin-ui-0.2.0.tgz
```

```tsx
import { Button, Icon, Card, CardHeader, CardTitle, CardDescription,
  CardFooter, SearchInput, Tabs, TabsList, TabsTrigger, TabsPanel,
  Badge, Header } from '@mtkit/mobbin-ui';
import '@mtkit/mobbin-ui/styles.css';

function Example() {
  return <Card>
    <CardHeader>
      <Badge>Collection</Badge>
      <CardTitle>A place for ideas</CardTitle>
      <CardDescription>收集值得保留的细节。</CardDescription>
    </CardHeader>
    <CardFooter><Button onClick={() => console.log('open')}>
      <Icon name="bookmark" />查看集合
    </Button></CardFooter>
  </Card>;
}
```

React / React DOM 是 peer dependencies；开发验证使用 React 18.3.1。包的 peer 范围包含 React 19，尚未另跑 React 19 验证。无运行时 UI 库、网络字体或远程图标依赖。ESM 包，提供 `.d.ts`，需要支持 CSS 导入的构建工具。SSR 可渲染；使用 Next.js App Router 时，在消费交互组件的文件顶部添加 `'use client'`，并在允许的位置导入 CSS。

## 本地运行和构建

```bash
npm ci
npm run dev       # http://127.0.0.1:4328/
npm test
npm run build     # dist/ 组件包；site/ 可部署预览
npm pack         # 生成本地 npm 安装包
npm run release:local # 构建并同步预览页的下载文件
```

`index.html` 是 Vite 开发入口，使用 HTTP 启动，不要直接双击。`site/index.html` 是构建后的多文件预览，同样通过 HTTP 运行。`preview.html` 是额外生成的单文件组件检查页，可以离线打开。正式使用优先导入 npm 包的 ESM 组件。

若需要重新生成离线审查页，安装 baoyu-design 后运行 `npm run review:build`；也可用 `BAOYU_DESIGN_HOME` 指定其路径。此可选脚本把组件复制到 `review-system/` 再编译，避免把测试与 Demo 入口混入审查包。正常开发、构建和 npm 安装不依赖该工具。

## 组件 API

| 组件 | 主要参数 | 行为与状态 |
| --- | --- | --- |
| Button | `variant`: primary / secondary / ghost / danger；`size`: sm / md；`loading`、`loadingLabel` | 默认 `type="button"`；loading 禁止重复触发并保留原内容宽度；原生 disabled；转发 ref 和 HTML 属性 |
| IconButton | Button 参数 + 必填 `label` + 图标 children | 按钮名称与 title 一致，44px / 36px 正方形点击区 |
| Icon | `name`: IconName；`size` 默认 20；`title`、SVG 属性 | 32 个本地 SVG；默认装饰性；title / aria-label 存在时可读；颜色继承 currentColor |
| Card | `variant`: surface / outline；`selected` | 容器本身没有点击行为；用标题链接或真实按钮完成操作；选中只增加视觉边框 |
| CardHeader / CardTitle / CardDescription / CardContent / CardFooter | 原生 HTML 属性、children、className | 使用组合内容，不把产品字段固化进组件；CardTitle 默认 h3，页面标题层级需由消费方安排 |
| Skeleton | 原生 div 属性 | 装饰性占位；消费方为卡片添加 aria-busy 和加载文案 |
| SearchInput | 必填 `label`；`hideLabel`；`value` / `defaultValue`；`onValueChange`；`onSearch`；`loading`、`disabled`、`error`、`hint` | 受控 / 非受控；清空后恢复输入焦点；Enter 回调；IME 合成期间不提交；label 与提示 / 错误关联；可转发 input ref |
| Tabs | `defaultValue`；可选 `value` / `onValueChange`；`activationMode`: automatic / manual | 受控 / 非受控，值应对应一个可用 Trigger。异步内容建议 manual |
| TabsList / TabsTrigger / TabsPanel | List 必填 `label`；Trigger / Panel 必填 `value`；Trigger 支持 disabled | 横向方向键循环，Home / End 跳首尾，跳过 disabled；manual 模式 Enter / Space 激活；ID 由 useId 生成，隐藏 Panel 保留挂载 |
| Badge | `variant`: neutral / brand / success / warning / danger；`onDismiss`、`dismissLabel` | 分类与状态；可选可访问移除按钮，消费方处理移除后的焦点与数据 |
| Header | `brand`、`brandHref`；`links`: label / href / current；`actions`、`navigationLabel` | ≥768px 横向；窄屏披露菜单；Escape 关闭并恢复焦点；当前链接 aria-current；真实链接正常导航 |

完整 TS 类型在 `dist/index.d.ts` 和 `dist/components/*.d.ts`。七类组件均接受 `className`，必要时用 CSS 变量覆盖主题；原生 HTML / ARIA 属性透传。

### 搜索与异步数据

```tsx
const [query, setQuery] = useState('');
<SearchInput label="搜索资源" value={query} onValueChange={setQuery}
  onSearch={search} loading={loading} error={error} />
```

`onSearch` 是 Enter 快捷回调，不会创建外层 form。若放进表单，使用表单 `onSubmit` 统一提交，并省略 `onSearch` 以免重复。业务负责请求、取消旧请求、错误重试与结果区域；空结果是页面内容，不写死在输入框里。loading 保持输入可编辑，阻止 Enter 回调，使用 disabled 彻底禁止输入。

### Tabs

```tsx
<Tabs defaultValue="all">
  <TabsList label="资源类型">
    <TabsTrigger value="all">全部</TabsTrigger>
    <TabsTrigger value="saved">已收藏</TabsTrigger>
  </TabsList>
  <TabsPanel value="all">所有资源</TabsPanel>
  <TabsPanel value="saved">已收藏资源</TabsPanel>
</Tabs>
```

## 状态覆盖

| 组件 | 已提供 |
| --- | --- |
| Button / IconButton | default、hover、pressed、focus-visible、disabled、loading |
| Card | surface、outline、selected、loading 占位；内容为空时组合空态 |
| SearchInput | empty、filled、focus、clear、loading、disabled、error、hint；预览含空结果 |
| Tabs | selected、unselected、hover、focus、disabled；自动 / 手动激活 |
| Badge | neutral / brand / success / warning / danger；可移除 |
| Header | desktop、mobile collapsed / expanded、current、hover、focus、Escape |
| Icon | decorative / labelled、20 / 24 等任意尺寸、继承颜色 |

不把状态作为静态图片：预览可搜索过滤、清空、收藏、切换 Tabs、触发加载、移除标签和打开移动菜单。部分持续加载 / 禁用示例用于并排审查。

## Visual foundations / 来源与补充

来源为 `research/getdesign-20261203/mobbin-official/`（本仓库内，2026-12-03 留存的官网 HTML / CSS 证据）。它不是 `/sites/.../preview` 外层壳或 `/discover` 应用。来源原始声明复制到 `tokens/source-extracted.json` 以便本包独立使用。

| 规则 | 来源 / 处理 |
| --- | --- |
| 白底 #FFF、黑文字 / CTA #141414、hover #262626、次级字 #707070、蓝 #0066FF | 官网 CSS 声明；蓝用于链接 / 焦点，不作为主 CTA 背景 |
| 浅灰面板 `rgb(64 64 64 / 6%)`、8% hover / border | 官网浅色主题声明 |
| CTA 44px 高、16px 水平留白、9999px 圆角，16/22/600 字体 | 官网按钮绑定 / 声明 |
| Card 圆角 24px、正文 16/22、150ms ease-out | 官网声明；卡片内容布局为补充组件结构 |
| Hero 44 / 60 / 80，断点 768 / 1200；标题与卡片字号 | 官网声明，保留到 Token；文档页采用更紧凑的阅读布局 |
| Saans | **没有打包专有字体**；使用系统无衬线栈，字形与排版宽度会有差异。若有合法授权，可覆盖 `--mb-font` |
| 32 个通用图标 | Lucide static 1.84.0，ISC；替代素材，不宣称是 Mobbin 原始图标 |
| sm36px、2px 焦点框、loading / disabled / press、语义色、Badge / Tabs / Search API | 本次开发补充，非官网完整组件源码还原 |
| Header 菜单与按钮 / 卡片子组件 API | 本次 React 实现，非 Mobbin 官方逻辑 |

用 `tokens/tokens.json` 查看每个变量的 value / origin / source；`tokens/theme.css` 是实现主题。圆角与透明浅灰提供分层，卡片不默认投影。Hero、文字优先层级和宽松留白优先；图标使用统一线宽，无 emoji。默认只有浅色主题，没有推断官网暗色模式。基础组件使用150ms交互反馈；需要首屏、滚动入场或展示层动画时，显式使用 MOTION.md 中的组件与 Token，尊重 reduced-motion。组件不含图片、公司 Logo 或插画；品牌位使用文本。

### 覆盖 Token

```css
/* 放在组件 CSS 之后，或限定到某个容器 */
.my-site { --mb-radius-card: 20px; --mb-font: 'Your licensed font', sans-serif; }
```

主题变量是全局 `:root` 默认值，组件类以 `mb-` 为前缀；不重置宿主 body / h1 / a。预览的全局样式只在 `demo/preview.css`，不打入组件包。

## Content fundamentals

短标题、直接的动作词和说明。按钮写“保存更改”“查看内容”；错误明确说明情况与下一步，例如“搜索暂时不可用，请重试”。组件不固化业务说法；默认可访问文案使用中文，可通过属性自定义。状态需要文字或图标配合，不只依赖颜色。

## 目录

- `src/components/`：React 源码、类型与各组件提示说明。
- `styles.css` → `tokens/theme.css` + `src/components/components.css` + `src/motion/motion.css`：唯一样式入口。
- `tokens/tokens.json`：带来源的实现 Token；`tokens/source-extracted.json`：原始提取证据。
- `assets/icons/`：32 个 SVG 与许可证。
- `demo/`：完整交互预览源码。
- `dist/`：ESM、TS 声明与打包 CSS，可用于业务项目。
- `site/`：构建预览，可作为静态站点部署。
- `preview.html`：离线单文件审查页，由设计系统工具生成。
- `tests/`：键盘、表单、加载防重复触发等行为测试。
- `SKILL.md`：后续 Agent 使用此组件包的约束。

## 边界

这是新站点的最小前端基础包。实际业务路由、数据接口、账号、权限及发布由消费项目实现。按钮示例的通知、收藏和假保存只服务于组件演示；构建的组件没有绑定这些假业务行为。上线前仍需结合真实页面做内容、对比度与设备验收。


## 页面布局与动效 0.2

详见 [MOTION.md](MOTION.md)，新增 HeroIntro / HeroLine / HeroSupport / HeroIconSlot、Reveal / RevealGroup、MotionDeck / MotionScene、PageTransition、LoadGate，以及 FeatureGrid / FeatureTile / FeatureSplit / StoryRail / StoryCard。共享内核无新增运行依赖。普通预览右上角“页面与动效”进入 `?view=motion` 的真实 React 演示；HTML 单文件动效演示在同目录交付包中。首屏 / 模块 / 展示层参数取自官网；资源门控 / 整页转场是补充能力，业务 router 保持不变。React 键盘触发的页面切换可传 `instant`，减少动态效果会自动即时收尾。
