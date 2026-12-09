/**
 * Small layout and typography primitives that carry the existing visual
 * system (ivory / navy / sage, Cormorant Garamond + Inter) so every page
 * looks the same without repeating inline style objects.
 */
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { color, font, maxWidth } from '../theme';
import { Picture, type PictureName } from './Picture';
import { isTodo } from '../../content/site.ts';

type Tone = 'ivory' | 'cream' | 'navy';
const bg: Record<Tone, string> = { ivory: color.ivory, cream: color.cream, navy: color.navy };

export function Container({ children, narrow, style }: { children: ReactNode; narrow?: boolean; style?: CSSProperties }) {
  return <div style={{ maxWidth: narrow ? '880px' : maxWidth, margin: '0 auto', ...style }}>{children}</div>;
}

export function Section({
  children,
  tone = 'ivory',
  id,
  labelledBy,
  padding = 'clamp(4rem, 8vw, 7rem) clamp(1.25rem, 4vw, 2rem)',
  style,
  border,
}: {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  padding?: string;
  style?: CSSProperties;
  border?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={tone === 'navy' ? 'on-dark' : undefined}
      style={{
        backgroundColor: bg[tone],
        padding,
        borderTop: border ? `1px solid ${color.sand}` : undefined,
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children, dark, as: As = 'p' }: { children: ReactNode; dark?: boolean; as?: 'p' | 'div' }) {
  return (
    <As
      style={{
        fontFamily: font.sans,
        fontSize: '0.75rem',
        fontWeight: 600,
        color: dark ? color.sageOnDark : color.sageText,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        margin: '0 0 1rem',
      }}
    >
      {children}
    </As>
  );
}

export function H2({ children, id, dark, style }: { children: ReactNode; id?: string; dark?: boolean; style?: CSSProperties }) {
  return (
    <h2
      id={id}
      style={{
        fontFamily: font.serif,
        fontSize: 'clamp(2rem, 3.5vw, 2.9rem)',
        fontWeight: 400,
        color: dark ? color.ivory : color.navy,
        lineHeight: 1.2,
        margin: '0 0 1.5rem',
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function H3({ children, dark, style }: { children: ReactNode; dark?: boolean; style?: CSSProperties }) {
  return (
    <h3
      style={{
        fontFamily: font.serif,
        fontSize: '1.45rem',
        fontWeight: 500,
        color: dark ? color.ivory : color.navy,
        lineHeight: 1.3,
        margin: '0 0 0.75rem',
        ...style,
      }}
    >
      {children}
    </h3>
  );
}

export function Rule({ dark }: { dark?: boolean }) {
  return <div aria-hidden="true" style={{ width: '48px', height: '1px', backgroundColor: dark ? color.sageOnDark : color.sage, margin: '0 0 2rem' }} />;
}

export function P({ children, dark, small, style }: { children: ReactNode; dark?: boolean; small?: boolean; style?: CSSProperties }) {
  return (
    <p
      style={{
        fontFamily: font.sans,
        fontSize: small ? '0.9rem' : '1rem',
        fontWeight: 400,
        color: dark ? color.ivoryOnDarkSoft : color.body,
        lineHeight: 1.8,
        margin: '0 0 1.1rem',
        maxWidth: '68ch',
        ...style,
      }}
    >
      {children}
    </p>
  );
}

type Variant = 'primary' | 'light' | 'outline' | 'outline-light';
export function ButtonLink({ to, href, variant = 'primary', children }: { to?: string; href?: string; variant?: Variant; children: ReactNode }) {
  const cls = `btn btn-${variant}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to!} className={cls}>
      {children}
    </Link>
  );
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="arrow-link">
      {children}
      <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
    </Link>
  );
}

export function CheckList({ items, dark }: { items: ReactNode[]; dark?: boolean }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
      {items.map((item, i) => (
        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
          <CheckCircle size={17} strokeWidth={1.5} aria-hidden="true" style={{ color: dark ? color.sageOnDark : color.sageText, flexShrink: 0, marginTop: '4px' }} />
          <span style={{ fontFamily: font.sans, fontSize: '1rem', color: dark ? color.ivoryOnDarkSoft : color.body, lineHeight: 1.7 }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Card({ children, style, tone = 'ivory' }: { children: ReactNode; style?: CSSProperties; tone?: 'ivory' | 'white' | 'cream' }) {
  return (
    <div
      style={{
        backgroundColor: tone === 'white' ? '#FFFFFF' : tone === 'cream' ? color.cream : color.ivory,
        borderRadius: '8px',
        padding: 'clamp(1.5rem, 3vw, 2.5rem)',
        boxShadow: '0 2px 16px rgba(31,42,55,0.06)',
        border: '1px solid rgba(216,207,196,0.7)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Grid({ children, min = '300px', gap = '1.5rem', style }: { children: ReactNode; min?: string; gap?: string; style?: CSSProperties }) {
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}, 100%), 1fr))`, gap, ...style }}>{children}</div>;
}

/** Shows a config value; TODO values get a visible, greppable marker style. */
export function Fact({ value }: { value: string }) {
  return isTodo(value) ? <span className="todo-note">{value}</span> : <>{value}</>;
}

/**
 * Page hero with the page's single <h1>. With an image it is the tall photo
 * hero from the original design; without, the navy band used on form pages.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = '',
  tall,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  image?: PictureName;
  imageAlt?: string;
  tall?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className="on-dark"
      style={{
        position: 'relative',
        backgroundColor: color.navy,
        minHeight: image ? (tall ? 'min(92vh, 860px)' : '520px') : undefined,
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {image && (
        <>
          <Picture
            name={image}
            alt={imageAlt}
            priority
            sizes="100vw"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 40%',
              filter: 'brightness(0.38) saturate(0.6)',
            }}
          />
          <div
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(31,42,55,0.7) 0%, rgba(31,42,55,0.45) 100%)' }}
          />
        </>
      )}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth,
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
          padding: image ? 'clamp(7rem, 14vw, 9rem) clamp(1.25rem, 4vw, 2rem) clamp(3.5rem, 7vw, 5rem)' : 'clamp(3.5rem, 7vw, 5rem) clamp(1.25rem, 4vw, 2rem) clamp(3rem, 6vw, 4rem)',
        }}
      >
        <div style={{ maxWidth: '760px' }}>
          {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
          <h1
            style={{
              fontFamily: font.serif,
              fontSize: tall ? 'clamp(2.6rem, 6vw, 4.6rem)' : 'clamp(2.3rem, 5vw, 3.6rem)',
              fontWeight: 400,
              color: color.ivory,
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
              margin: '0 0 1.5rem',
            }}
          >
            {title}
          </h1>
          {intro && (
            <p style={{ fontFamily: font.sans, fontSize: 'clamp(1rem, 1.5vw, 1.12rem)', color: color.ivoryOnDarkSoft, lineHeight: 1.8, maxWidth: '620px', margin: '0 0 2rem' }}>
              {intro}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
