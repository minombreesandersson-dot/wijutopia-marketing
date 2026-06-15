import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

const LINKS = [
  { to: '/',            label: 'Inicio' },
  { to: '/franquicias', label: 'Franquicias' },
  { to: '/torneos',     label: 'Torneos' },
  { to: '/nosotros',    label: 'Nosotros' },
  { to: '/contacto',    label: 'Contacto' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname }          = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 1000,
      background: scrolled ? 'rgba(5,10,20,0.97)' : 'rgba(5,10,20,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(212,175,55,0.15)',
      transition: 'background 0.3s',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '0 1.5rem',
        height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ fontWeight: 900, fontSize: '1.4rem', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#E8EAF6' }}>Wiju</span>
          <span style={{ color: '#D4AF37' }}>topia</span>
          <span style={{
            fontSize: '0.6rem', color: 'rgba(212,175,55,0.7)',
            border: '1px solid rgba(212,175,55,0.4)',
            borderRadius: 4, padding: '2px 5px', fontWeight: 600, letterSpacing: 1,
          }}>TCG</span>
        </Link>

        {/* Links desktop */}
        <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}
             className="nav-desktop">
          {LINKS.map(l => (
            <Link key={l.to} to={l.to} style={{
              padding: '0.45rem 0.9rem', borderRadius: 8, fontSize: '0.9rem', fontWeight: 500,
              color: pathname === l.to ? '#D4AF37' : 'rgba(232,234,246,0.8)',
              background: pathname === l.to ? 'rgba(212,175,55,0.1)' : 'transparent',
              borderBottom: pathname === l.to ? '2px solid #D4AF37' : '2px solid transparent',
              transition: 'all 0.2s',
            }}>
              {l.label}
            </Link>
          ))}
          <a href={CATALOG} target="_blank" rel="noopener noreferrer" style={{
            marginLeft: '0.5rem',
            background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
            color: '#050A14', padding: '0.45rem 1.1rem',
            borderRadius: 8, fontWeight: 700, fontSize: '0.88rem',
            display: 'flex', alignItems: 'center', gap: 5,
          }}>
            🛒 Ver Catálogo
          </a>
        </div>

        {/* Hamburger mobile */}
        <button
          onClick={() => setOpen(o => !o)}
          style={{
            display: 'none', background: 'none', border: 'none',
            color: '#E8EAF6', fontSize: '1.5rem', cursor: 'pointer',
            padding: '0.3rem',
          }}
          className="nav-hamburger"
          aria-label="Menú"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: '#0A1929',
          borderTop: '1px solid rgba(212,175,55,0.1)',
          padding: '1rem 1.5rem',
          display: 'flex', flexDirection: 'column', gap: '0.5rem',
        }}>
          {LINKS.map(l => (
            <Link key={l.to} to={l.to} style={{
              padding: '0.7rem 1rem', borderRadius: 8, fontSize: '1rem',
              color: pathname === l.to ? '#D4AF37' : '#E8EAF6',
              background: pathname === l.to ? 'rgba(212,175,55,0.1)' : 'transparent',
            }}>
              {l.label}
            </Link>
          ))}
          <a href={CATALOG} target="_blank" rel="noopener noreferrer" style={{
            marginTop: '0.5rem',
            background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
            color: '#050A14', padding: '0.7rem 1rem',
            borderRadius: 8, fontWeight: 700, textAlign: 'center',
          }}>
            🛒 Ver Catálogo de Cartas
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
