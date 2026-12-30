'use client';

// Material Symbols Rounded (محمل في index.html)
export function Icon({ name, fill = false, className = '' }: { name: string; fill?: boolean; className?: string }) {
  return (
    <span className={`icon ${fill ? 'icon-fill' : ''} ${className}`} aria-hidden="true">
      {name}
    </span>
  );
}
