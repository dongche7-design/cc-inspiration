import React from 'react';
import { Icon } from './Icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  loading?: boolean;
  loadingLabel?: string;
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'md', loading = false, loadingLabel = '处理中', disabled, children, className = '', type = 'button', ...props }, ref) {
  return <button {...props} ref={ref} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={`mb-button mb-button--${variant} mb-button--${size} ${className}`}>
    <span aria-hidden={loading || undefined} className={loading ? 'mb-button__content mb-button__content--hidden' : 'mb-button__content'}>{children}</span>
    {loading && <span className="mb-button__loading"><Icon name="loader" className="mb-spin" /><span className="mb-sr-only">{loadingLabel}</span></span>}
  </button>;
});

export interface IconButtonProps extends Omit<ButtonProps, 'children' | 'aria-label'> { label: string; children: React.ReactNode }
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ label, children, className = '', variant = 'ghost', ...props }, ref) {
  return <Button {...props} variant={variant} ref={ref} aria-label={label} title={label} className={`mb-icon-button ${className}`}>{children}</Button>;
});
