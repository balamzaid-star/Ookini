import React, { useState, useEffect } from 'react';
import { ChevronDown, Clock, Droplet, Users, MapPin, Menu, X } from 'lucide-react';

export default function OokiniCafe() {
  const [currentSection, setCurrentSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reservations, setReservations] = useState(() => {
    const saved = localStorage.getItem('ookini_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedMethod, setSelectedMethod] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', quantity: 1 });

  useEffect(() => {
    localStorage.setItem('ookini_reservations', JSON.stringify(reservations));
  }, [reservations]);

  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const maxReservationCups = 50;
  const maxPerPerson = 2;
  const cataDayIndex = 4; // Viernes

  const products = [
    { id: 'v60', name: 'V60', price: 5, icon: '☕', description: 'Preparación manual lenta' },
    { id: 'kyoto', name: 'Kyoto Drip', price: 7, icon: '💧', description: 'Goteo lento tradicional' },
    { id: 'siphon', name: 'Siphon', price: 8, icon: '⚗️', description: 'Método de vacío' },
    { id: 'prensa', name: 'Prensa Francesa', price: 3, icon: '🫖', description: 'Walk-in, sin reserva' },
  ];

  const cata = { name: 'Cata Semanal', price: 25, day: 'Viernes', cupos: 8, icon: '🍵' };

  const getReservationsCount = (method, day) => {
    if (method === 'cata') {
      return reservations.filter(r => r.method === 'cata').length;
    }
    return reservations.filter(r => r.method === method && r.day === day).reduce((sum, r) => sum + r.quantity, 0);
  };

  const getPersonReservations = (method, day) => {
    if (method === 'cata') {
      return reservations.filter(r => r.method === 'cata' && r.name === formData.name).length;
    }
    return reservations
      .filter(r => r.method === method && r.day === day && r.name === formData.name)
      .reduce((sum, r) => sum + r.quantity, 0);
  };

  const canReserve = (method, day) => {
    if (!formData.name || !formData.phone) return false;

    if (method === 'cata') {
      const cataCups = getReservationsCount('cata', null);
      const personCata = getPersonReservations('cata', null);
      return cataCups < cata.cupos && personCata === 0;
    }

    const totalCups = getReservationsCount(method, day);
    const personCups = getPersonReservations(method, day);

    return (
      totalCups + parseInt(formData.quantity) <= maxReservationCups &&
      personCups + parseInt(formData.quantity) <= maxPerPerson
    );
  };

  const handleReserve = (method, day) => {
    if (!canReserve(method, day)) return;

    const newReservation = {
      id: Date.now(),
      method,
      day: method === 'cata' ? 'Viernes' : day,
      name: formData.name,
      phone: formData.phone,
      quantity: parseInt(formData.quantity),
      timestamp: new Date().toLocaleString(),
    };

    setReservations([...reservations, newReservation]);
    setFormData({ name: '', phone: '', quantity: 1 });
    setSelectedMethod(null);
    setSelectedDay(null);
    alert(`¡Reserva confirmada! ${formData.name}, te esperamos.`);
  };

  const deleteReservation = (id) => {
    setReservations(reservations.filter(r => r.id !== id));
  };

  const isCataFull = getReservationsCount('cata', null) >= cata.cupos;
  const isMaxReached = (method, day) =>
    method === 'cata' ? isCataFull : getReservationsCount(method, day) >= maxReservationCups;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #FBF7F2 0%, #F5EBE0 100%)' }}>
      {/* Header */}
      <header style={{ background: '#FFFFFF', borderBottom: '1px solid rgba(139, 90, 43, 0.1)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.75rem', fontWeight: '600', color: '#5A3A1A', fontFamily: 'Georgia, serif' }}>
            ☕ Ookini
          </div>
          <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {['home', 'menu', 'reservas', 'ubicacion'].map(section => (
              <button
                key={section}
                onClick={() => { setCurrentSection(section); setMobileMenuOpen(false); }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.95rem',
                  color: currentSection === section ? '#8B5A2B' : '#666',
                  fontWeight: currentSection === section ? '600' : '400',
                  textTransform: 'capitalize',
                  transition: 'color 0.3s',
                }}
              >
                {section === 'home' ? 'Inicio' : section === 'menu' ? 'Menú' : section === 'reservas' ? 'Reservas' : 'Ubicación'}
              </button>
            ))}
          </nav>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Home Section */}
        {currentSection === 'home' && (
          <section style={{ paddingTop: '4rem', paddingBottom: '4rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3.5rem', fontFamily: 'Georgia, serif', color: '#5A3A1A', marginBottom: '1rem', fontWeight: '700' }}>
              Ookini
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#8B5A2B', marginBottom: '0.5rem', fontStyle: 'italic' }}>
              (Gracias - Kansai, Japón)
            </p>
            <p style={{ fontSize: '1.125rem', color: '#666', maxWidth: '600px', margin: '2rem auto', lineHeight: '1.8' }}>
              Especialidad en café de tercera ola. Preparaciones artesanales con métodos tradicionales y modernos.
              Cada taza es una experiencia.
            </p>

            {/* Quick Info Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '3rem' }}>
              <div style={{
                background: '#FFFFFF',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}>
                <Clock size={32} style={{ color: '#8B5A2B', marginBottom: '1rem', margin: '0 auto 1rem' }} />
                <h3 style={{ color: '#5A3A1A', marginBottom: '0.5rem', fontSize: '1rem' }}>Horario</h3>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>Todos los días<br />8:00 AM - 8:00 PM</p>
              </div>
              <div style={{
                background: '#FFFFFF',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}>
                <Droplet size={32} style={{ color: '#8B5A2B', marginBottom: '1rem', margin: '0 auto 1rem' }} />
                <h3 style={{ color: '#5A3A1A', marginBottom: '0.5rem', fontSize: '1rem' }}>Especialidad</h3>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>Métodos artesanales<br />Tercera ola</p>
              </div>
              <div style={{
                background: '#FFFFFF',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}>
                <Users size={32} style={{ color: '#8B5A2B', marginBottom: '1rem', margin: '0 auto 1rem' }} />
                <h3 style={{ color: '#5A3A1A', marginBottom: '0.5rem', fontSize: '1rem' }}>Comunidad</h3>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>Catas y talleres<br />Semanales</p>
              </div>
            </div>
          </section>
        )}

        {/* Menu Section */}
        {currentSection === 'menu' && (
          <section style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', color: '#5A3A1A', marginBottom: '3rem', textAlign: 'center' }}>
              Nuestro Menú
            </h2>

            {/* Preparaciones Especiales */}
            <div style={{ marginBottom: '4rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#8B5A2B', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '2px solid #D4A574' }}>
                Preparaciones Especiales
              </h3>
              <p style={{ color: '#666', marginBottom: '2rem', fontSize: '0.95rem' }}>
                Métodos artesanales que requieren reserva. Máximo 50 tazas por día. Máximo 2 tazas por persona.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {products.slice(0, 3).map(product => (
                  <div key={product.id} style={{
                    background: '#FFFFFF',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(139, 90, 43, 0.15)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                  }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{product.icon}</div>
                    <h4 style={{ fontSize: '1.25rem', color: '#5A3A1A', marginBottom: '0.5rem' }}>{product.name}</h4>
                    <p style={{ fontSize: '0.9rem', color: '#8B5A2B', marginBottom: '1rem' }}>{product.description}</p>
                    <p style={{ fontSize: '1.75rem', fontWeight: '600', color: '#8B5A2B' }}>${product.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Walk-in */}
            <div style={{ marginBottom: '4rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: '#8B5A2B', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '2px solid #D4A574' }}>
                Walk-in
              </h3>
              <p style={{ color: '#666', marginBottom: '2rem', fontSize: '0.95rem' }}>
                Sin necesidad de reserva. Disponible hasta que cerramos.
              </p>
              <div style={{
                background: '#FFFFFF',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
                maxWidth: '250px',
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{products[3].icon}</div>
                <h4 style={{ fontSize: '1.25rem', color: '#5A3A1A', marginBottom: '0.5rem' }}>{products[3].name}</h4>
                <p style={{ fontSize: '0.9rem', color: '#8B5A2B', marginBottom: '1rem' }}>{products[3].description}</p>
                <p style={{ fontSize: '1.75rem', fontWeight: '600', color: '#8B5A2B' }}>${products[3].price}</p>
              </div>
            </div>

            {/* Cata Semanal */}
            <div>
              <h3 style={{ fontSize: '1.5rem', color: '#8B5A2B', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '2px solid #D4A574' }}>
                Cata Semanal
              </h3>
              <div style={{
                background: '#FFF8F3',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(212, 165, 116, 0.3)',
              }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '1.5rem' }}>
                  <div style={{ fontSize: '3rem' }}>{cata.icon}</div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1.25rem', color: '#5A3A1A', marginBottom: '0.5rem' }}>{cata.name}</h4>
                    <p style={{ color: '#666', marginBottom: '1rem', fontSize: '0.95rem' }}>
                      Experiencia de degustación con nuestros mejores cafés. Incluye múltiples preparaciones y explicación de perfiles de sabor.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.25rem' }}>Día</p>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#5A3A1A' }}>{cata.day}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.25rem' }}>Cupos</p>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#5A3A1A' }}>{cata.cupos} personas</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.25rem' }}>Precio</p>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#5A3A1A' }}>${cata.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Reservations Section */}
        {currentSection === 'reservas' && (
          <section style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', color: '#5A3A1A', marginBottom: '3rem', textAlign: 'center' }}>
              Sistema de Reservas
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
              {/* Reservation Form */}
              <div style={{
                background: '#FFFFFF',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}>
                <h3 style={{ fontSize: '1.25rem', color: '#5A3A1A', marginBottom: '1.5rem' }}>Hacer una Reserva</h3>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Tu Nombre
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ej: María"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid rgba(139, 90, 43, 0.2)',
                      borderRadius: '6px',
                      fontSize: '0.95rem',
                      fontFamily: 'inherit',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ej: +52 123 456 7890"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid rgba(139, 90, 43, 0.2)',
                      borderRadius: '6px',
                      fontSize: '0.95rem',
                      fontFamily: 'inherit',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ fontSize: '1rem', color: '#5A3A1A', marginBottom: '1rem', fontWeight: '600' }}>Selecciona un método:</h4>

                  {/* Special Preparations */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>CON RESERVA</p>
                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                      {products.slice(0, 3).map(product => (
                        <button
                          key={product.id}
                          onClick={() => {
                            setSelectedMethod(product.id);
                            setSelectedDay(0);
                          }}
                          style={{
                            padding: '0.75rem',
                            background: selectedMethod === product.id ? '#8B5A2B' : '#FFF8F3',
                            color: selectedMethod === product.id ? '#FFF' : '#5A3A1A',
                            border: `2px solid ${selectedMethod === product.id ? '#8B5A2B' : 'rgba(139, 90, 43, 0.2)'}`,
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.95rem',
                            fontWeight: '500',
                            transition: 'all 0.2s',
                          }}
                        >
                          {product.icon} {product.name} (${product.price})
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cata */}
                  <div>
                    <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>CATA SEMANAL</p>
                    <button
                      onClick={() => {
                        setSelectedMethod('cata');
                        setSelectedDay(null);
                      }}
                      disabled={isCataFull}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        background: selectedMethod === 'cata' ? '#8B5A2B' : isCataFull ? '#E8E8E8' : '#FFF8F3',
                        color: selectedMethod === 'cata' ? '#FFF' : isCataFull ? '#999' : '#5A3A1A',
                        border: `2px solid ${selectedMethod === 'cata' ? '#8B5A2B' : isCataFull ? '#DDD' : 'rgba(139, 90, 43, 0.2)'}`,
                        borderRadius: '6px',
                        cursor: isCataFull ? 'not-allowed' : 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        transition: 'all 0.2s',
                      }}
                    >
                      {cata.icon} Cata Semanal - Viernes (${cata.price})
                      {isCataFull && ' - LLENO'}
                    </button>
                  </div>
                </div>

                {/* Day Selection */}
                {selectedMethod && selectedMethod !== 'cata' && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Selecciona el día:
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                      {days.map((day, idx) => (
                        <button
                          key={day}
                          onClick={() => setSelectedDay(idx)}
                          disabled={isMaxReached(selectedMethod, day)}
                          style={{
                            padding: '0.5rem',
                            background: selectedDay === idx ? '#8B5A2B' : isMaxReached(selectedMethod, day) ? '#F0F0F0' : '#FFF8F3',
                            color: selectedDay === idx ? '#FFF' : isMaxReached(selectedMethod, day) ? '#999' : '#5A3A1A',
                            border: `1px solid ${selectedDay === idx ? '#8B5A2B' : 'rgba(139, 90, 43, 0.2)'}`,
                            borderRadius: '4px',
                            cursor: isMaxReached(selectedMethod, day) ? 'not-allowed' : 'pointer',
                            fontSize: '0.85rem',
                            fontWeight: '500',
                          }}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity */}
                {selectedMethod && (selectedDay !== null || selectedMethod === 'cata') && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>
                      Cantidad de tazas:
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid rgba(139, 90, 43, 0.2)',
                        borderRadius: '6px',
                        fontSize: '0.95rem',
                        fontFamily: 'inherit',
                        cursor: 'pointer',
                        boxSizing: 'border-box',
                      }}
                    >
                      {[1, 2].map(n => (
                        <option key={n} value={n}>{n} taza{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                    <p style={{ fontSize: '0.75rem', color: '#999', marginTop: '0.25rem' }}>
                      Máximo 2 tazas por persona
                    </p>
                  </div>
                )}

                {/* Reserve Button */}
                {selectedMethod && (selectedDay !== null || selectedMethod === 'cata') && formData.name && formData.phone && (
                  <button
                    onClick={() => handleReserve(selectedMethod, selectedDay)}
                    disabled={!canReserve(selectedMethod, selectedDay)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: canReserve(selectedMethod, selectedDay) ? '#8B5A2B' : '#CCC',
                      color: '#FFF',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '1rem',
                      fontWeight: '600',
                      cursor: canReserve(selectedMethod, selectedDay) ? 'pointer' : 'not-allowed',
                      transition: 'all 0.2s',
                    }}
                  >
                    Confirmar Reserva
                  </button>
                )}
              </div>

              {/* Reservations List */}
              <div style={{
                background: '#FFFFFF',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}>
                <h3 style={{ fontSize: '1.25rem', color: '#5A3A1A', marginBottom: '1.5rem' }}>
                  Mis Reservas ({reservations.length})
                </h3>
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {reservations.length === 0 ? (
                    <p style={{ color: '#999', textAlign: 'center', padding: '2rem' }}>Sin reservas aún</p>
                  ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      {reservations.map(reservation => (
                        <div
                          key={reservation.id}
                          style={{
                            padding: '1rem',
                            background: '#FFF8F3',
                            borderRadius: '6px',
                            border: '1px solid rgba(139, 90, 43, 0.1)',
                            position: 'relative',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                            <div>
                              <p style={{ fontSize: '0.9rem', fontWeight: '600', color: '#5A3A1A', marginBottom: '0.25rem' }}>
                                {products.find(p => p.id === reservation.method)?.name || 'Cata Semanal'}
                              </p>
                              <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.25rem' }}>
                                {reservation.name}
                              </p>
                              <p style={{ fontSize: '0.8rem', color: '#999' }}>
                                {reservation.day} • {reservation.quantity} taza{reservation.quantity > 1 ? 's' : ''} • {reservation.phone}
                              </p>
                            </div>
                            <button
                              onClick={() => deleteReservation(reservation.id)}
                              style={{
                                background: '#FFE8E8',
                                border: 'none',
                                borderRadius: '4px',
                                padding: '0.5rem 1rem',
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                color: '#D32F2F',
                                fontWeight: '600',
                              }}
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Location Section */}
        {currentSection === 'ubicacion' && (
          <section style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'Georgia, serif', color: '#5A3A1A', marginBottom: '3rem', textAlign: 'center' }}>
              Ubicación
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
              <div style={{
                background: '#FFFFFF',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid rgba(139, 90, 43, 0.15)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
              }}>
                <h3 style={{ fontSize: '1.25rem', color: '#5A3A1A', marginBottom: '1.5rem' }}>Encuéntranos</h3>

                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>CIUDAD</p>
                  <p style={{ fontSize: '1rem', color: '#5A3A1A', marginBottom: '1.5rem' }}>Zapopan, Jalisco, México</p>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <p style={{ fontSize: '0.85rem', color: '#8B5A2B', marginBottom: '0.5rem', fontWeight: '600' }}>HORARIO</p>
                  <div style={{ fontSize: '0.95rem', color: '#5A3A1A', lineHeight: '1.6' }}>
                    <p>Todos los días</p>
                    <p style={{ fontWeight: '600' }}>8:00 AM - 8:00 PM</p>
                  </div>
                </div>

                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: '1.6', marginTop: '2rem', padding: '1rem', background: '#FFF8F3', borderRadius: '6px', borderLeft: '3px solid #8B5A2B' }}>
                  💡 Añade tu dirección específica en el mapa cuando tengas definida la ubicación exacta de tu local.
                </p>
              </div>

              <div style={{
                background: '#EEE',
                borderRadius: '12px',
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(139, 90, 43, 0.15)',
              }}>
                <div style={{ textAlign: 'center', color: '#666' }}>
                  <MapPin size={48} style={{ margin: '0 auto 1rem', color: '#8B5A2B' }} />
                  <p>Mapa interactivo con ubicación</p>
                  <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Se agregará cuando definas la dirección exacta</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer style={{ background: '#FFFFFF', borderTop: '1px solid rgba(139, 90, 43, 0.1)', marginTop: '4rem', padding: '2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
          <p style={{ marginBottom: '0.5rem' }}>☕ Ookini - Café de Especialidad</p>
          <p>Zapopan, Jalisco • Todos los días 8:00 AM - 8:00 PM</p>
          <p style={{ fontSize: '0.8rem', color: '#999', marginTop: '1rem' }}>Hecho con ❤️ para los amantes del buen café</p>
        </div>
      </footer>
    </div>
  );
}