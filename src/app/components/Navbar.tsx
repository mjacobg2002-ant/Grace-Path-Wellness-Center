import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ChevronDown, Lock, Menu, X } from 'lucide-react';
import { site } from '../../content/site.ts';
import { portalReady } from '../../content/status.ts';
import { color, font } from '../theme';
import { CrisisBanner } from './Crisis';

type NavItem = { label: string; href: string } | { label: string; children: { label: string; href: string }[] };

function navItems(): NavItem[] {
  const programs = [{ label: 'Intensive Outpatient Program (IOP)', href: '/iop' }];
  if (site.showOutpatientPage) programs.push({ label: 'Outpatient Services', href: '/outpatient' });
  return [
    programs.length > 1 ? { label: 'Programs', children: programs } : { label: 'Our Program', href: '/iop' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Referrals', href: '/referral' },
    { label: 'About', href: '/about' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ];
}

const navText = {
  fontFamily: font.sans,
  fontSize: '0.8125rem',
  fontWeight: 500,
  letterSpacing: '0.03em',
  textTransform: 'uppercase',
} as const;

function Wordmark({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '2px', color: color.navy }}>
      <span style={{ fontFamily: font.serif, fontSize: compact ? '1.2rem' : 'clamp(1.15rem, 1.5vw, 1.4rem)', fontWeight: 500, lineHeight: 1.1, whiteSpace: 'nowrap' }}>
        {site.shortName}
        <br />
        Wellness Center
      </span>
      <span style={{ fontFamily: font.sans, fontSize: '0.66rem', fontWeight: 500, color: color.sageText, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '4px', lineHeight: 1.3 }}>
        Adult Mental Health · {site.address.city}, {site.address.region}
      </span>
    </Link>
  );
}

function Dropdown({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);
  return (
    <div ref={wrap} style={{ position: 'relative' }} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="nav-link"
        style={{ ...navText, display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0' }}
      >
        {label}
        <ChevronDown size={12} strokeWidth={2} aria-hidden="true" />
      </button>
      <ul
        id={id}
        hidden={!open}
        style={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          listStyle: 'none',
          margin: 0,
          backgroundColor: color.ivory,
          border: '1px solid rgba(216,207,196,0.8)',
          borderRadius: '8px',
          boxShadow: '0 8px 32px rgba(31,42,55,0.08)',
          padding: '8px 0',
          minWidth: '260px',
          zIndex: 100,
        }}
      >
        {items.map((child) => (
          <li key={child.href}>
            <NavLink to={child.href} className="nav-link menu-item" style={{ display: 'block', padding: '12px 24px', fontFamily: font.sans, fontSize: '0.9rem' }}>
              {child.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const items = navItems();
  const showPortal = portalReady();

  useEffect(() => setMobileOpen(false), [location.pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <CrisisBanner />
      <div style={{ backgroundColor: color.ivory, borderBottom: '1px solid rgba(216,207,196,0.6)', boxShadow: '0px 1px 0px rgba(0,0,0,0.04)' }}>
        {/* Desktop */}
        <div className="desktop-only" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(24px, 4vw, 80px)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', height: '92px' }}>
            <Wordmark />
            <nav aria-label="Main">
              <ul style={{ display: 'flex', alignItems: 'center', gap: 'clamp(18px, 2.2vw, 32px)', listStyle: 'none', margin: 0, padding: '0 24px' }}>
                {items.map((item) => (
                  <li key={item.label}>
                    {'children' in item ? (
                      <Dropdown label={item.label} items={item.children} />
                    ) : (
                      <NavLink to={item.href} className="nav-link" style={navText}>
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '16px' }}>
              {showPortal && (
                <a href={site.portalUrl} className="nav-link" style={{ ...navText, fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Lock size={12} strokeWidth={1.5} aria-hidden="true" />
                  Client Portal
                </a>
              )}
              <Link to="/admissions" className="btn btn-primary" style={{ padding: '12px 22px', whiteSpace: 'nowrap' }}>
                Get Started
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="mobile-only">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: '80px', padding: '0 1.25rem' }}>
            <Wordmark compact />
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: color.navy, padding: '10px', minWidth: '44px', minHeight: '44px' }}
            >
              {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
          <nav id="mobile-menu" aria-label="Main" hidden={!mobileOpen} style={{ borderTop: '1px solid rgba(216,207,196,0.6)', padding: '0.5rem 1.25rem 1.75rem' }}>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {items.flatMap((item) => ('children' in item ? item.children : [item])).map((link) => (
                <li key={link.href}>
                  <NavLink to={link.href} className="nav-link" style={{ display: 'block', fontFamily: font.sans, fontSize: '1rem', padding: '14px 0', borderBottom: `1px solid ${color.cream}` }}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/admissions" className="btn btn-primary" style={{ display: 'block', marginTop: '1.5rem' }}>
              Get Started
            </Link>
            {showPortal && (
              <a href={site.portalUrl} className="nav-link" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', marginTop: '1rem', fontFamily: font.sans, fontSize: '0.9rem' }}>
                <Lock size={13} strokeWidth={1.5} aria-hidden="true" />
                Client Portal
              </a>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
