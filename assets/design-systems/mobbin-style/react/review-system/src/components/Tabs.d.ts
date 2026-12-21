import React from 'react';
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
    value?: string;
    defaultValue: string;
    onValueChange?: (value: string) => void;
    activationMode?: 'automatic' | 'manual';
}
export declare function Tabs({ value, defaultValue, onValueChange, activationMode, children, className, ...props }: TabsProps): React.JSX.Element;
export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {
    label: string;
}
export declare function TabsList({ label, className, onKeyDown, ...props }: TabsListProps): React.JSX.Element;
export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    value: string;
}
export declare const TabsTrigger: React.ForwardRefExoticComponent<TabsTriggerProps & React.RefAttributes<HTMLButtonElement>>;
export interface TabsPanelProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
}
export declare function TabsPanel({ value, className, ...props }: TabsPanelProps): React.JSX.Element;
