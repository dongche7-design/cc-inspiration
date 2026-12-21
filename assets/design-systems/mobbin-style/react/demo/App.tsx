import React from 'react';
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Header, Icon, IconButton, SearchInput, Skeleton, Tabs, TabsList, TabsPanel, TabsTrigger, iconNames, type IconName } from '../src';

const sections = [['overview', '概览', '01'], ['buttons', 'Button', '02'], ['icons', 'Icon', '03'], ['cards', 'Card', '04'], ['search', 'SearchInput', '05'], ['tabs', 'Tabs', '06'], ['badges', 'Badge', '07'], ['header', 'Header', '08'], ['tokens', 'Design Tokens', '09'], ['usage', '接入指南', '10']];
const resources: { title: string; type: string; description: string; icon: IconName }[] = [
  { title: 'Interface essentials', type: 'components', description: '用清晰的基础组件，搭起你的下一个界面。', icon: 'grid' },
  { title: 'A place for ideas', type: 'collections', description: '收集值得保留的细节，让好设计有迹可循。', icon: 'bookmark' },
  { title: 'A quieter workspace', type: 'components', description: '克制的层级与留白，让内容自然成为主角。', icon: 'file-text' }
];
const examples: Record<string, string> = {
  buttons: `<Button variant="primary" loading={saving} onClick={save}>保存更改</Button>\n<IconButton label="收藏"><Icon name="bookmark" /></IconButton>`,
  icons: `<Icon name="search" size={20} />\n<Icon name="info" title="使用说明" />\n<IconButton label="搜索"><Icon name="search" /></IconButton>`,
  cards: `<Card variant="outline">\n  <CardHeader>\n    <Badge>Collection</Badge>\n    <CardTitle>A place for ideas</CardTitle>\n    <CardDescription>收集值得保留的细节。</CardDescription>\n  </CardHeader>\n  <CardFooter><Button>查看集合</Button></CardFooter>\n</Card>`,
  search: `<SearchInput label="搜索资源" value={query}\n  onValueChange={setQuery} onSearch={search}\n  loading={loading} error={error} />`,
  tabs: `<Tabs defaultValue="all" onValueChange={setCategory}>\n  <TabsList label="资源类型">\n    <TabsTrigger value="all">全部</TabsTrigger>\n    <TabsTrigger value="saved">已收藏</TabsTrigger>\n  </TabsList>\n  <TabsPanel value="all">全部内容</TabsPanel>\n  <TabsPanel value="saved">收藏内容</TabsPanel>\n</Tabs>`,
  badges: `<Badge variant="success"><Icon name="check" size={12} />已就绪</Badge>\n<Badge onDismiss={remove} dismissLabel="移除 React 标签">React</Badge>`,
  header: `<Header brand="Your site" brandHref="/"\n  links={[{ label: '资源', href: '/resources', current: true }]}\n  actions={<Button onClick={signIn}>开始使用</Button>} />`
};

function Section({ id, title, description, children, code, extension = false }: { id: string; title: string; description: string; children: React.ReactNode; code?: string; extension?: boolean }) {
  const [expanded, setExpanded] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [copyError, setCopyError] = React.useState(false);
  const panelId = React.useId();
  return <section id={id} className="spec-section">
    <div className="section-heading"><div><div className="eyebrow">{String(sections.findIndex(item => item[0] === id) + 1).padStart(2, '0')} / COMPONENT</div><h2>{title}</h2><p>{description}</p></div>{extension && <Badge>补充规范</Badge>}</div>
    <div className="spec-demo">{children}</div>
    {code && <><div className="code-toolbar"><span>React · TypeScript</span><Button size="sm" variant="ghost" aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded(!expanded)}><Icon name="code" size={16} />{expanded ? '收起代码' : '查看代码'}</Button></div><div id={panelId} hidden={!expanded} className="code-block"><pre><code>{code}</code></pre><Button size="sm" variant="secondary" onClick={async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setCopyError(false); } catch { setCopyError(true); } }}><Icon name={copied ? 'check' : 'copy'} size={16} />{copied ? '已复制' : '复制代码'}</Button><span role="status">{copyError ? '复制不可用，请选中代码手动复制。' : copied ? '代码已复制' : ''}</span></div></>}
  </section>;
}

