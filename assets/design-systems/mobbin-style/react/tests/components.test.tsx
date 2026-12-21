import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, Icon, IconButton, SearchInput, Tabs, TabsList, TabsTrigger, TabsPanel, Header, Badge } from '../src';

describe('Button', () => {
  it('defaults to a non-submitting button and forwards its ref', async () => {
    const submit = vi.fn(event => event.preventDefault());
    const ref = React.createRef<HTMLButtonElement>();
    render(<form onSubmit={submit}><Button ref={ref}>保存</Button></form>);
    await userEvent.click(screen.getByRole('button', { name: '保存' }));
    expect(submit).not.toHaveBeenCalled();
    expect(ref.current).toBe(screen.getByRole('button'));
  });
  it('blocks repeated actions while loading and exposes busy state', async () => {
    const action = vi.fn();
    render(<Button loading loadingLabel="正在保存" onClick={action}>保存</Button>);
    const button = screen.getByRole('button', { name: '正在保存' });
    await userEvent.click(button);
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(action).not.toHaveBeenCalled();
  });
});

describe('SearchInput', () => {
  it('clears an uncontrolled value and returns focus to its labelled input', async () => {
    const change = vi.fn();
    render(<SearchInput label="搜索资源" defaultValue="button" onValueChange={change} />);
    await userEvent.click(screen.getByRole('button', { name: '清空搜索' }));
    expect(screen.getByRole('searchbox', { name: '搜索资源' })).toHaveValue('');
    expect(screen.getByRole('searchbox')).toHaveFocus();
    expect(change).toHaveBeenLastCalledWith('');
  });
  it('supports controlled input and Enter submission; loading blocks search callbacks', async () => {
    const search = vi.fn();
    function Controlled() { const [value, setValue] = React.useState(''); return <SearchInput label="查询" value={value} onValueChange={setValue} onSearch={search} />; }
    const result = render(<Controlled />);
    await userEvent.type(screen.getByRole('searchbox'), 'card{Enter}');
    expect(search).toHaveBeenCalledExactlyOnceWith('card');
    result.rerender(<SearchInput label="查询" defaultValue="card" loading onSearch={search} />);
    await userEvent.type(screen.getByRole('searchbox'), '{Enter}');
    expect(search).toHaveBeenCalledTimes(1);
  });
  it('connects errors to the input and preserves custom descriptions', () => {
    render(<><p id="external">外部帮助</p><SearchInput label="查询" error="请重试" aria-describedby="external" /></>);
    const input = screen.getByRole('searchbox');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('外部帮助 请重试');
  });
});

function TabExample({ manual = false }: { manual?: boolean }) {
  return <Tabs defaultValue="a" activationMode={manual ? 'manual' : 'automatic'}><TabsList label="资源类型"><TabsTrigger value="a">全部</TabsTrigger><TabsTrigger value="b" disabled>禁用</TabsTrigger><TabsTrigger value="c">收藏</TabsTrigger></TabsList><TabsPanel value="a">所有资源</TabsPanel><TabsPanel value="b">暂不可用</TabsPanel><TabsPanel value="c">已收藏资源</TabsPanel></Tabs>;
}
describe('Tabs', () => {
  it('supports arrows, wraps around, skips disabled tabs, and links panels', async () => {
    render(<TabExample />);
    const all = screen.getByRole('tab', { name: '全部' });
    all.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: '收藏' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('收藏');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('已收藏资源');
    await userEvent.keyboard('{ArrowRight}');
    expect(all).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(screen.getByRole('tab', { name: '收藏' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}');
    expect(all).toHaveAttribute('aria-selected', 'true');
  });
  it('requires explicit activation in manual mode', async () => {
    render(<TabExample manual />);
    screen.getByRole('tab', { name: '全部' }).focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('所有资源');
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('已收藏资源');
  });
  it('controlled selection changes only after the parent updates it', async () => {
    const change = vi.fn();
    render(<Tabs value="a" defaultValue="a" onValueChange={change}><TabsList label="受控"><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger></TabsList><TabsPanel value="a">A 内容</TabsPanel><TabsPanel value="b">B 内容</TabsPanel></Tabs>);
    await userEvent.click(screen.getByRole('tab', { name: 'B' }));
    expect(change).toHaveBeenCalledWith('b');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('A 内容');
  });
});

describe('Header, icons and badges', () => {
  it('opens mobile navigation and returns focus to the toggle on Escape', async () => {
    render(<Header brand="Your site" links={[{ label: '资源', href: '#resources', current: true }]} />);
    const toggle = screen.getByRole('button', { name: '打开导航' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(screen.getByRole('button', { name: '关闭导航' })).toHaveAttribute('aria-expanded', 'true');
    screen.getByRole('link', { name: '资源' }).focus();
    await userEvent.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
    expect(screen.getByRole('link', { name: '资源' })).toHaveAttribute('aria-current', 'page');
  });
  it('keeps decorative icons hidden and exposes labelled icons and buttons', () => {
    render(<><Icon name="search" data-testid="decorative" /><Icon name="info" title="帮助" /><IconButton label="收藏"><Icon name="bookmark" /></IconButton></>);
    expect(screen.getByTestId('decorative')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('img', { name: '帮助' })).toBeVisible();
    expect(screen.getByRole('button', { name: '收藏' })).toBeVisible();
  });
  it('allows keyboard dismissal with an explicit accessible name', async () => {
    const dismiss = vi.fn();
    render(<Badge onDismiss={dismiss} dismissLabel="移除 React 标签">React</Badge>);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(dismiss).toHaveBeenCalledTimes(1);
  });
});
