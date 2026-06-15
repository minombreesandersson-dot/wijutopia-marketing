import React, { useState, useEffect } from 'react';

const CATALOG_URL = 'https://wijutopia-catalogo.vercel.app';

export default function BetaModal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem('wiju_beta_accepted')) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    sessionStorage.setItem('wiju_beta_accepted', '1');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(0,0,0,0.88)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
    }}>
      <div style={{
        background: 'linear-gradient(145deg, #0A1929, #0D2137)',
        border: '2px solid #D4AF37',
        borderRadius: 16,
        padding: '2.5rem',
        maxWidth: 480,
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 0 60px rgba(212,175,55,0.15)',
      }}>
        {/* Icono */}
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🃏</div>

        {/* Badge Beta */}
        <div style={{
          display: 'inline-block',
          background: 'rgba(212,175,55,0.15)',
          border: '1px solid #D4AF37',
          color: '#D4AF37',
          borderRadius: 20,
          padding: '0.3rem 1rem',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: 2,
          textTransform: 'uppercase',
          marginBottom: '1.2rem',
        }}>
          ⚠ Versión Beta
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#E8EAF6', marginBottom: '1rem' }}>
          Sitio en Fase de Pruebas
        </h2>

        <p style={{ color: 'rgba(232,234,246,0.75)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '0.8rem' }}>
          Este es el portal informativo de <strong style={{ color: '#D4AF37' }}>Wijutopia Trujillo TCG</strong>
          en su versión beta de pruebas.
        </p>
        <p style={{ color: 'rgba(232,234,246,0.6)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '2rem' }}>
          Este sitio <strong>no es el portal oficial</strong> y está siendo desarrollado para
          evaluar la experiencia del usuario. El contenido y diseño pueden cambiar.
          Para ver el catálogo de cartas disponible, visita la tienda directamente.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={accept}
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
              border: 'none', color: '#050A14',
              padding: '0.75rem 2rem', borderRadius: 10,
              fontWeight: 800, fontSize: '0.95rem', cursor: 'pointer',
              letterSpacing: 0.5,
            }}
          >
            Entendido, continuar →
          </button>
          <a
            href={CATALOG_URL}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'rgba(255,255,255,0.7)',
              padding: '0.75rem 1.5rem', borderRadius: 10,
              fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}
          >
            🛒 Ver catálogo
          </a>
        </div>

        <p style={{ marginTop: '1.5rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>
          Wijutopia Trujillo — Av. América Sur 2457, Trujillo, Perú
        </p>
      </div>
    </div>
  );
}
