import React from 'react';
import { Link } from 'react-router-dom';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

export default function NotFoundPage() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '4rem 1.5rem',
      background: 'linear-gradient(135deg, #050A14, #0A1929)',
    }}>
      <div style={{
        background: 'rgba(212,175,55,0.08)',
        border: '1px solid rgba(212,175,55,0.2)',
        borderRadius: '50%', width: 100, height: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3rem', marginBottom: '2rem',
      }}>
        🃏
      </div>

      <div style={{
        display: 'inline-block', background: 'rgba(212,175,55,0.1)',
        border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37',
        borderRadius: 20, padding: '0.3rem 1rem',
        fontSize: '0.75rem', fontWeight: 700, letterSpacing: 2,
        textTransform: 'uppercase', marginBottom: '1.2rem',
      }}>
        Error 404
      </div>

      <h1 style={{ fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 900, marginBottom: '1rem' }}>
        Carta no encontrada
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 420, margin: '0 auto 2.5rem', fontSize: '1rem', lineHeight: 1.7 }}>
        La página que buscas no existe en nuestro mazo. Quizás fue retirada del formato,
        o simplemente tomaste el camino equivocado.
      </p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" style={{
          background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
          color: '#050A14', padding: '0.8rem 2rem',
          borderRadius: 10, fontWeight: 800, fontSize: '0.95rem',
          textDecoration: 'none',
        }}>
          ← Volver al inicio
        </Link>
        <a href={CATALOG} style={{
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: '#E8EAF6', padding: '0.8rem 1.8rem',
          borderRadius: 10, fontWeight: 600, fontSize: '0.9rem',
          textDecoration: 'none',
        }}>
          🛒 Ver Catálogo
        </a>
      </div>

      <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { to: '/franquicias', label: 'Franquicias' },
          { to: '/torneos', label: 'Torneos' },
          { to: '/nosotros', label: 'Nosotros' },
          { to: '/contacto', label: 'Contacto' },
        ].map(l => (
          <Link key={l.to} to={l.to} style={{
            color: 'rgba(255,255,255,0.4)', fontSize: '0.88rem',
            textDecoration: 'underline', textUnderlineOffset: 3,
          }}>
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
