
export function RedesSociales() {
  return (
    <main className="public-page">
      <section id="redessociales" className="content-section">

        <h1>¡Síguenos en nuestras redes sociales!</h1>

        <p>
          Conéctate con TravelGo y descubre nuevos destinos,
          recomendaciones de viaje y experiencias increíbles.
        </p>

        <div className="social-links">

          {/* FACEBOOK */}
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon facebook"
            aria-label="Facebook"
          >
            <i className="fa-brands fa-facebook-f"></i>
            <span>Facebook</span>
          </a>

          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon instagram"
            aria-label="Instagram"
          >
            <i className="fa-brands fa-instagram"></i>
            <span>Instagram</span>
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/521XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon whatsapp"
            aria-label="WhatsApp"
          >
            <i className="fa-brands fa-whatsapp"></i>
            <span>WhatsApp</span>
          </a>

        </div>

      </section>
    </main>
  );
}
