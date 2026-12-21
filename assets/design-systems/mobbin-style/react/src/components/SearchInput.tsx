import React from 'react';
import { Icon } from './Icon';
import { IconButton } from './Button';

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onChange' | 'type'> {
  label: string;
  hideLabel?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  loading?: boolean;
  error?: string;
  hint?: string;
  clearLabel?: string;
  containerClassName?: string;
}
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput({ label, hideLabel = false, value, defaultValue = '', onValueChange, onSearch, loading = false, error, hint, clearLabel = '清空搜索', containerClassName = '', className = '', id, disabled, onKeyDown, 'aria-describedby': describedBy, ...props }, forwardedRef) {
  const generatedId = React.useId();
  const inputId = id ?? `search-${generatedId}`;
  const inputRef = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(forwardedRef, () => inputRef.current!);
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const currentValue = value ?? internalValue;
  const update = (nextValue: string) => { if (value === undefined) setInternalValue(nextValue); onValueChange?.(nextValue); };
  const message = error || hint;
  return <div className={`mb-search ${containerClassName}`}>
    <label htmlFor={inputId} className={hideLabel ? 'mb-sr-only' : 'mb-search__label'}>{label}</label>
    <div className="mb-search__control" data-disabled={disabled || undefined} data-invalid={!!error || undefined}>
      <Icon name="search" className="mb-search__prefix" />
      <input {...props} ref={inputRef} id={inputId} type="search" value={currentValue} disabled={disabled} aria-invalid={!!error || undefined} aria-busy={loading || undefined} aria-describedby={[describedBy, message ? `${inputId}-message` : ''].filter(Boolean).join(' ') || undefined} className={`mb-search__input ${className}`} onChange={event => update(event.target.value)} onKeyDown={event => { onKeyDown?.(event); if (!event.defaultPrevented && event.key === 'Enter' && !event.nativeEvent.isComposing && !loading) onSearch?.(currentValue); }} />
      <span className="mb-search__suffix">
        {loading ? <><Icon name="loader" className="mb-spin" /><span className="mb-sr-only" role="status">正在搜索</span></> : currentValue && <IconButton label={clearLabel} size="sm" disabled={disabled} onClick={() => { update(''); inputRef.current?.focus(); }}><Icon name="x" size={16} /></IconButton>}
      </span>
    </div>
    {message && <p id={`${inputId}-message`} className={`mb-search__message ${error ? 'mb-search__message--error' : ''}`} role={error ? 'alert' : undefined}>{message}</p>}
  </div>;
});
