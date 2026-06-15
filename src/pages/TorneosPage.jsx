import React from 'react';

const WEEKLY = [
  {
    day: 'Viernes',
    game: 'YUGIOH',
    label: 'Yu-Gi-Oh! Friday Night',
    emoji: '⚡',
    color: '#D4AF37',
    time: '7:00 PM',
    format: 'Advanced Format',
    entry: 'S/ 5.00',
    prizes: 'Booster packs + cartas sueltas prizewall',
    spots: 16,
    desc: 'El torneo más popular de la semana. Formato Avanzado oficial de Konami. Árbitro certificado presente.',
  },
  {
    day: 'Sábado',
    game: 'POKEMON',
    label: 'Pokémon TCG League',
    emoji: '🔴',
    color: '#EF4444',
    time: '4:00 PM',
    format: 'Standard',
    entry: 'S/ 5.00',
    prizes: 'Sobres + promos exclusivas de tienda',
    spots: 16,
    desc: 'Liga oficial de Pokémon TCG. Válido para ranking de torneos regionales y nacionales.',
  },
  {
    day: 'Sábado',
    game: 'MAGIC',
    label: 'Commander Night',
    emoji: '🔮',
    color: '#7C3AED',
    time: '6:00 PM',
    format: 'Commander (EDH)',
    entry: 'Libre',
    prizes: 'Premios sorpresa por mesas',
    spots: 20,
    desc: 'Commander Night casual y competitivo. Trae tu mazo de 100 cartas. Mesas de 4 jugadores.',
  },
  {
    day: 'Domingo',
    game: 'CARDFIGHT',
    label: 'Vanguard Sunday Clash',
    emoji: '⚔️',
    color: '#DC2626',
    time: '3:00 PM',
    format: 'Standard / Premium',
    entry: 'S/ 3.00',
    prizes: 'Sobres BT + cartas promo Bushiroad',
    spots: 12,
    desc: 'Torneo semanal oficial de Cardfight!! Vanguard con mazos Standard y Premium bienvenidos.',
  },
];

const UPCOMING = [
  {
    date: '21 Jun 2026',
    game: 'YUGIOH',
    color: '#D4AF37',
    title: 'Yu-Gi-Oh! Regional Trujillo',
    desc: 'Clasificatorio regional oficial con invitación al Nacional Lima. Formato Advanced. 32+ participantes esperados.',
    entry: 'S/ 20.00',
    prizes: 'Trofeo + cartas promo + 1er lugar viaje a Nacional',
    spots: 32,
  },
  {
    date: '28 Jun 2026',
    game: 'POKEMON',
    color: '#EF4444',
    title: 'Pokémon Challenge Cup — La Libertad',
    desc: 'El clasificatorio más grande de la región. Top 4 clasifican al Torneo Nacional de Lima en agosto.',
    entry: 'S/ 15.00',
    prizes: 'Elite Trainer Box + paquetes de sobres + viaje al Nacional (Top 4)',
    spots: 40,
  },
  {
    date: '12 Jul 2026',
    game: 'MAGIC',
    color: '#7C3AED',
    title: 'Magic Draft Weekend — Bloomburrow',
    desc: 'Draft del set Bloomburrow 2026. Precio incluye 3 sobres de draft. El mejor récord gana el mazo sellado completo.',
    entry: 'S/ 35.00',
    prizes: 'Mazos sellados + cartas promo exclusivas del set',
    spots: 24,
  },
];

const RULES = [
  'Presentar DNI o carnet de estudiante al registrarse',
  'Mazos deben estar construidos según el formato del torneo',
  'Se aplican las últimas listas de formatos oficiales de cada franquicia',
  'Árbitro certificado presente en todos los torneos (excepto Commander Night casual)',
  'Prohibido el uso de cartas dañadas o alteradas sin autorización',
  'Resultado de los árbitros es inapelable en el local. Apelaciones a juez regional vía federación',
  'Conducta deportiva obligatoria. Descalificación por conducta antideportiva grave',
];

