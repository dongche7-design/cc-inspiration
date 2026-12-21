import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest';
import { createSceneDeck, createLoadGate, createHero, createReveal } from '../src/motion/core';
import { MotionDeck, MotionScene, PageTransition, LoadGate } from '../src';

let reduced = false;
let mediaListeners: (() => void)[] = [];
beforeEach(() => {
  vi.useFakeTimers(); reduced = false; mediaListeners = [];
  vi.stubGlobal('matchMedia', vi.fn(() => ({ get matches() { return reduced; }, addEventListener: (_event: string, callback: () => void) => mediaListeners.push(callback), removeEventListener: (_event: string, callback: () => void) => { mediaListeners = mediaListeners.filter(item => item !== callback); } })));
  Object.defineProperty(HTMLElement.prototype, 'animate', { configurable: true, writable: true, value: vi.fn((_frames, options) => {
    let complete: () => void = () => {};
    const finished = new Promise<void>(resolve => { complete = resolve; });
    const timer = setTimeout(complete, (options.duration || 0) + (options.delay || 0));
    return { finished, cancel: vi.fn(() => { clearTimeout(timer); complete(); }) };
  }) });
});
afterEach(() => { vi.clearAllTimers(); vi.useRealTimers(); vi.unstubAllGlobals(); });

function fixture() {
  const root = document.createElement('div'); root.dataset.mbDeck = ''; root.innerHTML = '<div class="mb-scene-stack"><section data-mb-scene="one"><h2>第一页</h2><button>旧页操作</button></section><section data-mb-scene="two" hidden><h2>第二页</h2></section><section data-mb-scene="three" hidden><h2>第三页</h2></section></div>'; document.body.append(root); return root;
}
describe('motion core', () => {
  it('rapid navigation settles only on the last requested page and hides outgoing actions', async () => {
    const root = fixture(), deck = createSceneDeck(root); const ends: string[] = [];
    root.addEventListener('mb:sceneend', (event: Event) => ends.push((event as CustomEvent).detail.value));
    const first = deck.go('two'); const last = deck.go('three');
    expect(root.querySelector('[data-mb-scene="two"]')).toHaveAttribute('inert');
    await vi.runAllTimersAsync(); await Promise.all([first,last]);
    expect(deck.value).toBe('three'); expect(ends).toEqual(['three']);
    expect(root.querySelector('[data-mb-scene="three"]')).not.toHaveAttribute('hidden');
    expect(root.querySelector('[data-mb-scene="one"]')).toHaveAttribute('hidden');
    expect(root.querySelector('[data-mb-scene="two"]')).toHaveAttribute('hidden');
    expect(root).toHaveAttribute('aria-busy','false'); deck.destroy(); root.remove();
  });
  it('keyboard / reduced-motion navigation is immediate, with heading focus when requested', async () => {
    const root = fixture(), deck = createSceneDeck(root); const animate = vi.mocked(HTMLElement.prototype.animate);
    await deck.go('two',{instant:true,focus:true}); expect(animate).not.toHaveBeenCalled(); expect(document.activeElement).toHaveTextContent('第二页');
    reduced = true; await deck.go('three'); expect(animate).not.toHaveBeenCalled(); expect(root).toHaveAttribute('aria-busy','false'); deck.destroy(); root.remove();
  });
  it('enabling reduced motion during a transition cancels all effects and unlocks the current page', async () => {
    const root = fixture(), deck = createSceneDeck(root); const pending = deck.go('two'); reduced = true; mediaListeners.forEach(callback=>callback()); await pending;
    expect(root).toHaveAttribute('aria-busy','false'); expect(root.querySelector('[data-mb-scene="two"]')).not.toHaveAttribute('hidden'); deck.destroy(); root.remove();
  });
  it('a rejected resource Promise still releases the loading gate and emits an error', async () => {
    const root=document.createElement('div'); root.innerHTML='<div data-mb-loader hidden></div><main data-mb-load-content>内容</main>'; document.body.append(root);
    const gate=createLoadGate(root); const errors=vi.fn(); root.addEventListener('mb:loaderror',errors);
    const pending=gate.waitFor(Promise.reject(new Error('resource failed'))); await vi.runAllTimersAsync(); await pending;
    expect(errors).toHaveBeenCalledTimes(1); expect(root.dataset.mbLoadState).toBe('ready'); expect(root.querySelector('main')).not.toHaveAttribute('inert'); expect(root.querySelector('[data-mb-loader]')).toHaveAttribute('hidden'); gate.destroy(); root.remove();
  });
  it('a stalled loader times out and cannot overwrite a newer request', async () => {
    const root=document.createElement('div'); root.innerHTML='<div data-mb-loader hidden></div><main data-mb-load-content>内容</main>'; const gate=createLoadGate(root,{maxWait:100}); const timedOut=vi.fn(); root.addEventListener('mb:loadtimeout',timedOut);
    gate.start(); await vi.runAllTimersAsync(); expect(timedOut).toHaveBeenCalledTimes(1); expect(root.dataset.mbLoadState).toBe('ready');
    let resolveOld: () => void = () => {}; const old=gate.waitFor(new Promise<void>(resolve=>{resolveOld=resolve;})); gate.start(); resolveOld(); await old;
    expect(root.dataset.mbLoadState).toBe('loading'); gate.destroy(); expect(vi.getTimerCount()).toBe(0);
  });
  it('focusing content during a scroll reveal immediately completes its animation', async () => {
    let enter: ((entries: { isIntersecting: boolean }[]) => void) | undefined;
    vi.stubGlobal('IntersectionObserver', class { constructor(callback: typeof enter) { enter=callback; } observe() {} disconnect() {} });
    const root=document.createElement('section'); root.innerHTML='<button>模块操作</button>'; document.body.append(root);
    const reveal=createReveal(root); expect(root.dataset.mbRevealState).toBe('pending'); enter?.([{isIntersecting:true}]); expect(vi.getTimerCount()).toBe(1);
    root.querySelector('button')!.focus(); await Promise.resolve(); expect(root.dataset.mbRevealState).toBe('visible'); expect(vi.mocked(HTMLElement.prototype.animate).mock.results.at(-1)!.value.cancel).toHaveBeenCalled(); reveal.destroy(); root.remove();
  });
  it('destroying hero / reveal removes timers, observers and pending visibility', () => {
    const root=document.createElement('section'); root.innerHTML='<span class="mb-hero-line">标题</span><span class="mb-hero-slot"><button data-mb-cycle><span data-mb-icon-layer>A</span><span data-mb-icon-layer>B</span></button></span>'; document.body.append(root);
    const hero=createHero(root); expect(vi.getTimerCount()).toBeGreaterThan(0); hero.destroy(); expect(vi.getTimerCount()).toBe(0);
    const reveal=createReveal(root); expect(root.dataset.mbRevealState).toBe('visible'); reveal.destroy(); expect(root).not.toHaveAttribute('data-mb-reveal-state'); root.remove();
  });
});

