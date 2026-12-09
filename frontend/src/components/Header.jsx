import { useState } from 'react';

export function Header() {
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#inicio">TravelGo</a>
      <nav className="main-nav" aria-label="Navegación principal">
        <a href="#inicio">Inicio</a>
        <a href="#sobrenosotros">Sobre Nosotros</a>
        <a href="#mision">Misión y Visión</a>
        <a href="#servicios">Servicios</a>
        <a href="#clientes">Clientes</a>
        <a href="#galeria">Galería</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto">Contacto</a>
        <a href="#redessociales">Redes Sociales</a>
        <a href="#avisodeprivacidad">Privacidad</a>
        <div className={`admin-menu${adminOpen ? ' is-open' : ''}`}>
          <button
            className="admin-menu-button"
            type="button"
            aria-expanded={adminOpen}
            onClick={() => setAdminOpen((current) => !current)}
          >
            Administración
          </button>
          <div className="admin-dropdown" aria-hidden={!adminOpen}>
            <a href="#destinos" onClick={() => setAdminOpen(false)}>Destinos</a>
            <a href="#reservaciones" onClick={() => setAdminOpen(false)}>Reservaciones</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
