import React from 'react';
import { createHero, createReveal, createSceneDeck, createLoadGate, type DeckController, type LoadController } from '../motion/core';

const useClientLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;
export interface HeroIntroProps extends React.HTMLAttributes<HTMLElement> { replayKey?: string | number }
export function HeroIntro({ children, className = '', replayKey = 0, ...props }: HeroIntroProps) {
  const ref = React.useRef<HTMLElement>(null);
  useClientLayoutEffect(() => { const controller = createHero(ref.current!); return () => controller.destroy(); }, [replayKey]);
  return <section {...props} ref={ref} data-mb-hero="" className={`mb-hero-intro ${className}`}>{children}</section>;
}
export function HeroLine({ className = '', ...props }: React.HTMLAttributes<HTMLSpanElement>) { return <span {...props} className={`mb-hero-line ${className}`} />; }
export function HeroSupport({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`mb-hero-support ${className}`} />; }
export interface HeroIconSlotProps { label: string; children: React.ReactNode }
export function HeroIconSlot({ label, children }: HeroIconSlotProps) { return <span className="mb-hero-slot"><span className="mb-hero-slot-inner"><button className="mb-icon-cycle" type="button" data-mb-cycle="" aria-label={label}>{React.Children.map(children, (child, index) => <span key={index} data-mb-icon-layer="" aria-hidden="true">{child}</span>)}</button></span></span>; }

export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> { delay?: number; replayKey?: string | number }
export function Reveal({ delay = 0, replayKey = 0, className = '', ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  useClientLayoutEffect(() => { const controller = createReveal(ref.current!, { delay }); return () => controller.destroy(); }, [delay, replayKey]);
  return <div {...props} ref={ref} className={className} />;
}
export interface RevealGroupProps extends React.HTMLAttributes<HTMLDivElement> { stagger?: number; replayKey?: string | number }
export function RevealGroup({ stagger = 100, replayKey = 0, children, className = '', ...props }: RevealGroupProps) { return <div {...props} className={className}>{React.Children.map(children, (child, index) => <Reveal delay={index * stagger} replayKey={replayKey}>{child}</Reveal>)}</div>; }

export interface MotionDeckProps extends React.HTMLAttributes<HTMLDivElement> { value: string; preset?: 'page' | 'showcase'; instant?: boolean }
export function MotionDeck({ value, preset = 'page', instant = false, children, className = '', ...props }: MotionDeckProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const controller = React.useRef<DeckController | null>(null);
  const keys = React.Children.toArray(children).filter(React.isValidElement).map(child => (child.props as MotionSceneProps).value).join('|');
  useClientLayoutEffect(() => { controller.current = createSceneDeck(ref.current!, { value, preset, controls: false }); return () => { controller.current?.destroy(); controller.current = null; }; }, [keys, preset]);
  useClientLayoutEffect(() => { void controller.current?.go(value, { instant }); }, [value, instant, keys, preset]);
  return <div {...props} ref={ref} data-mb-deck="" className={`mb-motion-deck ${className}`}><div className="mb-scene-stack">{children}</div></div>;
}
export interface MotionSceneProps extends React.HTMLAttributes<HTMLDivElement> { value: string }
export function MotionScene({ value, className = '', ...props }: MotionSceneProps) { return <div {...props} data-mb-scene={value} className={`mb-scene ${className}`} />; }

export interface PageTransitionProps extends React.HTMLAttributes<HTMLDivElement> { pageKey: string; focusHeading?: boolean; instant?: boolean }
export function PageTransition({ pageKey, children, focusHeading = true, instant = false, className = '', ...props }: PageTransitionProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const last = React.useRef({ key: pageKey, children });
  const [previous, setPrevious] = React.useState<{ key: string; children: React.ReactNode } | null>(null);
  useClientLayoutEffect(() => { if (last.current.key !== pageKey) setPrevious(last.current); last.current = { key: pageKey, children }; }, [pageKey, children]);
  useClientLayoutEffect(() => {
    const deck = createSceneDeck(ref.current!, { value: previous?.key ?? pageKey, controls: false }); let active = true;
    if (previous && previous.key !== pageKey) void deck.go(pageKey, { focus: focusHeading, instant }).then(() => { if (active) setPrevious(null); });
    return () => { active = false; deck.destroy(); };
  }, [previous, pageKey, focusHeading, instant]);
  return <div {...props} ref={ref} data-mb-deck="" className={`mb-motion-deck ${className}`}><div className="mb-scene-stack">{previous && previous.key !== pageKey && <MotionScene key={previous.key} value={previous.key}>{previous.children}</MotionScene>}<MotionScene key={pageKey} value={pageKey}>{children}</MotionScene></div></div>;
}

export interface LoadGateProps extends React.HTMLAttributes<HTMLDivElement> { loading: boolean; label?: string; maxWait?: number }
export function LoadGate({ loading, label = '正在准备内容', maxWait = 10000, children, className = '', ...props }: LoadGateProps) {
  const ref = React.useRef<HTMLDivElement>(null); const controller = React.useRef<LoadController | null>(null);
  useClientLayoutEffect(() => { controller.current = createLoadGate(ref.current!, { maxWait }); return () => { controller.current?.destroy(); controller.current = null; }; }, [maxWait]);
  useClientLayoutEffect(() => { if (loading) controller.current?.start(); else void controller.current?.ready(); }, [loading, maxWait]);
  return <div {...props} ref={ref} className={`mb-load-gate ${className}`} data-mb-load-gate=""><div className="mb-page-loader" data-mb-loader="" hidden role="status" tabIndex={-1}><div className="mb-loader-dots" aria-hidden="true"><span /><span style={{ '--mb-dot': 1 } as React.CSSProperties} /><span style={{ '--mb-dot': 2 } as React.CSSProperties} /></div><span className="mb-loader-label">{label}</span></div><div data-mb-load-content="">{children}</div></div>;
}
