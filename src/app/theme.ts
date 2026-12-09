/**
 * Brand tokens (warm ivory, slate navy, muted sage — see src/imports brief).
 * Text colors are contrast-checked against WCAG 2.1 AA (4.5:1 for body text).
 */
export const color = {
  ivory: '#F6F3EF',
  cream: '#EDE9E3',
  navy: '#1F2A37',
  navyButton: '#2C3E50',
  /** Decorative only (rules, icons, borders) — 3.2:1 on ivory, too light for text. */
  sage: '#7C8C7A',
  /** Sage for text on ivory/cream: 5.4:1 / 4.9:1. */
  sageText: '#586856',
  /** Sage for text on navy/charcoal: 6.8:1. */
  sageOnDark: '#A8B5A6',
  sand: '#D8CFC4',
  charcoal: '#2A2A2A',
  /** Body copy on ivory: 7.8:1. */
  body: '#3D4E5E',
  /** Secondary copy on ivory: 5.0:1. */
  muted: '#5A6A78',
  /** Footer text on charcoal: 8.0:1 and 5.2:1. */
  footerText: '#C8C0B8',
  footerMuted: '#A39A92',
  ivoryOnDarkSoft: 'rgba(246,243,239,0.82)',
} as const;

export const font = {
  serif: "'Cormorant Garamond Variable', 'Cormorant Garamond', Georgia, serif",
  sans: "'Inter Variable', 'Inter', 'Helvetica Neue', Arial, sans-serif",
} as const;

export const maxWidth = '1280px';