export function App() {
  const [notice, setNotice] = React.useState('');
  const noticeTimer = React.useRef<ReturnType<typeof setTimeout>>();
  const saveTimer = React.useRef<ReturnType<typeof setTimeout>>();
  React.useEffect(() => () => { clearTimeout(noticeTimer.current); clearTimeout(saveTimer.current); }, []);
  const notify = (message: string) => { setNotice(message); clearTimeout(noticeTimer.current); noticeTimer.current = setTimeout(() => setNotice(''), 2800); };
  const [query, setQuery] = React.useState('');
  const [category, setCategory] = React.useState('all');
  const [saved, setSaved] = React.useState<string[]>([]);
  const [saving, setSaving] = React.useState(false);
  const [iconQuery, setIconQuery] = React.useState('');
  const [searchState, setSearchState] = React.useState('default');
  const [inputValue, setInputValue] = React.useState('');
  const [badgeVisible, setBadgeVisible] = React.useState(true);
  const filtered = resources.filter(item => (category === 'all' || item.type === category) && `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase()));
  const save = () => { setSaving(true); saveTimer.current = setTimeout(() => { setSaving(false); notify('示例保存完成'); }, 1400); };
  return <>
    <a className="skip-link" href="#main">跳到主要内容</a>
    <div className="site-top"><Header brand="Mobbin style" brandHref="#overview" links={[{ label: '组件', href: '#buttons', current: true }, { label: 'Tokens', href: '#tokens' }, { label: '指南', href: '#usage' }]} actions={<><a className="text-link" href="?view=motion">页面与动效</a><span className="version">v0.2.0</span><Button onClick={() => document.getElementById('usage')?.scrollIntoView({ behavior: 'smooth' })}>开始开发</Button></>} /></div>
    <div className="docs-layout">
      <aside className="sidebar"><div className="sidebar-title">COMPONENT LIBRARY</div><nav aria-label="组件目录">{sections.map(([id, label, count]) => <a key={id} href={`#${id}`}><span>{label}</span><span>{count}</span></a>)}</nav><div className="sidebar-note"><span className="sidebar-dot" />Light theme<br /><span>React + TypeScript<br />7 类基础组件 · 32 个图标</span></div></aside>
      <main id="main">
        <section id="overview" className="overview"><div className="eyebrow">THE MINIMUM, MADE COMPLETE.</div><h1>更少的视觉噪声。<br /><span>更完整的开始。</span></h1><p className="hero-description">从 Mobbin 官网提炼的黑白、留白与柔和圆角，<br className="desktop-break" />整理成可以直接开发的组件与 Design Tokens。</p><div className="hero-meta"><Badge>7 类组件</Badge><Badge>32 个 SVG 图标</Badge><Badge><Icon name="check" size={12} />可交互预览</Badge></div>
          <div className="composition"><div className="composition-top"><div><span className="eyebrow">IN CONTEXT</span><h2>Your next starting point.</h2></div><IconButton label="查看已收藏数量" variant="secondary" onClick={() => notify(`已收藏 ${saved.length} 项`)}><Icon name="bookmark" /></IconButton></div><SearchInput label="搜索示例资源" hideLabel placeholder="搜索组件、灵感与集合…" value={query} onValueChange={setQuery} hint={query ? `找到 ${filtered.length} 项结果` : undefined} />
          <Tabs defaultValue="all" value={category} onValueChange={setCategory}><TabsList label="示例资源类型"><TabsTrigger value="all">全部</TabsTrigger><TabsTrigger value="components">组件</TabsTrigger><TabsTrigger value="collections">集合</TabsTrigger></TabsList>{['all', 'components', 'collections'].map(value => <TabsPanel key={value} value={value}>{filtered.length ? <div className="resource-grid">{filtered.map((item, index) => <Card key={item.title} variant="outline"><div className={`card-art card-art--${index}`}><Icon name={item.icon} size={36} /></div><CardHeader><Badge>{item.type === 'components' ? 'Components' : 'Collection'}</Badge><CardTitle>{item.title}</CardTitle><CardDescription>{item.description}</CardDescription></CardHeader><CardFooter><Button variant="secondary" size="sm" onClick={() => notify(`已打开示例：${item.title}`)}>查看详情</Button><IconButton size="sm" label={`${saved.includes(item.title) ? '取消收藏' : '收藏'} ${item.title}`} aria-pressed={saved.includes(item.title)} onClick={() => setSaved(saved.includes(item.title) ? saved.filter(title => title !== item.title) : [...saved, item.title])}><Icon name={saved.includes(item.title) ? 'check' : 'bookmark'} size={18} /></IconButton></CardFooter></Card>)}</div> : <div className="empty-state"><Icon name="search" size={28} /><h3>没有找到相关资源</h3><p>试试其他关键词，或清空当前搜索。</p><Button variant="secondary" onClick={() => setQuery('')}>清空搜索</Button></div>}</TabsPanel>)}</Tabs></div>
          <p className="source-note">独立参考实现，基于 Mobbin 营销官网；交互状态与组件 API 为本次补充。非 Mobbin 官方组件库。</p>
        </section>

        <Section id="buttons" title="Button" description="黑色主操作，浅灰次操作。44px 标准高度，胶囊圆角。" code={examples.buttons}>
          <div className="demo-row"><Button onClick={() => notify('主按钮已点击')}>开始使用</Button><Button variant="secondary" onClick={() => notify('次按钮已点击')}>查看方案</Button><Button variant="ghost" onClick={() => notify('轻量操作已点击')}>了解更多</Button><IconButton label="新增项目" variant="secondary" onClick={() => notify('已点击新增项目')}><Icon name="plus" /></IconButton></div>
          <div className="demo-row separated"><div className="state-example"><Button loading>保存更改</Button><span>Loading</span></div><div className="state-example"><Button disabled>暂不可用</Button><span>Disabled</span></div><div className="state-example"><Button loading={saving} onClick={save}><Icon name="check" size={18} />保存更改</Button><span>点击体验加载</span></div><div className="state-example"><Button size="sm" variant="secondary" onClick={() => notify('小尺寸按钮已点击')}>小尺寸</Button><span>36px · 补充尺寸</span></div><div className="state-example"><Button variant="danger" onClick={() => notify('危险操作样式示例，不执行删除')}>删除</Button><span>Danger · 补充状态</span></div></div>
          <p className="demo-hint">支持 Hover / Pressed / Focus-visible / Disabled / Loading。按 Tab 可检查焦点。</p>
        </Section>

        <Section id="icons" title="Icon" description="32 个本地 SVG，统一 24×24 视框与 2px 描边，支持尺寸和颜色继承。" code={examples.icons} extension>
          <SearchInput label="筛选图标" hideLabel placeholder="输入图标名，如 search、check…" value={iconQuery} onValueChange={setIconQuery} />
          <div className="icon-grid">{iconNames.filter(icon => icon.includes(iconQuery.toLowerCase())).map(icon => <button type="button" key={icon} className="icon-cell" onClick={async () => { try { await navigator.clipboard.writeText(`<Icon name="${icon}" />`); notify(`已复制 ${icon} 的用法`); } catch { notify(`图标名称：${icon}`); } }}><Icon name={icon} size={24} /><span>{icon}</span></button>)}</div>{!iconNames.some(icon => icon.includes(iconQuery.toLowerCase())) && <p role="status">没有匹配的图标。</p>}<p className="demo-hint">点击图标复制 JSX。使用 Lucide（ISC）替代图标，非官网原始图标资产。</p>
        </Section>

        <Section id="cards" title="Card" description="24px 圆角，浅灰底与细边框两种容器。内容通过子组件组合。" code={examples.cards}>
          <div className="three-columns"><Card><CardHeader><Badge>Surface</Badge><CardTitle>A clear hierarchy.</CardTitle><CardDescription>让标题、说明和操作各得其所。</CardDescription></CardHeader><CardFooter><Button size="sm" onClick={() => notify('卡片主操作已点击')}>查看内容</Button></CardFooter></Card><Card variant="outline" selected><CardHeader><Badge><Icon name="check" size={12} />已选择</Badge><CardTitle>Selected card.</CardTitle><CardDescription>选中是视觉状态，操作使用真实按钮。</CardDescription></CardHeader><CardFooter><Button size="sm" variant="secondary" onClick={() => notify('该卡片当前已选择')}>当前选择</Button></CardFooter></Card><Card variant="outline" aria-busy="true" aria-label="卡片内容加载中"><div className="skeleton-stack"><Skeleton className="skeleton-tag" /><Skeleton className="skeleton-title" /><Skeleton /><Skeleton className="skeleton-short" /></div><span role="status" className="mb-sr-only">正在加载卡片内容</span><CardFooter><Button size="sm" disabled>加载中</Button></CardFooter></Card></div>
        </Section>

        <Section id="search" title="SearchInput" description="16px 输入字号、真实标签、清空与焦点恢复，支持受控和非受控模式。" code={examples.search} extension>
          <div className="search-playground"><div><Tabs value={searchState} defaultValue="default" onValueChange={setSearchState}><TabsList label="搜索框状态"><TabsTrigger value="default">默认</TabsTrigger><TabsTrigger value="loading">加载</TabsTrigger><TabsTrigger value="error">错误</TabsTrigger><TabsTrigger value="disabled">禁用</TabsTrigger></TabsList>{['default', 'loading', 'error', 'disabled'].map(state => <TabsPanel key={state} value={state}><SearchInput label="搜索资源" placeholder="试着输入内容…" value={inputValue} onValueChange={setInputValue} onSearch={value => notify(value ? `提交搜索：${value}` : '请输入关键词后搜索')} loading={state === 'loading'} disabled={state === 'disabled'} error={state === 'error' ? '搜索暂时不可用，请重试。' : undefined} hint={state === 'default' ? '按 Enter 提交；清空后焦点回到输入框。' : undefined} /></TabsPanel>)}</Tabs></div><div className="state-note"><Icon name="info" /><p>空结果在上方组合示例中可直接体验。错误与提示通过 aria-describedby 关联，加载保留当前输入。</p></div></div>
        </Section>

        <Section id="tabs" title="Tabs" description="胶囊选项、单选状态；方向键切换，Home / End 跳转，跳过禁用项。" code={examples.tabs} extension>
          <Tabs defaultValue="overview"><TabsList label="组件文档"><TabsTrigger value="overview">概览</TabsTrigger><TabsTrigger value="usage">用法</TabsTrigger><TabsTrigger value="unavailable" disabled>暂不可用</TabsTrigger><TabsTrigger value="states">状态</TabsTrigger></TabsList><TabsPanel value="overview"><h3>Small pieces. A complete starting point.</h3><p>用同一套 Token 组织组件，让每个界面的层级保持一致。</p></TabsPanel><TabsPanel value="usage"><p>Tabs、TabsList、TabsTrigger 和 TabsPanel 配对使用；每组 value 保持一致。</p></TabsPanel><TabsPanel value="unavailable">此选项暂不可用。</TabsPanel><TabsPanel value="states"><div className="demo-row"><Badge variant="success">Selected</Badge><Badge>Default</Badge><Badge>Disabled</Badge></div><p>支持自动激活；异步内容可设 activationMode="manual"，用 Enter / Space 确认。</p></TabsPanel></Tabs>
        </Section>

        <Section id="badges" title="Badge" description="中性色承担分类，语义色只用于状态；文字和图标共同传达含义。" code={examples.badges} extension>
          <div className="demo-row"><Badge>Collection</Badge><Badge variant="brand">New</Badge><Badge variant="success"><Icon name="check" size={12} />已就绪</Badge><Badge variant="warning"><Icon name="info" size={12} />待确认</Badge><Badge variant="danger"><Icon name="alert-circle" size={12} />失败</Badge>{badgeVisible ? <Badge onDismiss={() => setBadgeVisible(false)} dismissLabel="移除 React 标签">React</Badge> : <Button size="sm" variant="ghost" onClick={() => setBadgeVisible(true)}>恢复标签</Button>}</div><p className="demo-hint">移除按钮有独立名称与键盘焦点；标签本身无需模拟按钮。</p>
        </Section>

        <Section id="header" title="Header" description="文本品牌、导航与操作区。在窄屏收起导航，支持 Escape 关闭并恢复焦点。" code={examples.header}>
          <div className="header-example"><Header brand="Your site" brandHref="#overview" navigationLabel="示例站点导航" links={[{ label: '资源', href: '#cards', current: true }, { label: '集合', href: '#tabs' }, { label: '关于', href: '#usage' }]} actions={<><Button variant="ghost" onClick={() => notify('登录入口示例')}>登录</Button><Button onClick={() => notify('开始使用入口示例')}>开始使用</Button></>} /></div><p className="demo-hint">768px 以下切换为菜单按钮。当前项使用 aria-current="page"。</p>
        </Section>

        <section id="tokens" className="spec-section"><div className="section-heading"><div><div className="eyebrow">09 / FOUNDATIONS</div><h2>Design Tokens</h2><p>原站提取值与补充值分开记录，可直接覆盖 CSS 变量。</p></div><Badge>CSS + JSON</Badge></div><div className="token-swatches">{[['#FFFFFF', 'Background', '--mb-bg'], ['#141414', 'Text / Action', '--mb-action'], ['#707070', 'Secondary', '--mb-text-muted'], ['#0066FF', 'Link / Focus', '--mb-focus']].map(([hex, label, token]) => <div className="swatch" key={token}><div style={{ backgroundColor: hex }} /><strong>{label}</strong><span>{hex}</span><code>{token}</code></div>)}</div><div className="token-grid"><div><span>Control</span><strong>44px</strong><code>--mb-control-height</code></div><div><span>Card radius</span><strong>24px</strong><code>--mb-radius-card</code></div><div><span>Body</span><strong>16 / 22</strong><code>--mb-body-size / leading</code></div><div><span>Motion</span><strong>150ms</strong><code>--mb-duration</code></div></div><p className="source-note">字体使用系统字体替代 Saans；语义色、小尺寸、禁用、按压和组件行为为补充规范。CSS 变量带 mb 前缀，组件样式不重置宿主全局元素。</p></section>

        <section id="usage" className="spec-section"><div className="section-heading"><div><div className="eyebrow">10 / QUICK START</div><h2>把风格带进项目。</h2><p>安装本地包，导入组件与样式，即可开始开发。</p></div></div><div className="install-block"><span>01 / 在你的 React 项目中</span><pre><code>npm install /绝对路径/mtkit-mobbin-ui-0.2.0.tgz</code></pre><span>02 / 导入组件与样式</span><pre><code>{`import { Button, Icon, Card, SearchInput } from '@mtkit/mobbin-ui';\nimport '@mtkit/mobbin-ui/styles.css';\n\n<Button onClick={save}><Icon name="check" />保存更改</Button>`}</code></pre></div><div className="usage-links"><a className="mb-button mb-button--primary" href="./mtkit-mobbin-ui-0.2.0.tgz" download><span className="mb-button__content"><Icon name="download" size={18} />下载组件包</span></a><a href="./README.md" className="text-link">查看完整接入文档</a><a href="./tokens.json" className="text-link" download>下载 Token JSON</a></div></section>
        <footer className="docs-footer"><span>Mobbin style · Minimal UI kit</span><span>Independent reference implementation · 2026.12</span></footer>
      </main>
    </div>
    <div className={`toast ${notice ? 'toast--visible' : ''}`} role="status" aria-live="polite">{notice && <><Icon name="check-circle" size={18} />{notice}</>}</div>
  </>;
}
