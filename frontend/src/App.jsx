
import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/footer';
import { Inicio } from './pages/inicio';
import { SobreNosotros } from './pages/sobrenosotros';
import { MisionVision } from './pages/mision';
import { Servicios } from './pages/servicios';
import { Clientes } from './pages/clientes';
import { Galeria } from './pages/galeria';
import { Testimonios } from './pages/testimonios';
import { Contacto } from './pages/contacto';
import { RedesSociales } from './pages/redessociales';
import { AvisoPrivacidad } from './pages/avisodeprivacidad';
import { Destinos } from './pages/Destinos';
import { Reservaciones } from './pages/Reservaciones';
import logo from './assets/logo.png';
import './App.css';

function App() {
  const [route, setRoute] = useState(
    window.location.hash || '#inicio'
  );

  useEffect(() => {
    const updateRoute = () =>
      setRoute(window.location.hash || '#inicio');

    window.addEventListener('hashchange', updateRoute);

    return () =>
      window.removeEventListener('hashchange', updateRoute);
  }, []);

  const isAdmin =
    route === '#destinos' || route === '#reservaciones';

  const publicRoutes = {
    '#inicio': <Inicio />,
    '#sobrenosotros': <SobreNosotros />,
    '#mision': <MisionVision />,
    '#servicios': <Servicios />,
    '#clientes': <Clientes />,
    '#galeria': <Galeria />,
    '#testimonios': <Testimonios />,
    '#contacto': <Contacto />,
    '#redessociales': <RedesSociales />,
    '#avisodeprivacidad': <AvisoPrivacidad />,
  };

  return (
    <div className="app-shell">

      <div className="travelgo-topbar">
        <div className="travelgo-brand">
          <img
            src={logo}
            alt="Logo de TravelGo"
            className="travelgo-logo"
          />
          <h1>TravelGo</h1>
          <p>Descubre · Viaja · Vive</p>
        </div>

        <Header />
      </div>

      {route === '#destinos' ? (
        <Destinos />
      ) : route === '#reservaciones' ? (
        <Reservaciones />
      ) : (
        publicRoutes[route] || <Inicio />
      )}

      {isAdmin ? (
        <footer className="admin-footer">
          TravelGo - Panel administrativo
        </footer>
      ) : (
        <Footer />
      )}

    </div>
  );
}

export default App;
