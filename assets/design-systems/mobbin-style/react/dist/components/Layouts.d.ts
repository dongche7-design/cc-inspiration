import React from 'react';
export declare function FeatureGrid({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export interface FeatureTileProps extends React.HTMLAttributes<HTMLElement> {
    wide?: boolean;
}
export declare function FeatureTile({ wide, className, ...props }: FeatureTileProps): React.JSX.Element;
export interface FeatureSplitProps extends React.HTMLAttributes<HTMLElement> {
    reverse?: boolean;
}
export declare function FeatureSplit({ reverse, className, ...props }: FeatureSplitProps): React.JSX.Element;
export declare function StoryRail({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
export declare function StoryCard({ className, ...props }: React.HTMLAttributes<HTMLElement>): React.JSX.Element;
