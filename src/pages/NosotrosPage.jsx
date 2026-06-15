import React from 'react';

const CATALOG = 'https://wijutopia-catalogo.vercel.app';

const TIMELINE = [
  { year: '2017', title: 'Fundación', desc: 'Wijutopia abre sus puertas en Trujillo con enfoque en Yu-Gi-Oh! y Pokémon TCG. Primeros torneos locales.' },
  { year: '2019', title: 'Expansión', desc: 'Incorporamos Magic: The Gathering y Digimon TCG. Primer torneo interescolar con más de 80 participantes.' },
  { year: '2021', title: 'Digital', desc: 'Lanzamos sistema de preordenamiento online y catálogo digital para clientes en toda La Libertad.' },
  { year: '2023', title: 'Cardfight', desc: 'Nos convertimos en distribuidores oficiales de Bushiroad. Llegada de Cardfight!! Vanguard a Trujillo.' },
  { year: '2026', title: 'Plataforma Web', desc: 'Lanzamos el sistema integral Wijutopia: catálogo online, autenticación facial y comercio electrónico.' },
];

const VALUES = [
  { icon: '🔐', title: 'Autenticidad', desc: 'Garantizamos que cada carta es original. Trabajamos únicamente con distribuidores certificados y somos dealers verificados.' },
  { icon: '🤝', title: 'Comunidad', desc: 'Somos más que una tienda. Organizamos torneos, aprendo-juego y eventos especiales para unir a la comunidad TCG trujillana.' },
  { icon: '📚', title: 'Conocimiento', desc: 'Nuestro equipo son jugadores activos. Te asesoramos sobre qué cartas conseguir, qué decks armar y cómo mejorar tu juego.' },
  { icon: '💎', title: 'Excelencia', desc: 'Cuidamos cada carta como si fuera nuestra. Almacenaje en condiciones controladas y embalaje premium en todos los envíos.' },
];

