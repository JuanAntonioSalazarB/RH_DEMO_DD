"use client";

import React, { useState } from "react";
import Link from "next/link";



export default function Home() {


  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // FAQ Accordion State
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "¿Es seguro el registro de datos en la nube?",
      a: "Totalmente. SISREGA implementa conexiones HTTPS seguras y políticas CORS restrictivas. La base de datos está alojada en servidores con respaldos automáticos diarios y cifrado en reposo y tránsito.",
    },
    {
      q: "¿Cómo se realiza la aprobación y liberación de horas?",
      a: "El colaborador registra sus horas con evidencia. El supervisor inmediato valida el registro y, finalmente, el gerente aprueba y realiza la 'liberación' del periodo, habilitándolo para el módulo de facturación.",
    },
    {
      q: "¿Qué formatos soporta la carga masiva y descargas?",
      a: "Para la carga masiva de colaboradores y catálogos, se utiliza una plantilla estructurada en Excel (.xlsx). Para la facturación y reportes, el sistema genera de forma nativa reportes y archivos de facturación estructurados en formatos PDF y XML.",
    },
    {
      q: "¿Cómo puedo personalizar los logotipos e imagen corporativa?",
      a: "El rol de Administrador cuenta con un módulo de 'Personalización de la Marca' (White-label) donde se pueden subir logotipos (plataforma y empresa), y previsualizar en tiempo real el ajuste de colores corporativos.",
    },
  ];

  // Form submission state
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", message: "" });
      }, 5000);
    }
  };

  // Scheduler Booking States
  const [bookingForm, setBookingForm] = useState({
    companyName: "",
    repName: "",
    email: "",
    colabCount: "",
    selectedPlan: "Premium/Corporativo",
  });
  const [selectedDate, setSelectedDate] = useState("2026-07-06");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("10:00 AM");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookingInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      bookingForm.companyName &&
      bookingForm.repName &&
      bookingForm.email &&
      bookingForm.colabCount
    ) {
      setBookingSuccess(true);
    }
  };

  const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM"];
  const availableDays = [
    { day: "Lun", date: "6", full: "2026-07-06" },
    { day: "Mar", date: "7", full: "2026-07-07" },
    { day: "Mié", date: "8", full: "2026-07-08" },
    { day: "Jue", date: "9", full: "2026-07-09" },
    { day: "Vie", date: "10", full: "2026-07-10" },
  ];

  return (
    <>
      <div className="header-wrapper">
        <header className="header">
          <Link href="/" className="logo-area">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sisrega-logo.png"
              alt="SISREGA - Sistema de Registro de Horas"
              className="h-10 w-auto"
              style={{ maxHeight: "40px", width: "auto" }}
            />
          </Link>
          <nav className="nav-links">
            <a href="#features" onClick={(e) => handleScroll(e, "features")}>
              Módulos
            </a>
            <a href="#plans" onClick={(e) => handleScroll(e, "plans")}>
              Planes
            </a>
            <a href="#booking" onClick={(e) => handleScroll(e, "booking")}>
              Agendar Demo
            </a>
            <a href="#faq" onClick={(e) => handleScroll(e, "faq")}>
              Preguntas
            </a>
            <Link href="/login" className="btn-outline">
              Iniciar Sesión
            </Link>
          </nav>
        </header>
      </div>

      <div className="page-wrapper">

      {/* ---------- HERO ---------- */}
      <section className="hero">
        {/* Decorative Background Clock */}
        <div className="clock-3d-container">
          <div className="clock-orbit-1"></div>
          <div className="clock-orbit-2"></div>
          <span className="orbit-node node-1"></span>
          <span className="orbit-node node-2"></span>
          <span className="orbit-node node-3"></span>
          <span className="orbit-node node-4"></span>
          <img src="/clock-3d.png" alt="3D Clock" className="clock-3d-img" />
        </div>

        <div className="hero-content">
          <div className="badge-modern">
            <span className="badge-dot">●</span> PLATAFORMA CORPORATIVA - FABRIS
          </div>
          <h1 className="hero-title">
            Control de Tiempos <br />
            <span className="normal-text">y </span>
            <span className="highlight-blue">Facturación</span>
            <span className="normal-text"> de </span>
            <span className="highlight-blue">Proyectos</span>
          </h1>
          <div className="title-underline"></div>
          
          <p>
            SISREGA es la plataforma inteligente de Fabricsoft que simplifica el
            registro de jornadas, la aprobación jerárquica de actividades
            y la generación automática de reportes de consultoría.
          </p>

          <div className="hero-features-row">
            <div className="hero-feature-item">
              <span className="feature-icon-circle">
                <i className="fa-solid fa-shield-halved"></i>
              </span>
              <span className="feature-text">Registro preciso</span>
            </div>
            <div className="hero-feature-item">
              <span className="feature-icon-circle">
                <i className="fa-solid fa-sitemap"></i>
              </span>
              <span className="feature-text">Aprobación jerárquica</span>
            </div>
            <div className="hero-feature-item">
              <span className="feature-icon-circle">
                <i className="fa-solid fa-file-invoice"></i>
              </span>
              <span className="feature-text">Reportes automáticos</span>
            </div>
            <div className="hero-feature-item">
              <span className="feature-icon-circle">
                <i className="fa-solid fa-lock"></i>
              </span>
              <span className="feature-text">Seguro y confiable</span>
            </div>
          </div>

          <div className="cta-group">
            <a href="#booking" className="btn-primary" onClick={(e) => handleScroll(e, "booking")}>
              <i className="fa-solid fa-calendar-days" style={{ marginRight: "8px" }}></i>
              Agendar Demo
              <i className="fa-solid fa-chevron-right" style={{ marginLeft: "12px", fontSize: "0.85rem" }}></i>
            </a>
            <a href="#features" className="btn-secondary" onClick={(e) => handleScroll(e, "features")}>
              Ver Módulos
              <i className="fa-solid fa-chevron-right" style={{ marginLeft: "12px", fontSize: "0.85rem" }}></i>
            </a>
          </div>
        </div>

      </section>


      {/* ---------- SERVICES / FEATURES ---------- */}
      <section id="features">
        <h2 className="section-title">
          <i className="fa-solid fa-sliders"></i> Módulos Integrados
        </h2>
        <p className="section-sub">
          Administra las operaciones diarias, tiempos de consultoría y facturación desde
          un único panel de control.
        </p>

        <div className="services-grid">
          <div className="service-card">
            <i className="fa-solid fa-user-clock"></i>
            <h4>Registro y Evidencia</h4>
            <p>
              Carga individual de horas por proyecto, área y puesto. Posibilidad
              de adjuntar entregables como justificación.
            </p>
            <a href="#plans" className="btn-small" onClick={(e) => handleScroll(e, "plans")}>
              Ver planes
            </a>
          </div>

          <div className="service-card">
            <i className="fa-solid fa-clipboard-list"></i>
            <h4>Aprobación y Liberación</h4>
            <p>
              Los supervisores y gerentes revisan el desglose de actividades mensuales,
              validan horas e inician el proceso de liberación.
            </p>
            <a href="#plans" className="btn-small" onClick={(e) => handleScroll(e, "plans")}>
              Ver planes
            </a>
          </div>

          <div className="service-card">
            <i className="fa-solid fa-file-invoice-dollar"></i>
            <h4>Facturación</h4>
            <p>
              Generación de facturas de servicios y consumos de marcas del grupo,
              con exportación estructurada en formatos XML y PDF.
            </p>
            <a href="#plans" className="btn-small" onClick={(e) => handleScroll(e, "plans")}>
              Ver planes
            </a>
          </div>

          <div className="service-card">
            <i className="fa-solid fa-paint-roller"></i>
            <h4>Configuración de Marca</h4>
            <p>
              Permite a los administradores subir nuevos logotipos y ajustar los
              colores principales/neutros de la plataforma.
            </p>
            <a href="#plans" className="btn-small" onClick={(e) => handleScroll(e, "plans")}>
              Ver planes
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ---------- PROCESS ---------- */}
      <section>
        <h2 className="section-title">
          <i className="fa-solid fa-route"></i> Flujo Operativo
        </h2>
        <p className="section-sub">
          Ciclo estructurado del registro de actividades y validación administrativa.
        </p>

        <div className="process-steps">
          <div className="process-step">
            <div className="step-num">1</div>
            <p>Carga y Evidencias</p>
          </div>
          <i className="fa-solid fa-chevron-right arrow-icon"></i>
          <div className="process-step">
            <div className="step-num">2</div>
            <p>Validación y Corte</p>
          </div>
          <i className="fa-solid fa-chevron-right arrow-icon"></i>
          <div className="process-step">
            <div className="step-num">3</div>
            <p>Liberación y Factura</p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ---------- PLANS SECTION ---------- */}
      <section id="plans">
        <h2 className="section-title">
          <i className="fa-solid fa-tags"></i> Planes y Licencias para Empresas
        </h2>
        <p className="section-sub">
          Elige el plan adecuado para registrar la jornada laboral y administrar los tiempos de tu equipo de consultoría.
        </p>

        <div className="pricing-grid">
          <div className="pricing-card">
            <h4>Plan Starter</h4>
            <div className="price">
              $19 USD<span>/mes</span>
            </div>
            <ul style={{ minHeight: "140px" }}>
              <li>
                <i className="fa-solid fa-check"></i> Hasta 15 colaboradores activos
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Registro de actividades y evidencias
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Aprobación básica por supervisor
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Exportación de reportes a Excel
              </li>
            </ul>
            <a
              href="#booking"
              className="btn-small outline"
              onClick={(e) => {
                setBookingForm((prev) => ({ ...prev, selectedPlan: "Plan Starter" }));
                handleScroll(e, "booking");
              }}
            >
              Dar de Alta Empresa
            </a>
          </div>

          <div className="pricing-card popular">
            <div className="popular-badge">MÁS POPULAR</div>
            <h4>Plan Premium</h4>
            <div className="price">
              $49 USD<span>/mes</span>
            </div>
            <ul style={{ minHeight: "140px" }}>
              <li>
                <i className="fa-solid fa-check"></i> Hasta 100 colaboradores activos
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Flujo jerárquico multinivel
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Facturación y Reportes XML/PDF
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Personalización de marca (White-label)
              </li>
            </ul>
            <a
              href="#booking"
              className="btn-small"
              onClick={(e) => {
                setBookingForm((prev) => ({ ...prev, selectedPlan: "Plan Premium" }));
                handleScroll(e, "booking");
              }}
            >
              Dar de Alta Empresa
            </a>
          </div>

          <div className="pricing-card">
            <h4>Plan Enterprise</h4>
            <div className="price">
              A la Medida<span></span>
            </div>
            <ul style={{ minHeight: "140px" }}>
              <li>
                <i className="fa-solid fa-check"></i> Colaboradores ilimitados
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Integración API corporativa y CORS
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Multi-tenant y White-label completo
              </li>
              <li>
                <i className="fa-solid fa-check"></i> Soporte de TI dedicado 24/7
              </li>
            </ul>
            <a
              href="#booking"
              className="btn-small outline"
              onClick={(e) => {
                setBookingForm((prev) => ({ ...prev, selectedPlan: "Plan Enterprise" }));
                handleScroll(e, "booking");
              }}
            >
              Dar de Alta Empresa
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ---------- BOOKING SECTION ---------- */}
      <section id="booking">
        <h2 className="section-title">
          <i className="fa-solid fa-calendar-days"></i> Alta de Empresa y Agenda de Demo
        </h2>
        <p className="section-sub">
          Agenda una sesión virtual rápida de 15 minutos para dar de alta tu empresa en el sistema, configurar tu espacio de trabajo y seleccionar tu esquema de colaboradores.
        </p>

        {bookingSuccess ? (
          <div
            style={{
              background: "linear-gradient(135deg, #e5f4e8, #f0faf2)",
              padding: "4rem 3rem",
              borderRadius: "var(--radius-md)",
              textAlign: "center",
              border: "1px solid #c2e5cb",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.5rem",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            <i className="fa-solid fa-circle-check" style={{ color: "#22c55e", fontSize: "4.5rem" }}></i>
            <h3 style={{ color: "#1e4620", fontWeight: 900, fontSize: "1.8rem", fontFamily: "Outfit, sans-serif" }}>
              ¡Demo y Solicitud de Registro Confirmada!
            </h3>
            <div style={{ maxWidth: "600px", color: "#2e5d31", fontSize: "1.1rem", lineHeight: 1.6 }}>
              <p style={{ marginBottom: "1rem" }}>
                Hemos registrado a <strong>{bookingForm.companyName}</strong> en nuestro catálogo de afiliación bajo el <strong>{bookingForm.selectedPlan}</strong>.
              </p>
              <p style={{ background: "white", padding: "1rem 2rem", borderRadius: "12px", border: "1px solid #c2e5cb", fontWeight: 700, margin: "1rem 0" }}>
                <i className="fa-regular fa-calendar-days"></i> Fecha: {selectedDate} <br />
                <i className="fa-regular fa-clock"></i> Hora: {selectedTimeSlot} (Hora del Centro) <br />
                <i className="fa-solid fa-video"></i> Enlace de Google Meet: <a href="https://meet.google.com/qws-rfgt-uhb" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)", textDecoration: "underline" }}>meet.google.com/qws-rfgt-uhb</a>
              </p>
              <p>
                Un correo de confirmación con los accesos para la carga inicial de tu plantilla Excel de colaboradores ha sido enviado a <strong>{bookingForm.email}</strong>.
              </p>
            </div>
            <button
              onClick={() => {
                setBookingSuccess(false);
                setBookingForm({ companyName: "", repName: "", email: "", colabCount: "", selectedPlan: "Plan Premium" });
              }}
              className="btn-primary"
              style={{ marginTop: "1rem" }}
            >
              Agendar otra Demo
            </button>
          </div>
        ) : (
          <div className="scheduler-container">
            {/* Left Column: Calendar & Time Slots */}
            <div className="calendar-box">
              <div className="calendar-header">
                <span>Selecciona una Fecha (Julio 2026)</span>
                <span style={{ fontSize: "0.85rem", color: "var(--text-light)" }}><i className="fa-solid fa-chevron-left"></i> Julio <i className="fa-solid fa-chevron-right"></i></span>
              </div>
              <div className="calendar-grid">
                {/* Day Names */}
                <div className="calendar-day-name">Do</div>
                <div className="calendar-day-name">Lu</div>
                <div className="calendar-day-name">Ma</div>
                <div className="calendar-day-name">Mi</div>
                <div className="calendar-day-name">Ju</div>
                <div className="calendar-day-name">Vi</div>
                <div className="calendar-day-name">Sa</div>

                {/* Blank days for start of month offset */}
                <div className="calendar-day empty"></div>
                <div className="calendar-day empty"></div>
                <div className="calendar-day empty"></div>

                {availableDays.map((dayObj, index) => {
                  const isSelected = selectedDate === dayObj.full;
                  return (
                    <div
                      key={index}
                      className={`calendar-day ${isSelected ? "selected" : ""}`}
                      onClick={() => setSelectedDate(dayObj.full)}
                    >
                      {dayObj.date}
                    </div>
                  );
                })}
                <div className="calendar-day empty">11</div>
                <div className="calendar-day empty">12</div>
              </div>

              <div style={{ marginTop: "2rem", borderTop: "1px solid rgba(30, 58, 138, 0.05)", paddingTop: "1.5rem" }}>
                <div className="calendar-header" style={{ marginBottom: "0.8rem" }}>
                  <span>Selecciona un Horario</span>
                </div>
                <div className="time-slots-grid">
                  {timeSlots.map((slot, index) => {
                    const isSelected = selectedTimeSlot === slot;
                    return (
                      <button
                        key={index}
                        type="button"
                        className={`time-slot-btn ${isSelected ? "selected" : ""}`}
                        onClick={() => setSelectedTimeSlot(slot)}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Company Data Form */}
            <form className="contact-form" style={{ background: "white", padding: "2rem", height: "100%", borderRadius: "var(--radius-sm)" }} onSubmit={handleBookingSubmit}>
              <h3 style={{ gridColumn: "1 / -1", fontFamily: "Outfit, sans-serif", fontSize: "1.2rem", fontWeight: 800, color: "var(--text-dark)", marginBottom: "0.5rem" }}>
                Datos de la Empresa
              </h3>
              
              <div className="full">
                <input
                  type="text"
                  name="companyName"
                  placeholder="Nombre de la Empresa"
                  required
                  value={bookingForm.companyName}
                  onChange={handleBookingInputChange}
                />
              </div>

              <div className="full">
                <input
                  type="text"
                  name="repName"
                  placeholder="Nombre del Representante"
                  required
                  value={bookingForm.repName}
                  onChange={handleBookingInputChange}
                />
              </div>

              <div className="full">
                <input
                  type="email"
                  name="email"
                  placeholder="Correo Electrónico Corporativo"
                  required
                  value={bookingForm.email}
                  onChange={handleBookingInputChange}
                />
              </div>

              <div>
                <input
                  type="number"
                  name="colabCount"
                  placeholder="Colaboradores (Estimado)"
                  required
                  value={bookingForm.colabCount}
                  onChange={handleBookingInputChange}
                />
              </div>

              <div>
                <select
                  name="selectedPlan"
                  value={bookingForm.selectedPlan}
                  onChange={handleBookingInputChange}
                  style={{
                    padding: "1rem 1.6rem",
                    borderRadius: "var(--radius-sm)",
                    border: "1.5px solid rgba(30, 58, 138, 0.08)",
                    background: "rgba(248, 250, 255, 0.8)",
                    fontSize: "1rem",
                    outline: "none",
                    width: "100%",
                    fontFamily: "Inter, sans-serif",
                    color: "var(--text-dark)",
                    cursor: "pointer",
                  }}
                >
                  <option value="Plan Starter">Plan Starter ($19/mes)</option>
                  <option value="Plan Premium">Plan Premium ($49/mes)</option>
                  <option value="Plan Enterprise">Plan Enterprise (Medida)</option>
                </select>
              </div>

              <div className="full" style={{ marginTop: "1rem" }}>
                <button type="submit" style={{ width: "100%", justifyContent: "center" }}>
                  Confirmar Alta y Demo <i className="fa-solid fa-calendar-check"></i>
                </button>
              </div>
            </form>
          </div>
        )}
      </section>

      <div className="section-divider"></div>

      {/* ---------- COMPARATIVE ---------- */}
      <section>
        <h2 className="section-title">
          <i className="fa-solid fa-scale-unbalanced"></i> Procesos de Cierre
        </h2>
        <p className="section-sub">
          Por qué migramos del control manual de hojas de tiempo a SISREGA.
        </p>

        <table className="compare-table">
          <thead>
            <tr>
              <th>Característica</th>
              <th>Control en Excel</th>
              <th>Ecosistema SISREGA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Integridad de datos</td>
              <td className="cross">✕ Fórmulas vulnerables</td>
              <td className="check">✓ Base de datos relacional robusta</td>
            </tr>
            <tr>
              <td>Evidencias de trabajo</td>
              <td className="cross">✕ Archivos sueltos en correos</td>
              <td className="check">✓ Evidencia vinculada al registro</td>
            </tr>
            <tr>
              <td>Corte de facturación</td>
              <td className="cross">✕ Consolidado manual lento</td>
              <td className="check">✓ Hojas liberadas listas para facturar</td>
            </tr>
            <tr>
              <td>White-labeling</td>
              <td className="cross">✕ Sin identidad grupal</td>
              <td className="check">✓ Personalización de marca en línea</td>
            </tr>
          </tbody>
        </table>
      </section>

      <div className="section-divider"></div>

      {/* ---------- FAQ INTERACTIVE ACCORDION ---------- */}
      <section id="faq">
        <h2 className="section-title">
          <i className="fa-solid fa-circle-info"></i> Preguntas Frecuentes
        </h2>
        <p className="section-sub">
          Respuestas rápidas a las dudas comunes sobre la operación del sistema.
        </p>

        <div className="faq-grid">
          {faqs.map((faq, index) => {
            const isActive = activeFaq === index;
            return (
              <div
                key={index}
                className={`faq-item ${isActive ? "active" : ""}`}
              >
                <button className="faq-trigger" onClick={() => toggleFaq(index)}>
                  <h4>
                    <i className="fa-solid fa-circle-question"></i> {faq.q}
                  </h4>
                  <i className="fa-solid fa-chevron-down faq-arrow"></i>
                </button>
                <div
                  className="faq-content"
                  style={{
                    maxHeight: isActive ? "200px" : "0",
                  }}
                >
                  <p>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ---------- CONTACT & Support ---------- */}
      <section id="contact">
        <h2 className="section-title">
          <i className="fa-solid fa-headset"></i> Soporte Interno TI
        </h2>
        <p className="section-sub">
          ¿Tienes algún problema técnico, error de servidor o políticas CORS? Reporta la incidencia.
        </p>

        <div className="contact-container">
          {submitted ? (
            <div
              style={{
                background: "linear-gradient(135deg, #e5f4e8, #f0faf2)",
                padding: "3rem",
                borderRadius: "var(--radius-md)",
                textAlign: "center",
                border: "1px solid #c2e5cb",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "1.2rem",
              }}
            >
              <i className="fa-solid fa-circle-check" style={{ color: "#22c55e", fontSize: "3.5rem" }}></i>
              <h3 style={{ color: "#1e4620", fontWeight: 800, fontSize: "1.4rem" }}>
                ¡Ticket de Soporte Creado!
              </h3>
              <p style={{ color: "#2e5d31", fontSize: "1rem", lineHeight: 1.5 }}>
                Tu reporte ha sido asignado al equipo técnico. Se te enviará una notificación
                al correo corporativo.
              </p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Tu Nombre Completo"
                  required
                  value={form.name}
                  onChange={handleInputChange}
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Correo Corporativo (@fabricsoft.com...)"
                  required
                  value={form.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="full">
                <textarea
                  name="message"
                  placeholder="Describe detalladamente el comportamiento del sistema (ej: error al timbrar XML, error en plantilla Excel, fallo de CORS...)"
                  required
                  value={form.message}
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <div className="full">
                <button type="submit">
                  Levantar Reporte <i className="fa-solid fa-paper-plane"></i>
                </button>
              </div>
            </form>
          )}

          <div className="map-placeholder">
            <i className="fa-solid fa-location-dot"></i>
            <p className="address">Oficinas Centrales</p>
            <p>Calle de la Tecnología 450, Col. Innovación</p>
            <p>Ciudad de México, CP 06600</p>
            <p style={{ marginTop: "1.2rem", fontSize: "0.9rem", fontWeight: 600 }}>
              Soporte Corporativo: Ext. 2045
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ---------- CTA FINAL ---------- */}
      <section className="cta-final">
        <h2>Acceso al Portal SISREGA</h2>
        <p>
          Registra tus horas a tiempo para facilitar el proceso de liberación mensual
          y facturación del grupo.
        </p>
        <Link href="/login" className="btn-primary">
          Ingresar al Sistema <i className="fa-solid fa-right-to-bracket"></i>
        </Link>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="footer-col">
          <div className="logo-area" style={{ marginBottom: "0.5rem" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sisrega-logo.png"
              alt="SISREGA"
              className="h-10 w-auto"
              style={{ maxHeight: "38px", width: "auto" }}
            />
          </div>
          <p className="desc">
            Plataforma centralizada de Fabricsoft para el control de tiempos,
            validaciones por gerentes y facturación de servicios.
          </p>
        </div>

        <div className="footer-col">
          <h5>Navegación</h5>
          <a href="#features" onClick={(e) => handleScroll(e, "features")}>Módulos</a>
          <a href="#plans" onClick={(e) => handleScroll(e, "plans")}>Planes</a>
          <a href="#booking" onClick={(e) => handleScroll(e, "booking")}>Agendar Alta</a>
          <a href="#faq" onClick={(e) => handleScroll(e, "faq")}>Preguntas</a>
        </div>

        <div className="footer-col">
          <h5>Accesos Rápidos</h5>
          <Link href="/login">Colaboradores</Link>
          <Link href="/login">Aprobadores</Link>
          <Link href="/login">Administradores</Link>
        </div>

        <div className="footer-col">
          <h5>Soporte de TI</h5>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6 }}>
            Reportes e incidencias sobre la base de datos o el API.
          </p>
          <a href="#contact" className="btn-small outline" style={{ display: "inline-block", marginTop: "10px" }} onClick={(e) => handleScroll(e, "contact")}>
            Crear Ticket
          </a>
        </div>

        <div className="footer-copy">
          <p>© 2026 SISREGA - Fabricsoft S.A. de C.V. Todos los derechos reservados.</p>
          <div className="deco-dots">
            <i className="fa-solid fa-circle"></i>
            <i className="fa-solid fa-circle"></i>
            <i className="fa-solid fa-circle"></i>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
