import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> { variant?: 'surface' | 'outline'; selected?: boolean }
export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card({ variant = 'surface', selected = false, className = '', ...props }, ref) {
  return <div {...props} ref={ref} className={`mb-card mb-card--${variant} ${className}`} data-selected={selected || undefined} />;
});
export function CardHeader({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`mb-card__header ${className}`} />; }
export function CardTitle({ className = '', ...props }: React.HTMLAttributes<HTMLHeadingElement>) { return <h3 {...props} className={`mb-card__title ${className}`} />; }
export function CardDescription({ className = '', ...props }: React.HTMLAttributes<HTMLParagraphElement>) { return <p {...props} className={`mb-card__description ${className}`} />; }
export function CardContent({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`mb-card__content ${className}`} />; }
export function CardFooter({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`mb-card__footer ${className}`} />; }
export function Skeleton({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div {...props} aria-hidden="true" className={`mb-skeleton ${className}`} />; }