export default function NosotrosPage() {
  return (
    <div>
      {/* Header */}
      <section style={{
        background: 'linear-gradient(135deg, #050A14, #0A1929)',
        padding: '4rem 1.5rem',
        borderBottom: '1px solid rgba(212,175,55,0.15)',
      }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{
            display: 'inline-block', background: 'rgba(212,175,55,0.1)',
            border: '1px solid rgba(212,175,55,0.3)', color: '#D4AF37',
            borderRadius: 20, padding: '0.35rem 1.2rem',
            fontSize: '0.78rem', fontWeight: 700, letterSpacing: 2,
            textTransform: 'uppercase', marginBottom: '1.2rem',
          }}>
            🃏 Nuestra Historia
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '1rem' }}>
            Sobre Nosotros
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: 700 }}>
            Somos <strong style={{ color: '#D4AF37' }}>Wijutopia Trujillo TCG</strong>, la tienda de
            Trading Card Games más completa del norte del Perú. Desde 2017, conectamos a coleccionistas,
            jugadores competitivos y fanáticos del anime a través de sus cartas favoritas.
          </p>
        </div>
      </section>

      {/* Misión + Visión */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div style={{
            background: 'rgba(212,175,55,0.06)',
            border: '1px solid rgba(212,175,55,0.2)',
            borderRadius: 16, padding: '2rem',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎯</div>
            <h2 style={{ color: '#D4AF37', fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.8rem' }}>
              Nuestra Misión
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Proveer cartas TCG auténticas, accesibles y con garantía de calidad a toda la comunidad
              de jugadores y coleccionistas de Trujillo y el norte del Perú, fomentando una comunidad
              sana, competitiva y apasionada.
            </p>
          </div>
          <div style={{
            background: 'rgba(46,117,182,0.06)',
            border: '1px solid rgba(46,117,182,0.2)',
            borderRadius: 16, padding: '2rem',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔭</div>
            <h2 style={{ color: '#2E75B6', fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.8rem' }}>
              Nuestra Visión
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Ser el hub TCG de referencia del norte del Perú: el lugar donde los jugadores se forman,
              compiten y coleccionan, con tecnología que facilita el acceso al catálogo desde cualquier
              dispositivo y en cualquier momento.
            </p>
          </div>
          <div style={{
            background: 'rgba(124,58,237,0.06)',
            border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: 16, padding: '2rem',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🏆</div>
            <h2 style={{ color: '#7C3AED', fontWeight: 800, fontSize: '1.2rem', marginBottom: '0.8rem' }}>
              Nuestro Compromiso
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, fontSize: '0.95rem' }}>
              Organizamos torneos semanales con árbitros certificados, ofrecemos asesoría gratuita
              para nuevos jugadores y garantizamos autenticidad en el 100% de nuestras cartas.
              Tu confianza es nuestro activo más valioso.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.1)',
        borderBottom: '1px solid rgba(212,175,55,0.1)',
        padding: '4rem 1.5rem',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '0.5rem' }}>
            Nuestra Historia
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: '3rem' }}>
            Casi una década construyendo la comunidad TCG de Trujillo
          </p>

          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', left: 60, top: 0, bottom: 0, width: 2,
              background: 'linear-gradient(to bottom, #D4AF37, rgba(212,175,55,0.1))',
            }} />
            {TIMELINE.map((t, i) => (
              <div key={t.year} style={{
                display: 'flex', gap: '1.5rem', marginBottom: '2.5rem', alignItems: 'flex-start',
              }}>
                <div style={{ textAlign: 'right', minWidth: 50, paddingTop: 4 }}>
                  <span style={{ color: '#D4AF37', fontWeight: 800, fontSize: '1rem' }}>{t.year}</span>
                </div>
                <div style={{
                  width: 16, height: 16, borderRadius: '50%', flexShrink: 0, marginTop: 3,
                  background: '#D4AF37', border: '3px solid #050A14',
                  boxShadow: '0 0 12px rgba(212,175,55,0.4)',
                  zIndex: 1,
                }} />
                <div style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12, padding: '1rem 1.2rem', flex: 1,
                }}>
                  <h3 style={{ color: '#E8EAF6', fontWeight: 700, marginBottom: '0.4rem' }}>{t.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', lineHeight: 1.7 }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section style={{ padding: '4rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: '0.5rem' }}>
          Nuestros Valores
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: '2.5rem' }}>
          Los principios que guían cada decisión en Wijutopia
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {VALUES.map(v => (
            <div key={v.title} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(212,175,55,0.12)',
              borderRadius: 14, padding: '1.8rem',
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>{v.icon}</div>
              <h3 style={{ color: '#D4AF37', fontWeight: 700, marginBottom: '0.6rem' }}>{v.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', lineHeight: 1.7 }}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ubicación */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.1)',
        padding: '4rem 1.5rem',
      }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Encuéntranos</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2.5rem' }}>
            Visítanos en nuestra tienda física en el corazón de Trujillo
          </p>
          <div style={{
            background: 'rgba(212,175,55,0.06)',
            border: '1px solid rgba(212,175,55,0.2)',
            borderRadius: 16, padding: '2rem',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem',
          }}>
            {[
              { icon: '📍', label: 'Dirección', val: 'Av. América Sur 2457\nTrujillo, La Libertad' },
              { icon: '🕐', label: 'Horarios', val: 'Lun–Sáb: 10:00–20:00\nDom: 11:00–18:00' },
              { icon: '📞', label: 'Teléfono', val: '+51 044-123-456\n+51 987-654-321 (WhatsApp)' },
              { icon: '📧', label: 'Email', val: 'info@wijutopia.com\nventas@wijutopia.com' },
            ].map(c => (
              <div key={c.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{c.icon}</div>
                <div style={{ color: '#D4AF37', fontWeight: 700, fontSize: '0.78rem', marginBottom: '0.4rem', letterSpacing: 1, textTransform: 'uppercase' }}>
                  {c.label}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.85rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                  {c.val}
                </div>
              </div>
            ))}
          </div>
          <a href={CATALOG} style={{
            display: 'inline-flex', marginTop: '2rem', alignItems: 'center', gap: 8,
            background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
            color: '#050A14', padding: '0.8rem 2rem',
            borderRadius: 10, fontWeight: 800, fontSize: '0.95rem',
          }}>
            🛒 Visitar el Catálogo Online
          </a>
        </div>
      </section>
    </div>
  );
}
