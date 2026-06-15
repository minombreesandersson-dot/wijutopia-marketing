import React from 'react';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

const FRANCHISES = [
  {
    game: 'YUGIOH',
    label: 'Yu-Gi-Oh!',
    emoji: '⚡',
    color: '#D4AF37',
    bg: 'linear-gradient(135deg, #1a1200, #0A1929)',
    since: '2002',
    desc: 'El juego de cartas de combate por excelencia. Invoca monstruos, activa hechizos y tiende trampas para derrotar a tu oponente. Con formatos como Traditional TCG, Speed Duel y Rush Duel.',
    formats: ['Traditional TCG', 'Speed Duel', 'Rush Duel', 'Master Duel', 'GOAT Format'],
    products: ['Boosters', 'Structure Decks', 'Collector Boxes', 'Tin de Cartas', 'Cartas Sueltas NM/LP'],
    tip: 'Compramos colecciones. ¡Trae tus cartas duplicadas y te las valoramos!',
  },
  {
    game: 'POKEMON',
    label: 'Pokémon TCG',
    emoji: '🔴',
    color: '#EF4444',
    bg: 'linear-gradient(135deg, #1a0000, #0A1929)',
    since: '1996',
    desc: 'El TCG más vendido del mundo con más de 43 billones de cartas producidas. Entrena tu equipo de Pokémon, evoluciona tus creaturas y compite en torneos regionales y nacionales.',
    formats: ['Standard', 'Expanded', 'Unlimited'],
    products: ['Boosters Inglés/Español', 'Elite Trainer Box', 'Bundles', 'Promos Especiales', 'V-Star y EX Premium'],
    tip: 'Tenemos sobrestock de sobres Scarlet & Violet y el próximo set llega en agosto.',
  },
  {
    game: 'MAGIC',
    label: 'Magic: The Gathering',
    emoji: '🔮',
    color: '#7C3AED',
    bg: 'linear-gradient(135deg, #0d0020, #0A1929)',
    since: '1993',
    desc: 'El primer TCG de la historia. Con más de 30 años de lore y miles de cartas únicas, Magic ofrece la mayor profundidad estratégica del mundo de los juegos de cartas.',
    formats: ['Standard', 'Pioneer', 'Modern', 'Legacy', 'Vintage', 'Commander', 'Pauper'],
    products: ['Set Boosters', 'Draft Boosters', 'Commander Precon Decks', 'Cartas Sueltas EDH', 'Secret Lair'],
    tip: 'Commander Night todos los sábados. Entrada libre con tu propio mazo (100 cartas).',
  },
  {
    game: 'DIGIMON',
    label: 'Digimon TCG',
    emoji: '🌐',
    color: '#2E75B6',
    bg: 'linear-gradient(135deg, #001428, #0A1929)',
    since: '2020',
    desc: 'El TCG de Digimon revivió la franquicia con mecánicas únicas de evolución y travesía. Con arte impresionante y gameplay fluido, es el TCG de más rápido crecimiento en Perú.',
    formats: ['Premium'],
    products: ['Booster Packs BT Series', 'Starter Decks', 'Promos Exclusivas', 'Cartas Sueltas Alt-Art'],
    tip: 'El nuevo set BT-22 llega este mes con Digimon de Frontier.',
  },
  {
    game: 'CARDFIGHT',
    label: 'Cardfight!! Vanguard',
    emoji: '⚔️',
    color: '#DC2626',
    bg: 'linear-gradient(135deg, #1a0000, #0A1929)',
    since: '2011',
    desc: 'El TCG más popular de Japón llega a Trujillo. Lucha en el planeta Cray con más de 15 Clanes diferentes, cada uno con su propia estrategia y estética única.',
    formats: ['Standard', 'Premium', 'V-Standard'],
    products: ['Booster Packs', 'Trial Decks', 'Special Series', 'Cartas Sueltas RR/RRR'],
    tip: 'Somos distribuidores oficiales de Bushiroad en Perú. Stock garantizado.',
  },
];

