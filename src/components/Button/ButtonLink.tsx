import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import './Button.css';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  size?: 'md' | 'sm';
  className?: string;
}

/** Primary "Book a demo"-style CTA rendered as a router link. */
export default function ButtonLink({ to, children, size = 'md', className = '' }: ButtonLinkProps) {
  return (
    <Link to={to} className={`btn btn--primary btn--${size} ${className}`.trim()}>
      {children}
    </Link>
  );
}
