
const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD
    ? "https://travelgo-backend-wsel.onrender.com"
    : "http://localhost:3001");

// DESTINOS
export async function obtenerDestinos() {
  const respuesta = await fetch(`${API_URL}/api/destinos`);
  if (!respuesta.ok) throw new Error("Error al consultar destinos");
  return respuesta.json();
}

export async function registrarDestino(datos) {
  const respuesta = await fetch(`${API_URL}/api/destinos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos)
  });
  if (!respuesta.ok) throw new Error("Error al registrar destino");
  return respuesta.json();
}

// RESERVACIONES
export async function obtenerReservaciones() {
  const respuesta = await fetch(`${API_URL}/api/reservaciones`);
  if (!respuesta.ok) throw new Error("Error al consultar reservaciones");
  return respuesta.json();
}

export async function registrarReservacion(datos) {
  const respuesta = await fetch(`${API_URL}/api/reservaciones`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos)
  });
  if (!respuesta.ok) throw new Error("Error al registrar reservación");
  return respuesta.json();
}
