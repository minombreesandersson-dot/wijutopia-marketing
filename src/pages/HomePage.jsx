import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

const FRANCHISES = [
  { game: 'YUGIOH',    label: 'Yu-Gi-Oh!',           emoji: '⚡', color: '#D4AF37', sets: '25+ sets' },
  { game: 'POKEMON',   label: 'Pokémon TCG',          emoji: '🔴', color: '#EF4444', sets: '20+ sets' },
  { game: 'MAGIC',     label: 'Magic: The Gathering',  emoji: '🔮', color: '#7C3AED', sets: '15+ sets' },
  { game: 'DIGIMON',   label: 'Digimon TCG',           emoji: '🌐', color: '#2E75B6', sets: '10+ sets' },
  { game: 'CARDFIGHT', label: 'Cardfight!! Vanguard',  emoji: '⚔️', color: '#DC2626', sets: '8+ sets' },
];

const BENEFITS = [
  { icon: '🔐', title: 'Cartas 100% Auténticas', desc: 'Todos nuestros productos son originales. Importación directa de distribuidores certificados en EE.UU., Japón y Chile. Garantía de autenticidad en cada compra.' },
  { icon: '🏆', title: 'Torneos Semanales', desc: 'Compite cada semana en torneos de YUGIOH, Pokémon y Magic con árbitros certificados. Clasificaciones para torneos regionales y nacionales de Perú.' },
  { icon: '💰', title: 'Precios Competitivos', desc: 'Los mejores precios de la región. Monitoreamos TCGPlayer y Cardmarket diariamente para garantizarte el mejor valor por tu inversión.' },
  { icon: '📦', title: 'Envíos a Todo Perú', desc: 'Envíos seguros a Lima, Arequipa, Cusco y todo el Perú. Empaque premium con protectores y toploader para cada carta. Tracking incluido.' },
  { icon: '🤝', title: 'Compramos tu Colección', desc: '¿Tienes cartas que ya no usas? Valuamos tu colección de forma justa. Pagamos en efectivo o te damos crédito para nuevas cartas.' },
  { icon: '🎓', title: 'Asesoría Gratuita', desc: 'Nuestro equipo son jugadores activos y competitivos. Te asesoramos sobre qué deck armar, qué cartas priorizar y cómo mejorar tu juego.' },
];

const NEWS = [
  {
    date: '10 Jun 2026', tag: 'YUGIOH', tagColor: '#D4AF37',
    title: 'Infinite Forbidden: +100 cartas nuevas disponibles',
    desc: 'El set más esperado del año ya está en stock. Secret Rares, Collector Rares, Quarter Century y más. Abre antes de que se agoten los singles premium.',
  },
  {
    date: '05 Jun 2026', tag: 'POKEMON', tagColor: '#EF4444',
    title: 'Torneo Regional Pokémon — Clasificatorio Lima',
    desc: 'Wijutopia organiza el clasificatorio regional más grande de La Libertad. Los 4 mejores jugadores van al Nacional en Lima con gastos cubiertos.',
  },
  {
    date: '01 Jun 2026', tag: 'MAGIC', tagColor: '#7C3AED',
    title: 'Commander Night todos los sábados 6 PM',
    desc: 'Únete a la Commander Night de los sábados. Entrada libre con tu propio mazo de 100 cartas. Premios sorpresa por mesas y rifas entre participantes.',
  },
  {
    date: '25 May 2026', tag: 'DIGIMON', tagColor: '#2E75B6',
    title: 'BT-22 Frontier llegó: Digimon nuevos en stock',
    desc: 'El set más temático de Digimon TCG en 2026. Cartas de los DigiDestined de Frontier con arte exclusivo japonés. Singles y sobres disponibles.',
  },
];

const STATS = [
  { num: '5', label: 'Franquicias TCG', icon: '🃏' },
  { num: '500+', label: 'Cartas en catálogo', icon: '📦' },
  { num: '9', label: 'Años de experiencia', icon: '⭐' },
  { num: '3/sem', label: 'Torneos', icon: '🏆' },
  { num: '1000+', label: 'Clientes felices', icon: '😊' },
];

const TESTIMONIALS = [
  { name: 'Carlos M.', role: 'Duelista YGO', rating: 5, text: 'La mejor tienda de Trujillo sin duda. Precios justos, cartas auténticas y siempre hay stock de lo que necesito para mi deck.' },
  { name: 'Valeria R.', role: 'Jugadora Pokémon', rating: 5, text: 'Encontré cartas que buscaba hace meses a un precio increíble. El equipo me ayudó a armar mi deck de competencia. ¡Muy recomendada!' },
  { name: 'Diego T.', role: 'Commander player', rating: 5, text: 'Las Commander Nights del sábado son lo mejor. Gran comunidad, buenos premios y el ambiente es súper positivo. 10/10.' },
];