export default function FranquiciasPage() {
  return (
    <div>
      {/* Header */}
      <section style={{
        background: 'linear-gradient(135deg, #050A14, #0A1929)',
        padding: '4rem 1.5rem',
        textAlign: 'center',
        borderBottom: '1px solid rgba(212,175,55,0.15)',
      }}>
        <div style={{
          display: 'inline-block', background: 'rgba(212,175,55,0.1)',
          border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37',
          borderRadius: 20, padding: '0.35rem 1.2rem',
          fontSize: '0.78rem', fontWeight: 700, letterSpacing: 2,
          textTransform: 'uppercase', marginBottom: '1.2rem',
        }}>
          🃏 Nuestras Líneas de Producto
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '1rem' }}>
          Franquicias TCG
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
          Trabajamos con las 5 principales franquicias de Trading Card Games del mundo.
          Stock permanente, importación directa y asesoría especializada.
        </p>
      </section>

      {/* Franquicias */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '3rem 1.5rem' }}>
        {FRANCHISES.map((f, i) => (
          <article key={f.game} style={{
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${f.color}25`,
            borderRadius: 18,
            padding: '2.5rem',
            marginBottom: '2rem',
            display: 'grid',
            gridTemplateColumns: i % 2 === 0 ? '1fr 2fr' : '2fr 1fr',
            gap: '2.5rem',
            alignItems: 'start',
          }}>
            {/* Icono + stats (alterna lados) */}
            {i % 2 === 0 && (
              <FranchiseIcon f={f} />
            )}
            <div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: '0.8rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: f.color }}>{f.label}</h2>
                <span style={{
                  background: `${f.color}20`, border: `1px solid ${f.color}50`,
                  color: f.color, borderRadius: 6, padding: '2px 10px',
                  fontSize: '0.72rem', fontWeight: 700,
                }}>Desde {f.since}</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                {f.desc}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <h4 style={{ color: '#D4AF37', fontSize: '0.75rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                    Formatos disponibles
                  </h4>
                  {f.formats.map(fmt => (
                    <div key={fmt} style={{
                      color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem',
                      marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: 6,
                    }}>
                      <span style={{ color: f.color, fontSize: '0.6rem' }}>◆</span> {fmt}
                    </div>
                  ))}
                </div>
                <div>
                  <h4 style={{ color: '#D4AF37', fontSize: '0.75rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '0.6rem' }}>
                    Productos en stock
                  </h4>
                  {f.products.map(p => (
                    <div key={p} style={{
                      color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem',
                      marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: 6,
                    }}>
                      <span style={{ color: '#2E75B6', fontSize: '0.6rem' }}>◆</span> {p}
                    </div>
                  ))}
                </div>
              </div>

              <div style={{
                background: `${f.color}10`, border: `1px solid ${f.color}30`,
                borderRadius: 10, padding: '0.8rem 1.2rem',
                color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem',
                marginBottom: '1.5rem',
              }}>
                💡 <strong style={{ color: f.color }}>Tip:</strong> {f.tip}
              </div>

              <a href={`${CATALOG}?game=${f.game}`} style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: `linear-gradient(135deg, ${f.color}, ${f.color}bb)`,
                color: '#050A14', padding: '0.7rem 1.8rem',
                borderRadius: 10, fontWeight: 800, fontSize: '0.9rem',
              }}>
                🛒 Ver cartas {f.label} →
              </a>
            </div>
            {i % 2 !== 0 && (
              <FranchiseIcon f={f} />
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function FranchiseIcon({ f }) {
  return (
    <div style={{
      background: f.bg,
      border: `2px solid ${f.color}40`,
      borderRadius: 16,
      padding: '3rem 2rem',
      textAlign: 'center',
      minHeight: 220,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>{f.emoji}</div>
      <div style={{ color: f.color, fontWeight: 900, fontSize: '1.2rem' }}>{f.label}</div>
      <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', marginTop: 6 }}>
        Desde {f.since} en Wijutopia
      </div>
    </div>
  );
}
