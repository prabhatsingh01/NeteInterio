import { ArrowRight } from 'lucide-react';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { Link } from 'react-router';
import { useReveal } from '../lib/motion';
import { whatsapp } from '../data/site';

export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

interface RevealProps { children: ReactNode; kind?: 'rise' | 'wipe' | 'gable'; wait?: number; className?: string; as?: ElementType }
export function Reveal({ children, kind = 'rise', wait = 0, className, as: Tag = 'div' }: RevealProps) {
  const ref = useReveal<HTMLElement>();
  return <Tag ref={ref} data-reveal={kind} className={className} style={wait ? delay(wait) : undefined}>{children}</Tag>;
}

/** Keeps "60-day" and "45-point" from splitting at the hyphen. */
export function Unbroken({ children }: { children: string }) {
  return children.split(/(\d+-\w+)/).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

export function ArrowLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  return <Link to={to} className={`link ${className}`}>{children}<ArrowRight size={17} aria-hidden /></Link>;
}

/** Headline whose lines slide up from behind a mask when the page opens. */
export function MaskedLines({ lines, start = 100 }: { lines: ReactNode[]; start?: number }) {
  return lines.map((line, i) => <span className="line-mask" key={i} style={delay(start + i * 120)}><span>{line}</span>{i < lines.length - 1 && ' '}</span>);
}

export function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2.05 22l5.15-1.35A9.93 9.93 0 1 0 12.04 2Zm0 18.13c-1.5 0-2.96-.4-4.23-1.16l-.3-.18-3.06.8.82-2.98-.2-.31a8.2 8.2 0 1 1 6.97 3.83Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.17-.29.19-.54.06a6.75 6.75 0 0 1-3.37-2.94c-.25-.44.25-.4.73-1.35.08-.17.04-.31-.02-.44-.07-.12-.56-1.35-.77-1.84-.2-.49-.4-.42-.55-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.06 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74 1.58.68 2.2.74 2.98.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.22-.17-.5-.28Z" />
    </svg>
  );
}

export function WhatsAppLink({ href = whatsapp.general(), children, className = 'link' }: { href?: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}><WhatsAppIcon />{children}<span className="sr-only"> (opens WhatsApp)</span></a>;
}
