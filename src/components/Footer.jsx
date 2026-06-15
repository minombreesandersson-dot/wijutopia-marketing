import React from 'react';
import { Link } from 'react-router-dom';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

export default function Footer() {
  return (
    <footer style={{
      background: '#030710',
      borderTop: '1px solid rgba(212,175,55,0.15)',
      padding: '3rem 1.5rem 1.5rem',
      marginTop: 'auto',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
          marginBottom: '2.5rem',
        }}>
          {/* Marca */}
          <div>
            <div style={{ fontWeight: 900, fontSize: '1.4rem', marginBottom: '0.8rem' }}>
              <span style={{ color: '#E8EAF6' }}>Wiju</span>
              <span style={{ color: '#D4AF37' }}>topia</span>
              <span style={{ color: 'rgba(212,175,55,0.6)', fontSize: '0.8rem', marginLeft: 6 }}>TCG</span>
            </div>
            <p style={{ color: 'rgba(232,234,246,0.5)', fontSize: '0.85rem', lineHeight: 1.7 }}>
              La tienda de Trading Card Games más completa de Trujillo, Perú.
              Cartas auténticas, torneos semanales y asesoría especializada.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: '1rem' }}>
              {['🌐', '📘', '📸', '🐦'].map((icon, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', cursor: 'pointer',
                }}>
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h4 style={{ color: '#D4AF37', fontSize: '0.8rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '1rem' }}>
              Navegación
            </h4>
            {[
              { to: '/', label: 'Inicio' },
              { to: '/franquicias', label: 'Franquicias TCG' },
              { to: '/torneos', label: 'Torneos' },
              { to: '/nosotros', label: 'Sobre Nosotros' },
              { to: '/contacto', label: 'Contacto' },
            ].map(l => (
              <div key={l.to} style={{ marginBottom: '0.5rem' }}>
                <Link to={l.to} style={{ color: 'rgba(232,234,246,0.6)', fontSize: '0.88rem' }}>
                  {l.label}
                </Link>
              </div>
            ))}
          </div>

          {/* Franquicias */}
          <div>
            <h4 style={{ color: '#D4AF37', fontSize: '0.8rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '1rem' }}>
              Franquicias
            </h4>
            {[
              { label: 'Yu-Gi-Oh!',            game: 'YUGIOH' },
              { label: 'Pokémon TCG',           game: 'POKEMON' },
              { label: 'Magic: The Gathering',  game: 'MAGIC' },
              { label: 'Digimon TCG',           game: 'DIGIMON' },
              { label: 'Cardfight!! Vanguard',  game: 'CARDFIGHT' },
            ].map(f => (
              <div key={f.game} style={{ marginBottom: '0.5rem' }}>
                <a href={`${CATALOG}?game=${f.game}`}
                   style={{ color: 'rgba(232,234,246,0.6)', fontSize: '0.88rem' }}>
                  {f.label}
                </a>
              </div>
            ))}
          </div>

          {/* Contacto */}
          <div>
            <h4 style={{ color: '#D4AF37', fontSize: '0.8rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '1rem' }}>
              Visítanos
            </h4>
            <div style={{ color: 'rgba(232,234,246,0.6)', fontSize: '0.88rem', lineHeight: 1.9 }}>
              <div>📍 Av. América Sur 2457</div>
              <div style={{ paddingLeft: 22 }}>Trujillo, La Libertad, Perú</div>
              <div style={{ marginTop: 8 }}>📞 +51 044-123-456</div>
              <div>💬 +51 987-654-321</div>
              <div style={{ marginTop: 8 }}>🕐 Lun–Sáb: 10:00–20:00</div>
              <div style={{ paddingLeft: 22 }}>Dom: 11:00–18:00</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '1.2rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 8,
        }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>
            © {new Date().getFullYear()} Wijutopia Trujillo TCG — Todos los derechos reservados
          </p>
          <p style={{
            color: 'rgba(212,175,55,0.5)', fontSize: '0.72rem',
            background: 'rgba(212,175,55,0.07)', border: '1px solid rgba(212,175,55,0.15)',
            borderRadius: 6, padding: '3px 10px',
          }}>
            ⚠ Sitio en fase BETA — No es el portal oficial
          </p>
        </div>
      </div>
    </footer>
  );
}
