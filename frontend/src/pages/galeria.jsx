
import { useEffect, useState } from 'react';

const destinos = [
  { src: '/imagenes/imagen3.jpg', alt: 'Playa tropical', titulo: 'Playa tropical' },
  { src: '/imagenes/imagen4.jpg', alt: 'Ciudad turística', titulo: 'Ciudad turística' },
  { src: '/imagenes/imagen5.jpg', alt: 'Paisaje natural', titulo: 'Paisaje natural' },
  { src: '/imagenes/imagen6.jpg', alt: 'Playa de arena blanca', titulo: 'Playa de arena blanca' },
  { src: '/imagenes/imagen7.png', alt: 'Ciudad histórica', titulo: 'Ciudad histórica' },
  { src: '/imagenes/imagen10.png', alt: 'Montañas verdes', titulo: 'Montañas verdes' },
  { src: '/imagenes/imagen9.jpg', alt: 'Playa al atardecer', titulo: 'Playa al atardecer' },
  { src: '/imagenes/imagen8.png', alt: 'Ciudad moderna', titulo: 'Ciudad moderna' },
  { src: '/imagenes/imagen11.png', alt: 'Bosque natural', titulo: 'Bosque natural' },
];

export function Galeria() {
  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

  useEffect(() => {
    const cerrarConEscape = (event) => {
      if (event.key === 'Escape') setImagenSeleccionada(null);
    };

    window.addEventListener('keydown', cerrarConEscape);
    return () => window.removeEventListener('keydown', cerrarConEscape);
  }, []);

  return (
    <main className="public-page">
      <section id="galeria" className="content-section">

        <h1>Galería de destinos turísticos</h1>

        <p>
          Explora algunos de los destinos turísticos más hermosos.
          En TravelGo queremos inspirarte a conocer nuevos lugares
          y vivir experiencias inolvidables.
        </p>

        <table className="tabla-galeria">
          <thead>
            <tr>
              <th>Playas</th>
              <th>Ciudades</th>
              <th>Naturaleza</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              {destinos.slice(0, 3).map((destino) => (
                <td key={destino.src}>
                  <button className="galeria-imagen-boton" type="button" onClick={() => setImagenSeleccionada(destino)} aria-label={`Ver ${destino.titulo} completa`}>
                    <img src={destino.src} alt={destino.alt} />
                  </button>
                  <p>{destino.titulo}</p>
                </td>
              ))}
            </tr>

            <tr>
              {destinos.slice(3, 6).map((destino) => (
                <td key={destino.src}>
                  <button className="galeria-imagen-boton" type="button" onClick={() => setImagenSeleccionada(destino)} aria-label={`Ver ${destino.titulo} completa`}>
                    <img src={destino.src} alt={destino.alt} />
                  </button>
                  <p>{destino.titulo}</p>
                </td>
              ))}
            </tr>

            <tr>
              {destinos.slice(6, 9).map((destino) => (
                <td key={destino.src}>
                  <button className="galeria-imagen-boton" type="button" onClick={() => setImagenSeleccionada(destino)} aria-label={`Ver ${destino.titulo} completa`}>
                    <img src={destino.src} alt={destino.alt} />
                  </button>
                  <p>{destino.titulo}</p>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
        <section className="audio-galeria">
             
            <p>Disfruta de nuestra música ambiental mientras descubres
            nuevos destinos y experiencias de viaje.
            </p>

            <audio controls loop>
            <source
            src="/audio/TravelGo_audio_ambiental.wav"
            type="audio/wav"/>
            Tu navegador no soporta la reproducción de audio.
            </audio>
            </section>

           
            <section className="video-galeria">
              <center>
            <h2>Descubre el mundo con TravelGo</h2>

            <p>
            Conoce nuevos destinos, paisajes y experiencias.
            ¡Inspírate para tu próximo viaje!
            </p>

            <div className="video-contenedor">
            <iframe src="https://www.youtube.com/embed/BDPRbyatvPo?si=FcbRVFSbs0HQPFe_" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </div>
            </center>
            </section>

        {imagenSeleccionada && (
          <div
            className="galeria-modal"
            role="dialog"
            aria-modal="true"
            aria-label={imagenSeleccionada.titulo}
            onClick={() => setImagenSeleccionada(null)}
          >
            <div className="galeria-modal-contenido" onClick={(event) => event.stopPropagation()}>
              <button className="galeria-modal-cerrar" type="button" onClick={() => setImagenSeleccionada(null)} aria-label="Cerrar imagen">
                ×
              </button>
              <img src={imagenSeleccionada.src} alt={imagenSeleccionada.alt} />
              <p>{imagenSeleccionada.titulo}</p>
            </div>

            </div>
        )}

      </section>
    </main>
  );
}
