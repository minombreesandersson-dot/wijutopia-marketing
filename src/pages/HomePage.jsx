import React from 'react';
import { Link } from 'react-router-dom';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

const FRANCHISES = [
  { game: 'YUGIOH',     label: 'Yu-Gi-Oh!',            emoji: '⚡', color: '#D4AF37', desc: 'Duelos legendarios con monstruos, hechizos y trampas. El clásico de los TCG.' },
  { game: 'POKEMON',    label: 'Pokémon TCG',           emoji: '🔴', color: '#EF4444', desc: 'Entrena, evoluciona y batalla con tus Pokémon favoritos.' },
  { game: 'MAGIC',      label: 'Magic: The Gathering',  emoji: '🔮', color: '#7C3AED', desc: 'El juego de cartas más estratégico del mundo. +30 años de historia.' },
  { game: 'DIGIMON',    label: 'Digimon TCG',           emoji: '🌐', color: '#2E75B6', desc: 'Evoluciona tus Digimon y conquista el mundo digital.' },
  { game: 'CARDFIGHT',  label: 'Cardfight!! Vanguard',  emoji: '⚔️', color: '#DC2626', desc: 'Batallas épicas en el planeta Cray con Clanes únicos.' },
];

const BENEFITS = [
  { icon: '🔐', title: 'Cartas 100% Auténticas', desc: 'Todos nuestros productos son originales, sellados de distribuidores oficiales. Garantía de autenticidad.' },
  { icon: '🏆', title: 'Torneos Semanales', desc: 'Compite cada semana en torneos de YUGIOH, Pokémon y Magic con premios en cartas y efectivo.' },
  { icon: '💰', title: 'Precios Competitivos', desc: 'Los mejores precios de la región. Comparamos diariamente con TCGPlayer y Cardmarket.' },
];

const NEWS = [
  { date: '10 Jun 2026', tag: 'YUGIOH', title: 'Llegó Infinite Forbidden: más de 100 cartas nuevas disponibles', desc: 'El set más esperado de 2026 ya está en stock. Secret Rares, Collector Rares y más.' },
  { date: '05 Jun 2026', tag: 'POKEMON', title: 'Torneo Regional Pokémon — Clasificatorio para Lima', desc: 'Wijutopia organiza el clasificatorio regional. ¡Los 4 mejores van al Nacional!' },
  { date: '01 Jun 2026', tag: 'MAGIC', title: 'Commander Night todos los sábados', desc: 'Únete a la Commander Night de los sábados. Entrada libre, premios en packs.' },
];