export default function TorneosPage() {
  return (
    <div>
      {/* Header */}
      <section style={{
        background: 'linear-gradient(135deg, #050A14, #0A1929)',
        padding: '4rem 1.5rem',
        borderBottom: '1px solid rgba(212,175,55,0.15)',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-block', background: 'rgba(212,175,55,0.1)',
          border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37',
          borderRadius: 20, padding: '0.35rem 1.2rem',
          fontSize: '0.78rem', fontWeight: 700, letterSpacing: 2,
          textTransform: 'uppercase', marginBottom: '1.2rem',
        }}>
          🏆 Competencia TCG
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '1rem' }}>
          Torneos Semanales
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
          Competencia formal todas las semanas. Árbitros certificados, premios en cartas y
          clasificaciones a torneos nacionales.
        </p>
      </section>

      {/* Torneos semanales */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.4rem' }}>
          Calendario Semanal
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2.5rem' }}>
          Torneos recurrentes todos los fines de semana en la tienda
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.2rem' }}>
          {WEEKLY.map(t => (
            <div key={t.title} style={{
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${t.color}30`,
              borderRadius: 16, padding: '1.8rem',
              borderTop: `3px solid ${t.color}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.8rem' }}>
                <span style={{ fontSize: '2rem' }}>{t.emoji}</span>
                <span style={{
                  background: `${t.color}15`, color: t.color,
                  borderRadius: 6, padding: '3px 8px', fontSize: '0.72rem', fontWeight: 700,
                }}>{t.day}</span>
              </div>
              <h3 style={{ color: t.color, fontWeight: 800, fontSize: '1.05rem', marginBottom: '0.4rem' }}>
                {t.label}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', marginBottom: '1.2rem', lineHeight: 1.6 }}>
                {t.desc}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {[
                  { l: 'Hora', v: t.time },
                  { l: 'Cupos', v: `${t.spots} jugadores` },
                  { l: 'Formato', v: t.format },
                  { l: 'Inscripción', v: t.entry },
                ].map(x => (
                  <div key={x.l}>
                    <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1 }}>{x.l}</div>
                    <div style={{ color: '#E8EAF6', fontWeight: 600, fontSize: '0.85rem' }}>{x.v}</div>
                  </div>
                ))}
              </div>
              <div style={{
                marginTop: '1rem', background: `${t.color}10`,
                border: `1px solid ${t.color}25`, borderRadius: 8,
                padding: '0.6rem 0.8rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)',
              }}>
                🏅 Premios: {t.prizes}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Torneos especiales */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.1)',
        borderBottom: '1px solid rgba(212,175,55,0.1)',
        padding: '4rem 1.5rem',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.4rem' }}>
            Próximos Torneos Especiales
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2.5rem' }}>
            Clasificatorios y torneos de alto nivel con premios mayores
          </p>

          {UPCOMING.map(t => (
            <div key={t.title} style={{
              background: 'rgba(255,255,255,0.03)',
              border: `1px solid ${t.color}25`,
              borderRadius: 14, padding: '1.8rem',
              marginBottom: '1.2rem',
              display: 'grid', gridTemplateColumns: '120px 1fr', gap: '1.5rem', alignItems: 'start',
            }}>
              <div style={{
                background: `${t.color}15`, border: `1px solid ${t.color}40`,
                borderRadius: 10, padding: '1rem', textAlign: 'center',
              }}>
                <div style={{ color: t.color, fontWeight: 900, fontSize: '1.3rem', lineHeight: 1 }}>
                  {t.date.split(' ')[0]}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', marginTop: 2 }}>
                  {t.date.split(' ').slice(1).join(' ')}
                </div>
                <div style={{ color: t.color, fontSize: '0.7rem', fontWeight: 700, marginTop: 6 }}>
                  {t.game}
                </div>
              </div>
              <div>
                <h3 style={{ color: '#E8EAF6', fontWeight: 700, marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                  {t.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', lineHeight: 1.7, marginBottom: '1rem' }}>
                  {t.desc}
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>
                    💰 <strong style={{ color: '#E8EAF6' }}>Inscripción:</strong> {t.entry}
                  </span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>
                    👥 <strong style={{ color: '#E8EAF6' }}>Cupos:</strong> {t.spots}
                  </span>
                </div>
                <div style={{ marginTop: '0.6rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>
                  🏆 <strong style={{ color: '#D4AF37' }}>Premios:</strong> {t.prizes}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reglamento */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 800, margin: '0 auto' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem', textAlign: 'center' }}>
          Reglamento General
        </h2>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(212,175,55,0.15)',
          borderRadius: 14, padding: '2rem',
        }}>
          {RULES.map((r, i) => (
            <div key={i} style={{
              display: 'flex', gap: 12, paddingBottom: '1rem',
              marginBottom: i < RULES.length - 1 ? '1rem' : 0,
              borderBottom: i < RULES.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}>
              <span style={{
                minWidth: 24, height: 24, borderRadius: '50%',
                background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)',
                color: '#D4AF37', fontSize: '0.75rem', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{i + 1}</span>
              <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.6, paddingTop: 2 }}>
                {r}
              </span>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: '1.5rem', textAlign: 'center',
          color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem',
        }}>
          Para consultas sobre reglamento o inscripciones, escríbenos por WhatsApp al{' '}
          <strong style={{ color: '#D4AF37' }}>+51 987-654-321</strong>
        </div>
      </section>
    </div>
  );
}
