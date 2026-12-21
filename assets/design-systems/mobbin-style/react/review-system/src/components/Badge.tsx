import React from 'react';
import { Icon } from './Icon';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger';
  onDismiss?: () => void;
  dismissLabel?: string;
}
export function Badge({ variant = 'neutral', children, onDismiss, dismissLabel = '移除标签', className = '', ...props }: BadgeProps) {
  return <span {...props} className={`mb-badge mb-badge--${variant} ${className}`}>{children}{onDismiss && <button type="button" className="mb-badge__dismiss" aria-label={dismissLabel} onClick={onDismiss}><Icon name="x" size={12} /></button>}</span>;
}
