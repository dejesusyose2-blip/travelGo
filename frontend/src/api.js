
const API_URL = "https://travelgo-backend-wsel.onrender.com";

export async function obtenerDestinos() {
    const respuesta = await fetch(`${API_URL}/api/destinos`);

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener los destinos");
    }

    return await respuesta.json();
}

export async function obtenerReservaciones() {
    const respuesta = await fetch(`${API_URL}/api/reservaciones`);

    if (!respuesta.ok) {
        throw new Error("No se pudieron obtener las reservaciones");
    }

    return await respuesta.json();
}