const PRODUCTS = [
  { emoji: '📦', label: 'Sobres / Boosters', desc: 'Packs sellados de todos los sets disponibles, inglés y español.' },
  { emoji: '🃏', label: 'Cartas Sueltas', desc: 'Singles en todas las condiciones NM, LP, MP. Cartas competitivas y coleccionismo.' },
  { emoji: '🗂️', label: 'Mazos Completos', desc: 'Structure Decks, Commander Decks y Trial Decks de todas las franquicias.' },
  { emoji: '🏆', label: 'Colecciones Premium', desc: 'Collector Boxes, Tin Boxes, ETBs y productos de edición limitada.' },
  { emoji: '🛡️', label: 'Accesorios TCG', desc: 'Sleeves, playmats, deck boxes, toploader y portfolios para proteger tus cartas.' },
  { emoji: '✨', label: 'Promos Exclusivas', desc: 'Cartas promo de torneos, cartas regionales y alternates arts.' },
];

export default function HomePage() {
  const [activeNews, setActiveNews] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveNews(i => (i + 1) % NEWS.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(160deg, #050A14 0%, #0A1929 60%, #0D2137 100%)',
        padding: 'clamp(4rem,10vh,8rem) 1.5rem',
        textAlign: 'center',
      }}>
        {/* Glow effects */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '80vw', height: '60vw', background: 'radial-gradient(ellipse, rgba(212,175,55,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: '40%', left: '10%', width: 200, height: 200, background: 'radial-gradient(circle, rgba(46,117,182,0.08) 0%, transparent 70%)' }} />
          <div style={{ position: 'absolute', top: '20%', right: '5%', width: 160, height: 160, background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />
        </div>

        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.35)',
            color: '#D4AF37', borderRadius: 20,
            padding: '0.35rem 1.2rem', fontSize: '0.78rem', fontWeight: 700,
            letterSpacing: 2, textTransform: 'uppercase', marginBottom: '1.5rem',
          }}>
            <span style={{ width: 6, height: 6, background: '#D4AF37', borderRadius: '50%', animation: 'none' }} />
            Trujillo · La Libertad · Perú · Desde 2017
          </div>

          <h1 style={{
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 900, lineHeight: 1.05, marginBottom: '1.2rem',
            background: 'linear-gradient(135deg, #E8EAF6 0%, #D4AF37 60%, #B8952E 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            Wijutopia<br />TCG Store
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            color: 'rgba(232,234,246,0.7)', maxWidth: 580, margin: '0 auto 2.5rem',
            lineHeight: 1.8,
          }}>
            La tienda de <strong style={{ color: '#D4AF37' }}>Trading Card Games</strong> más completa
            del norte del Perú. Cartas auténticas, torneos semanales y la mejor comunidad TCG de Trujillo.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={CATALOG} style={{
              background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
              color: '#050A14', padding: '1rem 2.4rem',
              borderRadius: 12, fontWeight: 800, fontSize: '1rem',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              boxShadow: '0 6px 24px rgba(212,175,55,0.3)',
            }}>
              🛒 Ver Catálogo de Cartas
            </a>
            <Link to="/franquicias" style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.15)',
              color: '#E8EAF6', padding: '1rem 2rem',
              borderRadius: 12, fontWeight: 600, fontSize: '0.95rem',
              display: 'inline-flex', alignItems: 'center', gap: 8,
            }}>
              Nuestras Franquicias →
            </Link>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 'clamp(1.5rem, 4vw, 4rem)',
          marginTop: 'clamp(3rem, 8vh, 6rem)', flexWrap: 'wrap',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: '2.5rem',
        }}>
          {STATS.map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{s.icon}</div>
              <div style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', fontWeight: 900, color: '#D4AF37', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FRANQUICIAS ── */}
      <section style={{ padding: 'clamp(3rem,8vh,5rem) 1.5rem', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, color: '#E8EAF6', marginBottom: '0.5rem' }}>
            Nuestras Franquicias
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.45)', maxWidth: 480, margin: '0 auto' }}>
            Las 5 principales franquicias de Trading Card Games del mundo, todas con stock permanente
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '1rem' }}>
          {FRANCHISES.map(f => (
            <a key={f.game} href={`${CATALOG}?game=${f.game}`} style={{
              background: `${f.color}06`,
              border: `1px solid ${f.color}30`,
              borderTop: `3px solid ${f.color}`,
              borderRadius: 14, padding: '1.6rem 1.2rem',
              textAlign: 'center', textDecoration: 'none',
              display: 'block', cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${f.color}20`; e.currentTarget.style.background = `${f.color}10`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; e.currentTarget.style.background = `${f.color}06`; }}
            >
              <div style={{ fontSize: '2.4rem', marginBottom: '0.7rem' }}>{f.emoji}</div>
              <div style={{ color: f.color, fontWeight: 800, fontSize: '0.95rem', marginBottom: '0.3rem' }}>{f.label}</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem', marginBottom: '0.8rem' }}>{f.sets} disponibles</div>
              <div style={{ color: f.color, fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                Ver cartas <span>→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── PRODUCTOS ── */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.08)',
        borderBottom: '1px solid rgba(212,175,55,0.08)',
        padding: 'clamp(3rem,8vh,5rem) 1.5rem',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
              Qué Encontrarás en Wijutopia
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', maxWidth: 480, margin: '0 auto' }}>
              Todo lo que un duelista, entrenador o planeswalker necesita
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' }}>
            {PRODUCTS.map(p => (
              <div key={p.label} style={{
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(212,175,55,0.12)',
                borderRadius: 14, padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.8rem', flexShrink: 0 }}>{p.emoji}</span>
                <div>
                  <div style={{ color: '#D4AF37', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>{p.label}</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <a href={CATALOG} style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)',
              color: '#D4AF37', padding: '0.8rem 2rem',
              borderRadius: 10, fontWeight: 700, fontSize: '0.95rem',
            }}>
              🛒 Explorar todo el catálogo →
            </a>
          </div>
        </div>
      </section>

      {/* ── BENEFICIOS ── */}
      <section style={{ padding: 'clamp(3rem,8vh,5rem) 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            ¿Por qué elegir Wijutopia?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', maxWidth: 480, margin: '0 auto' }}>
            Más que una tienda — somos la comunidad TCG del norte del Perú
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.2rem' }}>
          {BENEFITS.map(b => (
            <div key={b.title} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(212,175,55,0.1)',
              borderRadius: 14, padding: '1.8rem',
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{b.icon}</div>
              <div style={{ color: '#D4AF37', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.6rem' }}>{b.title}</div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', lineHeight: 1.7 }}>{b.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NOTICIAS ── */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.08)',
        borderBottom: '1px solid rgba(212,175,55,0.08)',
        padding: 'clamp(3rem,8vh,5rem) 1.5rem',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, marginBottom: '0.3rem' }}>
                Últimas Noticias
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.4)' }}>Novedades de la tienda y el mundo TCG</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.2rem' }}>
            {NEWS.map((n, i) => (
              <article key={n.title} style={{
                background: 'rgba(255,255,255,0.04)',
                border: `1px solid rgba(255,255,255,${i === activeNews ? '0.15' : '0.07'})`,
                borderRadius: 14, padding: '1.5rem',
                boxShadow: i === activeNews ? `0 4px 20px rgba(255,255,255,0.05)` : 'none',
                transition: 'all 0.3s',
              }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: '0.8rem' }}>
                  <span style={{
                    background: `${n.tagColor}20`, color: n.tagColor,
                    border: `1px solid ${n.tagColor}40`,
                    borderRadius: 6, padding: '2px 8px', fontSize: '0.7rem', fontWeight: 700,
                  }}>{n.tag}</span>
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>{n.date}</span>
                </div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#E8EAF6', marginBottom: '0.5rem', lineHeight: 1.4 }}>
                  {n.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.83rem', lineHeight: 1.6 }}>{n.desc}</p>
              </article>
            ))}
          </div>

          {/* Indicadores */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: '1.5rem' }}>
            {NEWS.map((_, i) => (
              <button key={i} onClick={() => setActiveNews(i)} style={{
                width: i === activeNews ? 20 : 8, height: 8, borderRadius: 4,
                background: i === activeNews ? '#D4AF37' : 'rgba(255,255,255,0.2)',
                border: 'none', cursor: 'pointer', transition: 'all 0.3s',
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section style={{ padding: 'clamp(3rem,8vh,5rem) 1.5rem', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            Lo que dicen nuestros clientes
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>
            Más de 1,000 jugadores confían en Wijutopia
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.2rem' }}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{
              background: 'rgba(212,175,55,0.04)',
              border: '1px solid rgba(212,175,55,0.15)',
              borderRadius: 14, padding: '1.5rem',
            }}>
              <div style={{ display: 'flex', gap: 4, marginBottom: '1rem' }}>
                {Array(t.rating).fill(0).map((_, i) => (
                  <span key={i} style={{ color: '#D4AF37', fontSize: '1rem' }}>★</span>
                ))}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1rem', fontStyle: 'italic' }}>
                "{t.text}"
              </p>
              <div>
                <div style={{ color: '#E8EAF6', fontWeight: 700, fontSize: '0.88rem' }}>{t.name}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TORNEOS PROMO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0A1929, #0D2137)',
        borderTop: '1px solid rgba(212,175,55,0.15)',
        borderBottom: '1px solid rgba(212,175,55,0.15)',
        padding: 'clamp(3rem,8vh,5rem) 1.5rem',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', alignItems: 'center' }}>
          <div>
            <div style={{
              display: 'inline-block', background: 'rgba(212,175,55,0.1)',
              border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37',
              borderRadius: 20, padding: '0.3rem 1rem',
              fontSize: '0.75rem', fontWeight: 700, letterSpacing: 2,
              textTransform: 'uppercase', marginBottom: '1rem',
            }}>
              🏆 Torneos Semanales
            </div>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.2 }}>
              Compite todos los<br />fines de semana
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
              Torneos de Yu-Gi-Oh! los viernes, Pokémon los sábados, Commander Night los sábados
              y Vanguard los domingos. Árbitros certificados y premios en cartas.
            </p>
            <Link to="/torneos" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
              color: '#050A14', padding: '0.8rem 1.8rem',
              borderRadius: 10, fontWeight: 800, fontSize: '0.92rem',
              textDecoration: 'none',
            }}>
              Ver calendario de torneos →
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
            {[
              { day: 'Viernes', game: 'Yu-Gi-Oh!', time: '7 PM', color: '#D4AF37' },
              { day: 'Sábado', game: 'Pokémon', time: '4 PM', color: '#EF4444' },
              { day: 'Sábado', game: 'Commander', time: '6 PM', color: '#7C3AED' },
              { day: 'Domingo', game: 'Vanguard', time: '3 PM', color: '#DC2626' },
            ].map(t => (
              <div key={`${t.day}-${t.game}`} style={{
                background: `${t.color}10`, border: `1px solid ${t.color}30`,
                borderRadius: 10, padding: '1rem',
              }}>
                <div style={{ color: t.color, fontWeight: 700, fontSize: '0.8rem', marginBottom: '0.3rem' }}>{t.game}</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>{t.day} · {t.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UBICACIÓN ── */}
      <section style={{ padding: 'clamp(3rem,8vh,5rem) 1.5rem', maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            Encuéntranos en Trujillo
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)' }}>Visítanos en nuestra tienda física o contáctanos por WhatsApp</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { icon: '📍', label: 'Dirección', val: 'Av. América Sur 2457\nTrujillo, La Libertad, Perú' },
            { icon: '🕐', label: 'Horarios', val: 'Lun–Sáb: 10:00–20:00\nDom: 11:00–18:00' },
            { icon: '💬', label: 'WhatsApp', val: '+51 987-654-321\nRespuesta inmediata' },
            { icon: '📞', label: 'Teléfono', val: '+51 044-123-456\nAtt. al cliente' },
          ].map(c => (
            <div key={c.label} style={{
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(212,175,55,0.1)',
              borderRadius: 12, padding: '1.2rem', textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{c.icon}</div>
              <div style={{ color: '#D4AF37', fontSize: '0.72rem', fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: '0.4rem' }}>{c.label}</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{c.val}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://wa.me/51987654321?text=Hola%20Wijutopia%2C%20quiero%20información" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#25D366', color: '#fff', padding: '0.8rem 1.8rem',
            borderRadius: 10, fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none',
          }}>
            💬 Chatear por WhatsApp
          </a>
          <Link to="/contacto" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
            color: '#E8EAF6', padding: '0.8rem 1.8rem',
            borderRadius: 10, fontWeight: 600, fontSize: '0.92rem', textDecoration: 'none',
          }}>
            📬 Más formas de contacto
          </Link>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0A1929 0%, #050A14 100%)',
        borderTop: '1px solid rgba(212,175,55,0.2)',
        padding: 'clamp(3rem,8vh,5rem) 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🃏</div>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, marginBottom: '1rem', lineHeight: 1.2 }}>
            ¿Listo para tu siguiente carta?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2rem', fontSize: '1rem', lineHeight: 1.7 }}>
            Más de 500 cartas disponibles en nuestro catálogo online. Yu-Gi-Oh!, Pokémon, Magic,
            Digimon y Cardfight!! Vanguard te esperan.
          </p>
          <a href={CATALOG} style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
            color: '#050A14', padding: '1.1rem 3rem',
            borderRadius: 14, fontWeight: 900, fontSize: '1.05rem',
            boxShadow: '0 8px 30px rgba(212,175,55,0.3)',
          }}>
            🛒 Ir al Catálogo TCG
          </a>
          <p style={{ marginTop: '1.2rem', color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>
            Catálogo actualizado diariamente · Envíos a todo Perú · Pago Yape, Plin, transferencia y efectivo
          </p>
        </div>
      </section>
    </div>
  );
}
