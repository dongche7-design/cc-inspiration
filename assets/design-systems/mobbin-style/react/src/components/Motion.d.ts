import React from 'react';
export interface HeroIntroProps extends React.HTMLAttributes<HTMLElement> {
    replayKey?: string | number;
}
export declare function HeroIntro({ children, className, replayKey, ...props }: HeroIntroProps): React.JSX.Element;
export declare function HeroLine({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>): React.JSX.Element;
export declare function HeroSupport({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export interface HeroIconSlotProps {
    label: string;
    children: React.ReactNode;
}
export declare function HeroIconSlot({ label, children }: HeroIconSlotProps): React.JSX.Element;
export interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
    delay?: number;
    replayKey?: string | number;
}
export declare function Reveal({ delay, replayKey, className, ...props }: RevealProps): React.JSX.Element;
export interface RevealGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    stagger?: number;
    replayKey?: string | number;
}
export declare function RevealGroup({ stagger, replayKey, children, className, ...props }: RevealGroupProps): React.JSX.Element;
export interface MotionDeckProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
    preset?: 'page' | 'showcase';
    instant?: boolean;
}
export declare function MotionDeck({ value, preset, instant, children, className, ...props }: MotionDeckProps): React.JSX.Element;
export interface MotionSceneProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
}
export declare function MotionScene({ value, className, ...props }: MotionSceneProps): React.JSX.Element;
export interface PageTransitionProps extends React.HTMLAttributes<HTMLDivElement> {
    pageKey: string;
    focusHeading?: boolean;
    instant?: boolean;
}
export declare function PageTransition({ pageKey, children, focusHeading, instant, className, ...props }: PageTransitionProps): React.JSX.Element;
export interface LoadGateProps extends React.HTMLAttributes<HTMLDivElement> {
    loading: boolean;
    label?: string;
    maxWait?: number;
}
export declare function LoadGate({ loading, label, maxWait, children, className, ...props }: LoadGateProps): React.JSX.Element;
