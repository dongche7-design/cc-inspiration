import React from 'react';

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: string;
  defaultValue: string;
  onValueChange?: (value: string) => void;
  activationMode?: 'automatic' | 'manual';
}
interface TabsContextValue { value: string; setValue: (value: string) => void; baseId: string; activationMode: 'automatic' | 'manual' }
const TabsContext = React.createContext<TabsContextValue | null>(null);
function useTabs() { const context = React.useContext(TabsContext); if (!context) throw new Error('Tabs 子组件必须放在 <Tabs> 内。'); return context; }
function tabId(baseId: string, value: string) { return `${baseId}-tab-${encodeURIComponent(value)}`; }
function panelId(baseId: string, value: string) { return `${baseId}-panel-${encodeURIComponent(value)}`; }
export function Tabs({ value, defaultValue, onValueChange, activationMode = 'automatic', children, className = '', ...props }: TabsProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const baseId = React.useId();
  const setValue = (nextValue: string) => { if (value === undefined) setInternalValue(nextValue); onValueChange?.(nextValue); };
  return <TabsContext.Provider value={{ value: value ?? internalValue, setValue, baseId, activationMode }}><div {...props} className={`mb-tabs ${className}`}>{children}</div></TabsContext.Provider>;
}
export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> { label: string }
export function TabsList({ label, className = '', onKeyDown, ...props }: TabsListProps) {
  const { activationMode } = useTabs();
  return <div {...props} role="tablist" aria-label={label} aria-orientation="horizontal" className={`mb-tabs__list ${className}`} onKeyDown={event => {
    onKeyDown?.(event);
    if (event.defaultPrevented || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'));
    const index = items.indexOf(event.target as HTMLButtonElement);
    if (index < 0 || !items.length) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
    items.forEach((item, i) => { item.tabIndex = i === nextIndex ? 0 : -1; });
    items[nextIndex].focus();
    if (activationMode === 'automatic') items[nextIndex].click();
  }} />;
}
export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { value: string }
export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(function TabsTrigger({ value, className = '', onClick, ...props }, ref) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return <button {...props} ref={ref} type="button" role="tab" id={tabId(tabs.baseId, value)} aria-controls={panelId(tabs.baseId, value)} aria-selected={selected} tabIndex={selected ? 0 : -1} className={`mb-tabs__trigger ${className}`} onClick={event => { onClick?.(event); if (!event.defaultPrevented) tabs.setValue(value); }} />;
});
export interface TabsPanelProps extends React.HTMLAttributes<HTMLDivElement> { value: string }
export function TabsPanel({ value, className = '', ...props }: TabsPanelProps) {
  const tabs = useTabs();
  return <div {...props} role="tabpanel" tabIndex={0} id={panelId(tabs.baseId, value)} aria-labelledby={tabId(tabs.baseId, value)} hidden={tabs.value !== value} className={`mb-tabs__panel ${className}`} />;
}