describe('React adapters', () => {
  it('MotionDeck uses controlled keys and preserves live React event handlers', async () => {
    const click=vi.fn(); const renderTree=(value:string)=><MotionDeck value={value}><MotionScene value="one"><button onClick={click}>原有操作</button></MotionScene><MotionScene value="two"><h2>详情</h2></MotionScene></MotionDeck>;
    const result=render(renderTree('one')); screen.getByRole('button',{name:'原有操作'}).click(); expect(click).toHaveBeenCalledTimes(1);
    result.rerender(renderTree('two')); await act(async()=>{await vi.runAllTimersAsync();}); expect(screen.getByRole('heading',{name:'详情'})).toBeVisible(); expect(screen.queryByRole('button',{name:'原有操作'})).toBeNull();
  });
  it('PageTransition removes the outgoing React tree after its exit completes', async () => {
    const result=render(<PageTransition pageKey="one"><h2>页面一</h2></PageTransition>);
    result.rerender(<PageTransition pageKey="two"><h2>页面二</h2></PageTransition>);
    expect(screen.getByText('页面一').closest('[data-mb-scene]')).toHaveAttribute('inert');
    await act(async()=>{await vi.runAllTimersAsync();}); expect(screen.queryByText('页面一')).toBeNull(); expect(screen.getByRole('heading',{name:'页面二'})).toBeVisible();
  });
  it('LoadGate responds to the real controlled loading state', async () => {
    const result=render(<LoadGate loading label="正在读取"><button>业务内容</button></LoadGate>); expect(screen.getByText('业务内容').closest('[data-mb-load-content]')).toHaveAttribute('inert');
    result.rerender(<LoadGate loading={false} label="正在读取"><button>业务内容</button></LoadGate>); await act(async()=>{await vi.runAllTimersAsync();}); expect(screen.getByText('业务内容').closest('[data-mb-load-content]')).not.toHaveAttribute('inert');
  });
});
