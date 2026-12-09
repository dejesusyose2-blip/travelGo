import { useState } from 'react';

export function Contacto() {
  const [mostrarMensaje, setMostrarMensaje] = useState(false);

  const enviarFormulario = (event) => {
    event.preventDefault();
    event.currentTarget.reset();
    setMostrarMensaje(true);
  };

  return (
    <main className="public-page">
      <section id="contacto" className="content-section">
        <h1>Contacto</h1>
        <p>Contáctanos para recibir una cotización personalizada.</p>
        <form className="contact-form" onSubmit={enviarFormulario}>
          <label>Nombre<input type="text" name="nombre" required /></label>
          <label>Correo electrónico<input type="email" name="correo" required /></label>
          <label>Mensaje<textarea name="mensaje" rows="5" required /></label>
          <button className="primary-button button" type="submit">Enviar consulta</button>
        </form>
        {mostrarMensaje && (
          <div className="mensaje-contacto" role="status" aria-live="polite">
            <button
              className="mensaje-contacto-cerrar"
              type="button"
              aria-label="Cerrar mensaje"
              onClick={() => setMostrarMensaje(false)}
            >
              ×
            </button>
            <div className="mensaje-contacto-icono" aria-hidden="true">✓</div>
            <h2>¡Gracias por escribirnos!</h2>
            <p>Tu respuesta se envió correctamente. Pronto nos pondremos en contacto contigo.</p>
          </div>
        )}
      </section>
    </main>
  );
}