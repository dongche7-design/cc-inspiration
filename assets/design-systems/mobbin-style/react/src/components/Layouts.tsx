import React from 'react';
export function FeatureGrid({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`mb-feature-grid ${className}`} />; }
export interface FeatureTileProps extends React.HTMLAttributes<HTMLElement> { wide?: boolean }
export function FeatureTile({ wide = false, className = '', ...props }: FeatureTileProps) { return <article {...props} data-mb-span={wide ? 'wide' : undefined} className={`mb-feature-tile ${className}`} />; }
export interface FeatureSplitProps extends React.HTMLAttributes<HTMLElement> { reverse?: boolean }
export function FeatureSplit({ reverse = false, className = '', ...props }: FeatureSplitProps) { return <section {...props} data-mb-reverse={reverse} className={`mb-feature-split ${className}`} />; }
export function StoryRail({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`mb-story-rail ${className}`} />; }
export function StoryCard({ className = '', ...props }: React.HTMLAttributes<HTMLElement>) { return <article {...props} className={`mb-story-card ${className}`} />; }
