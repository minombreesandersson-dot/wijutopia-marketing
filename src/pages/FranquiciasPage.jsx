import React from 'react';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

const FRANCHISES = [
  {
    game: 'YUGIOH',
    label: 'Yu-Gi-Oh!',
    emoji: '⚡',
    color: '#D4AF37',
    bg: 'rgba(212,175,55,0.06)',
    border: 'rgba(212,175,55,0.25)',
    since: '2002',
    desc: 'El juego de cartas de combate por excelencia. Invoca monstruos, activa hechizos y tiende trampas para derrotar a tu oponente. Con formatos como Traditional TCG, Speed Duel y Rush Duel, hay un estilo de juego para cada jugador.',
    formats: ['Traditional TCG', 'Speed Duel', 'Rush Duel', 'Master Duel', 'GOAT Format'],
    products: ['Boosters', 'Structure Decks', 'Collector Boxes', 'Tin de Cartas', 'Cartas Sueltas NM/LP'],
    tip: 'Compramos colecciones. ¡Trae tus cartas duplicadas y te las valoramos al instante!',
  },
  {
    game: 'POKEMON',
    label: 'Pokémon TCG',
    emoji: '🔴',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.06)',
    border: 'rgba(239,68,68,0.25)',
    since: '1996',
    desc: 'El TCG más vendido del mundo con más de 43 billones de cartas producidas. Entrena tu equipo de Pokémon, evoluciona tus creaturas y compite en torneos regionales y nacionales de la mano de Pokémon Organized Play.',
    formats: ['Standard', 'Expanded', 'Unlimited'],
    products: ['Boosters Inglés/Español', 'Elite Trainer Box', 'Bundles', 'Promos Especiales', 'V-Star y EX Premium'],
    tip: 'Tenemos sobrestock de sobres Scarlet & Violet. El próximo set llega en agosto — ¡reserva ahora!',
  },
  {
    game: 'MAGIC',
    label: 'Magic: The Gathering',
    emoji: '🔮',
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.06)',
    border: 'rgba(124,58,237,0.25)',
    since: '1993',
    desc: 'El primer TCG de la historia. Con más de 30 años de lore profundo y miles de cartas únicas, Magic ofrece la mayor profundidad estratégica del mundo de los juegos de cartas. Siete formatos para todos los gustos.',
    formats: ['Standard', 'Pioneer', 'Modern', 'Legacy', 'Vintage', 'Commander', 'Pauper'],
    products: ['Set Boosters', 'Draft Boosters', 'Commander Precon Decks', 'Cartas Sueltas EDH', 'Secret Lair'],
    tip: 'Commander Night todos los sábados. Entrada libre con tu propio mazo de 100 cartas.',
  },
  {
    game: 'DIGIMON',
    label: 'Digimon TCG',
    emoji: '🌐',
    color: '#2E75B6',
    bg: 'rgba(46,117,182,0.06)',
    border: 'rgba(46,117,182,0.25)',
    since: '2020',
    desc: 'El TCG de Digimon revivió la franquicia con mecánicas únicas de evolución y travesía. Con arte impresionante, gameplay fluido y una comunidad en constante crecimiento, es el TCG de moda en Perú.',
    formats: ['Premium'],
    products: ['Booster Packs BT Series', 'Starter Decks', 'Promos Exclusivas', 'Cartas Sueltas Alt-Art'],
    tip: 'El nuevo set BT-22 llega este mes con Digimon de Frontier. ¡Reserva el tuyo!',
  },
  {
    game: 'CARDFIGHT',
    label: 'Cardfight!! Vanguard',
    emoji: '⚔️',
    color: '#DC2626',
    bg: 'rgba(220,38,38,0.06)',
    border: 'rgba(220,38,38,0.25)',
    since: '2011',
    desc: 'El TCG más popular de Japón llega a Trujillo. Lucha en el planeta Cray con más de 15 Clanes diferentes, cada uno con su propia estrategia, mecánicas únicas y estética visual inconfundible.',
    formats: ['Standard', 'Premium', 'V-Standard'],
    products: ['Booster Packs', 'Trial Decks', 'Special Series', 'Cartas Sueltas RR/RRR'],
    tip: 'Somos distribuidores oficiales de Bushiroad en Trujillo. Stock garantizado con cada nuevo set.',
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

        {/* Quick nav */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
          {FRANCHISES.map(f => (
            <a key={f.game} href={`#${f.game}`} style={{
              background: f.bg, border: `1px solid ${f.border}`,
              color: f.color, borderRadius: 20, padding: '0.35rem 1rem',
              fontSize: '0.8rem', fontWeight: 700, textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: 5,
            }}>
              {f.emoji} {f.label}
            </a>
          ))}
        </div>
      </section>

      {/* Franquicias */}
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '3rem 1.5rem' }}>
        {FRANCHISES.map((f) => (
          <article key={f.game} id={f.game} style={{
            background: f.bg,
            border: `1px solid ${f.border}`,
            borderLeft: `4px solid ${f.color}`,
            borderRadius: 18,
            padding: '2.5rem',
            marginBottom: '2.5rem',
          }}>
            {/* Header de la franquicia */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{
                width: 72, height: 72, borderRadius: 16,
                background: `${f.color}20`, border: `2px solid ${f.color}50`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.2rem', flexShrink: 0,
              }}>
                {f.emoji}
              </div>
              <div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: f.color }}>{f.label}</h2>
                  <span style={{
                    background: `${f.color}20`, border: `1px solid ${f.color}50`,
                    color: f.color, borderRadius: 6, padding: '2px 10px',
                    fontSize: '0.72rem', fontWeight: 700,
                  }}>Desde {f.since}</span>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginTop: 4 }}>
                  Disponible en Wijutopia Trujillo
                </p>
              </div>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '1.8rem', fontSize: '0.97rem' }}>
              {f.desc}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{
                background: 'rgba(0,0,0,0.25)', borderRadius: 12, padding: '1.2rem',
              }}>
                <h4 style={{ color: '#D4AF37', fontSize: '0.72rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '0.8rem' }}>
                  Formatos disponibles
                </h4>
                {f.formats.map(fmt => (
                  <div key={fmt} style={{
                    color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem',
                    marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ color: f.color, fontSize: '0.55rem' }}>◆</span> {fmt}
                  </div>
                ))}
              </div>
              <div style={{
                background: 'rgba(0,0,0,0.25)', borderRadius: 12, padding: '1.2rem',
              }}>
                <h4 style={{ color: '#2E75B6', fontSize: '0.72rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '0.8rem' }}>
                  Productos en stock
                </h4>
                {f.products.map(p => (
                  <div key={p} style={{
                    color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem',
                    marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ color: '#2E75B6', fontSize: '0.55rem' }}>◆</span> {p}
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: `${f.color}10`, border: `1px solid ${f.color}30`,
              borderRadius: 10, padding: '0.9rem 1.2rem',
              color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem',
              marginBottom: '1.5rem', lineHeight: 1.6,
            }}>
              💡 <strong style={{ color: f.color }}>Novedad:</strong> {f.tip}
            </div>

            <a href={`${CATALOG}?game=${f.game}`} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: f.color, color: '#050A14',
              padding: '0.7rem 1.8rem', borderRadius: 10,
              fontWeight: 800, fontSize: '0.92rem', textDecoration: 'none',
              boxShadow: `0 4px 16px ${f.color}30`,
            }}>
              🛒 Ver cartas {f.label} en el catálogo →
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
