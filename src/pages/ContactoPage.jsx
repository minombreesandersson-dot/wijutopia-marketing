import React, { useState } from 'react';

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' });
  const [sent, setSent] = useState(false);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 10, padding: '0.75rem 1rem',
    color: '#E8EAF6', fontSize: '0.95rem',
    outline: 'none', boxSizing: 'border-box',
  };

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
          📬 Estamos para ayudarte
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, marginBottom: '1rem' }}>
          Contáctanos
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 480, margin: '0 auto', fontSize: '1rem', lineHeight: 1.7 }}>
          ¿Buscas una carta específica? ¿Tienes preguntas sobre torneos? ¿Quieres comprar al por mayor?
          Escríbenos y te respondemos en menos de 24 horas.
        </p>
      </section>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '3rem', alignItems: 'start' }}>

          {/* Info de contacto */}
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>
              Información de Contacto
            </h2>

            {[
              {
                icon: '📍',
                title: 'Dirección',
                lines: ['Av. América Sur 2457', 'Trujillo, La Libertad', 'Perú'],
              },
              {
                icon: '🕐',
                title: 'Horarios de Atención',
                lines: ['Lunes – Sábado: 10:00 – 20:00', 'Domingo: 11:00 – 18:00'],
              },
              {
                icon: '📞',
                title: 'Teléfonos',
                lines: ['+51 044-123-456 (Tienda)', '+51 987-654-321 (WhatsApp)'],
              },
              {
                icon: '📧',
                title: 'Correos',
                lines: ['info@wijutopia.com', 'ventas@wijutopia.com'],
              },
            ].map(c => (
              <div key={c.title} style={{
                display: 'flex', gap: '1rem', marginBottom: '1.8rem', alignItems: 'flex-start',
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: 'rgba(212,175,55,0.1)',
                  border: '1px solid rgba(212,175,55,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem', flexShrink: 0,
                }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ color: '#D4AF37', fontWeight: 700, fontSize: '0.82rem', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: 1 }}>
                    {c.title}
                  </div>
                  {c.lines.map(l => (
                    <div key={l} style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.7 }}>{l}</div>
                  ))}
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/51987654321?text=Hola%20Wijutopia%2C%20tengo%20una%20consulta"
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: '#25D366', color: '#fff',
                padding: '0.85rem 1.5rem', borderRadius: 12,
                fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem',
                textDecoration: 'none',
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>💬</span>
              Chatear por WhatsApp
            </a>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>
              Respondemos en minutos durante horario de atención
            </p>
          </div>

          {/* Formulario */}
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>
              Envíanos un Mensaje
            </h2>

            {sent ? (
              <div style={{
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: 14, padding: '2.5rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <h3 style={{ color: '#22C55E', fontWeight: 700, marginBottom: '0.5rem' }}>
                  ¡Mensaje enviado!
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  Gracias por contactarnos. Te responderemos a <strong style={{ color: '#E8EAF6' }}>{form.email}</strong>{' '}
                  en menos de 24 horas.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ nombre: '', email: '', asunto: '', mensaje: '' }); }}
                  style={{
                    marginTop: '1.5rem', background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: '#E8EAF6', padding: '0.7rem 1.5rem',
                    borderRadius: 10, cursor: 'pointer', fontSize: '0.9rem',
                  }}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                      Nombre *
                    </label>
                    <input
                      required value={form.nombre} onChange={set('nombre')}
                      placeholder="Tu nombre"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                      Email *
                    </label>
                    <input
                      required type="email" value={form.email} onChange={set('email')}
                      placeholder="tu@email.com"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Asunto *
                  </label>
                  <select
                    required value={form.asunto} onChange={set('asunto')}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                  >
                    <option value="" style={{ background: '#0A1929' }}>Selecciona un asunto...</option>
                    <option value="consulta_carta" style={{ background: '#0A1929' }}>Consulta sobre una carta específica</option>
                    <option value="precio" style={{ background: '#0A1929' }}>Consulta de precios / cotización</option>
                    <option value="torneo" style={{ background: '#0A1929' }}>Información sobre torneos</option>
                    <option value="mayor" style={{ background: '#0A1929' }}>Compra al por mayor</option>
                    <option value="coleccion" style={{ background: '#0A1929' }}>Venta / valoración de colección</option>
                    <option value="otro" style={{ background: '#0A1929' }}>Otro</option>
                  </select>
                </div>

                <div>
                  <label style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Mensaje *
                  </label>
                  <textarea
                    required value={form.mensaje} onChange={set('mensaje')}
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    rows={6}
                    style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37, #B8952E)',
                    border: 'none', color: '#050A14',
                    padding: '0.9rem 2rem', borderRadius: 12,
                    fontWeight: 800, fontSize: '1rem', cursor: 'pointer',
                    alignSelf: 'flex-start',
                  }}
                >
                  Enviar Mensaje →
                </button>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>
                  * Este formulario es demostrativo (fase beta). Usa WhatsApp para contacto real inmediato.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Mapa placeholder */}
      <section style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(212,175,55,0.1)',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Cómo Llegar</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>
          Av. América Sur 2457, Trujillo, La Libertad, Perú
        </p>
        <div style={{
          maxWidth: 800, margin: '0 auto',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(212,175,55,0.15)',
          borderRadius: 14, padding: '3rem',
          color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
          <p>Nos encontramos en la Av. América Sur 2457, a 2 cuadras del óvalo La Marina.</p>
          <p style={{ marginTop: '0.5rem' }}>
            Referencia: frente al Centro Comercial Real Plaza Trujillo, en el lado sur de la avenida.
          </p>
          <a
            href="https://www.google.com/maps/search/Av.+América+Sur+2457+Trujillo+Perú"
            target="_blank" rel="noopener noreferrer"
            style={{
              display: 'inline-flex', marginTop: '1.5rem', gap: 8, alignItems: 'center',
              background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.3)',
              color: '#D4AF37', padding: '0.7rem 1.5rem', borderRadius: 10,
              fontWeight: 600, fontSize: '0.88rem', textDecoration: 'none',
            }}
          >
            📍 Abrir en Google Maps
          </a>
        </div>
      </section>
    </div>
  );
}
