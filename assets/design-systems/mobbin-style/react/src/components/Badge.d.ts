import React from 'react';
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
    onDismiss?: () => void;
    dismissLabel?: string;
}
export declare function Badge({ variant, children, onDismiss, dismissLabel, className, ...props }: BadgeProps): React.JSX.Element;
