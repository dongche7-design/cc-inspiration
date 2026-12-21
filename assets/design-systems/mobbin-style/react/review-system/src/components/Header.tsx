import React from 'react';
import { Icon } from './Icon';
import { IconButton } from './Button';

export interface HeaderLink { label: string; href: string; current?: boolean }
export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  brand: React.ReactNode;
  brandHref?: string;
  links?: HeaderLink[];
  actions?: React.ReactNode;
  navigationLabel?: string;
}
export function Header({ brand, brandHref = '/', links = [], actions, navigationLabel = '主导航', className = '', ...props }: HeaderProps) {
  const [expanded, setExpanded] = React.useState(false);
  const menuId = React.useId();
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const navRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const collapseOnDesktop = () => {
      if (media.matches) {
        if (document.activeElement === triggerRef.current) navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
        setExpanded(false);
      } else if (navRef.current?.contains(document.activeElement)) {
        triggerRef.current?.focus();
      }
    };
    media.addEventListener('change', collapseOnDesktop);
    return () => media.removeEventListener('change', collapseOnDesktop);
  }, []);
  return <header {...props} className={`mb-header ${className}`} onKeyDown={event => { props.onKeyDown?.(event); if (!event.defaultPrevented && event.key === 'Escape' && expanded) { setExpanded(false); triggerRef.current?.focus(); } }}>
    <a className="mb-header__brand" href={brandHref}>{brand}</a>
    <IconButton ref={triggerRef} className="mb-header__toggle" label={expanded ? '关闭导航' : '打开导航'} aria-expanded={expanded} aria-controls={menuId} onClick={() => setExpanded(!expanded)}><Icon name={expanded ? 'x' : 'menu'} /></IconButton>
    <div id={menuId} className="mb-header__menu" data-expanded={expanded}>
      <nav ref={navRef} aria-label={navigationLabel} className="mb-header__nav">{links.map(link => <a key={link.href} href={link.href} aria-current={link.current ? 'page' : undefined} onClick={() => { setExpanded(false); if (!window.matchMedia('(min-width: 768px)').matches) triggerRef.current?.focus(); }}>{link.label}</a>)}</nav>
      {actions && <div className="mb-header__actions">{actions}</div>}
    </div>
  </header>;
}