export default function HomePage() {
  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(135deg, #050A14 0%, #0A1929 50%, #0D2137 100%)',
        padding: '6rem 1.5rem',
        textAlign: 'center',
      }}>
        {/* Decoración fondo */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,175,55,0.08), transparent)',
        }} />
        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <div style={{
            display: 'inline-block', background: 'rgba(212,175,55,0.1)',
            border: '1px solid rgba(212,175,55,0.4)',
            color: '#D4AF37', borderRadius: 20,
            padding: '0.35rem 1.2rem', fontSize: '0.8rem', fontWeight: 700,
            letterSpacing: 2, textTransform: 'uppercase', marginBottom: '1.5rem',
          }}>
            🃏 Trujillo · La Libertad · Perú
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            fontWeight: 900, lineHeight: 1.1, marginBottom: '1.2rem',
            background: 'linear-gradient(135deg, #E8EAF6 0%, #D4AF37 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Wijutopia<br />TCG Store
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            color: 'rgba(232,234,246,0.75)', maxWidth: 560, margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}>
            La tienda de <strong style={{ color: '#D4AF37' }}>Trading Card Games</strong> más completa
            de Trujillo. Yu-Gi-Oh!, Pokémon, Magic, Digimon y Cardfight Vanguard.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={CATALOG} style={{
              background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
              color: '#050A14', padding: '0.9rem 2.2rem',
              borderRadius: 12, fontWeight: 800, fontSize: '1rem',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 4px 20px rgba(212,175,55,0.25)',
            }}>
              🛒 Ver Catálogo de Cartas
            </a>
            <Link to="/franquicias" style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#E8EAF6', padding: '0.9rem 2rem',
              borderRadius: 12, fontWeight: 600, fontSize: '0.95rem',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              Nuestras Franquicias →
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: '3rem',
          marginTop: '4rem', flexWrap: 'wrap',
        }}>
          {[
            { num: '5+', label: 'Franquicias TCG' },
            { num: '500+', label: 'Cartas en catálogo' },
            { num: '3', label: 'Torneos semanales' },
            { num: '2017', label: 'Desde el año' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#D4AF37' }}>{s.num}</div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FRANQUICIAS ── */}
      <section style={{ padding: '5rem 1.5rem', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#E8EAF6', marginBottom: '0.5rem' }}>
            Nuestras Franquicias
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto' }}>
            Trabajamos con las 5 principales franquicias de TCG del mundo
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.2rem',
        }}>
          {FRANCHISES.map(f => (
            <a key={f.game} href={`${CATALOG}?game=${f.game}`} style={{
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${f.color}30`,
              borderRadius: 14, padding: '1.8rem 1.2rem',
              textAlign: 'center', textDecoration: 'none',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer',
              display: 'block',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 8px 30px ${f.color}20`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>{f.emoji}</div>
              <h3 style={{ color: f.color, fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                {f.label}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                {f.desc}
              </p>
              <div style={{
                marginTop: '1rem', color: f.color, fontSize: '0.78rem', fontWeight: 600,
              }}>
                Ver cartas →
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── BENEFICIOS ── */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.1)',
        borderBottom: '1px solid rgba(212,175,55,0.1)',
        padding: '5rem 1.5rem',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            ¿Por qué elegir Wijutopia?
          </h2>
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginBottom: '3rem' }}>
            Más que una tienda, somos la comunidad TCG de Trujillo
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {BENEFITS.map(b => (
              <div key={b.title} style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(212,175,55,0.15)',
                borderRadius: 14, padding: '2rem',
              }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{b.icon}</div>
                <h3 style={{ color: '#D4AF37', fontWeight: 700, marginBottom: '0.6rem' }}>{b.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.7 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTICIAS ── */}
      <section style={{ padding: '5rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Últimas Noticias</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2.5rem' }}>
          Novedades de la tienda y el mundo TCG
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {NEWS.map(n => (
            <article key={n.title} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 14, padding: '1.5rem', cursor: 'pointer',
            }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: '0.8rem' }}>
                <span style={{
                  background: 'rgba(212,175,55,0.15)', color: '#D4AF37',
                  borderRadius: 6, padding: '2px 8px', fontSize: '0.72rem', fontWeight: 700,
                }}>{n.tag}</span>
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>{n.date}</span>
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#E8EAF6', marginBottom: '0.6rem', lineHeight: 1.4 }}>
                {n.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6 }}>{n.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{
        padding: '5rem 1.5rem', textAlign: 'center',
        background: 'linear-gradient(135deg, #0A1929, #0D2137)',
        borderTop: '1px solid rgba(212,175,55,0.15)',
      }}>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1rem' }}>
          ¿Listo para tu siguiente carta?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: 450, margin: '0 auto 2rem', fontSize: '1rem' }}>
          Explora nuestro catálogo con más de 500 cartas disponibles y encuentra la que buscas.
        </p>
        <a href={CATALOG} style={{
          background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
          color: '#050A14', padding: '1rem 2.5rem',
          borderRadius: 12, fontWeight: 800, fontSize: '1.05rem',
          display: 'inline-flex', alignItems: 'center', gap: 10,
          boxShadow: '0 6px 25px rgba(212,175,55,0.3)',
        }}>
          🛒 Ir al Catálogo TCG
        </a>
      </section>
    </div>
  );
}
