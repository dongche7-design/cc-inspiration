import React from 'react';
export interface HeaderLink {
    label: string;
    href: string;
    current?: boolean;
}
export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
    brand: React.ReactNode;
    brandHref?: string;
    links?: HeaderLink[];
    actions?: React.ReactNode;
    navigationLabel?: string;
}
export declare function Header({ brand, brandHref, links, actions, navigationLabel, className, ...props }: HeaderProps): React.JSX.Element;
