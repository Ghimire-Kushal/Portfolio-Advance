'use client';
import React from 'react';

type Variant = 'primary' | 'secondary';

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const shadowPrimary =
  '0 1px 2px 0 rgba(5,26,36,0.10), 0 4px 4px 0 rgba(5,26,36,0.09), 0 9px 6px 0 rgba(5,26,36,0.05), 0 17px 7px 0 rgba(5,26,36,0.01), inset 0 2px 8px 0 rgba(255,255,255,0.50)';
const shadowSecondary =
  '0 0 0 0.5px rgba(0,0,0,0.05), 0 4px 30px rgba(0,0,0,0.08)';

export default function Button({ children, variant = 'primary', href, onClick, className = '' }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-opacity hover:opacity-80 cursor-pointer select-none';
  const styles = {
    primary:   { background: '#051A24', color: '#fff',     boxShadow: shadowPrimary },
    secondary: { background: '#fff',    color: '#051A24',  boxShadow: shadowSecondary },
  };

  if (href) {
    return <a href={href} className={`${base} ${className}`} style={styles[variant]}>{children}</a>;
  }
  return <button onClick={onClick} className={`${base} ${className}`} style={styles[variant]}>{children}</button>;
}
