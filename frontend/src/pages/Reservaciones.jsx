
import { useEffect, useState } from 'react';

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD
    ? 'https://travelgo-backend-wsel.onrender.com'
    : 'http://localhost:3001');
const API_URL = `${API_BASE_URL}/api/reservaciones`;
const DESTINOS_URL = `${API_BASE_URL}/api/destinos`;

const emptyForm = {
  nombre_cliente: '',
  fecha_viaje: '',
  cantidad_personas: '',
  id_destino: ''
};

export function Reservaciones() {
  const [reservaciones, setReservaciones] = useState([]);
  const [destinos, setDestinos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [buscarId, setBuscarId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // DESTINO SELECCIONADO
  const destinoSeleccionado = destinos.find(
    (item) => String(item.id_destino) === String(form.id_destino)
  );

  // PRECIO POR PERSONA Y TOTAL AUTOMÁTICO
  const precioPersona = destinoSeleccionado
    ? parseFloat(destinoSeleccionado.precio) || 0
    : 0;

  const cantidadPersonas = Number(form.cantidad_personas) || 0;

  const total = precioPersona * cantidadPersonas;

  // FORMATO DE DINERO
  const formatoDinero = (cantidad) =>
    Number(cantidad || 0).toLocaleString('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2
    });

  // CARGAR RESERVACIONES Y DESTINOS
  const cargar = async () => {
    setError('');

    try {
      const [resReservaciones, resDestinos] = await Promise.all([
        fetch(API_URL),
        fetch(DESTINOS_URL)
      ]);

      if (!resReservaciones.ok || !resDestinos.ok) {
        throw new Error('No se pudo cargar la información.');
      }

      const datosReservaciones = await resReservaciones.json();
      const datosDestinos = await resDestinos.json();

      setReservaciones(datosReservaciones);
      setDestinos(datosDestinos);

    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  // BUSCAR POR ID EXACTO
  const reservacionesFiltradas = reservaciones.filter((item) => {
    if (buscarId.trim() === '') {
      return true;
    }

    return String(item.id_reservacion) === buscarId.trim();
  });

  // BUSCAR RESERVACIÓN
  const buscarReservacion = () => {
    setMessage('');
    setError('');

    if (!buscarId.trim()) {
      setError('Escribe el ID de la reservación que deseas buscar.');
      return;
    }

    const encontrada = reservaciones.find(
      (item) => String(item.id_reservacion) === buscarId.trim()
    );

    if (!encontrada) {
      setError('No se encontró una reservación con ese ID.');
    } else {
      setMessage('Reservación encontrada correctamente.');
    }
  };

  // CAPTURAR DATOS
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  // REGISTRAR O ACTUALIZAR
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (
      !form.nombre_cliente.trim() ||
      !destinoSeleccionado ||
      !form.fecha_viaje ||
      cantidadPersonas < 1
    ) {
      setError('Completa todos los campos correctamente.');
      return;
    }

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre_cliente: form.nombre_cliente.trim(),
            fecha_viaje: form.fecha_viaje,
            cantidad_personas: cantidadPersonas,
            id_destino: Number(form.id_destino)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || 'No se pudo guardar.');
      }

      setMessage(
        editingId
          ? 'Reservación actualizada correctamente.'
          : 'Reservación registrada correctamente.'
      );

      setForm(emptyForm);
      setEditingId(null);
      setBuscarId('');

      await cargar();

    } catch (err) {
      setError(err.message);
    }
  };

  // EDITAR RESERVACIÓN
  const editar = (item) => {
    setEditingId(item.id_reservacion);

    setForm({
      nombre_cliente: item.nombre_cliente,
      fecha_viaje: String(item.fecha_viaje).slice(0, 10),
      cantidad_personas: String(item.cantidad_personas),
      id_destino: String(item.id_destino)
    });

    setMessage('');
    setError('');
  };

  // CANCELAR EDICIÓN
  const cancelar = () => {
    setEditingId(null);
    setForm(emptyForm);
    setMessage('');
    setError('');
  };

  // ELIMINAR RESERVACIÓN
  const eliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta reservación?')) {
      return;
    }

    setError('');
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || 'No se pudo eliminar.');
      }

      setMessage('Reservación eliminada correctamente.');

      if (editingId === id) {
        cancelar();
      }

      await cargar();

    } catch (err) {
      setError(err.message);
    }
  };

  // OBTENER PRECIO DE CADA DESTINO
  const obtenerPrecio = (item) => {
    const destino = destinos.find(
      (d) => String(d.id_destino) === String(item.id_destino)
    );

    return Number(destino?.precio || 0);
  };

  return (
    <main className="admin-page">

      <h1>Administración de reservaciones</h1>

      {message && (
        <div className="status-message">{message}</div>
      )}

      {error && (
        <div className="status-message error-message">{error}</div>
      )}

      <div className="admin-grid">

        {/* FORMULARIO */}
        <form className="admin-form" onSubmit={handleSubmit}>

          <h2>
            {editingId ? 'Editar reservación' : 'Registrar reservación'}
          </h2>

          <label>
            Nombre del cliente
            <input
              type="text"
              name="nombre_cliente"
              value={form.nombre_cliente}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Fecha de viaje
            <input
              type="date"
              name="fecha_viaje"
              value={form.fecha_viaje}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Cantidad de personas
            <input
              type="number"
              name="cantidad_personas"
              min="1"
              value={form.cantidad_personas}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Destino
            <select
              name="id_destino"
              value={form.id_destino}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona un destino</option>

              {destinos.map((item) => (
                <option
                  key={item.id_destino}
                  value={item.id_destino}
                >
                  {item.nombre} - {formatoDinero(item.precio)} por persona
                </option>
              ))}
            </select>
          </label>

          {/* PRECIO POR PERSONA */}
          <label>
            Precio por persona
            <input
              type="text"
              value={
                destinoSeleccionado
                  ? formatoDinero(precioPersona)
                  : 'Selecciona un destino'
              }
              readOnly
            />
          </label>

          {/* TOTAL AUTOMÁTICO */}
          <div className="total-reservacion">
            <h3>
              Total de la reservación: {formatoDinero(total)}
            </h3>

            <p>
              {cantidadPersonas} persona(s) × {formatoDinero(precioPersona)}
            </p>
          </div>

          <div className="form-actions">

            <button className="primary-button button" type="submit">
              {editingId ? 'Actualizar reservación' : 'Guardar reservación'}
            </button>

            {editingId && (
              <button
                className="secondary-button"
                type="button"
                onClick={cancelar}
              >
                Cancelar
              </button>
            )}

          </div>
        </form>

        {/* TABLA DE RESERVACIONES */}
        <div className="admin-table-wrap">

          <h2>Reservaciones registradas</h2>

          {/* BUSCADOR POR ID */}
          <div className="buscador">

            <input
              type="number"
              min="1"
              placeholder="Buscar reservación por ID..."
              value={buscarId}
              onChange={(e) => {
                setBuscarId(e.target.value);
                setError('');
                setMessage('');
              }}
            />

            <button
              type="button"
              onClick={buscarReservacion}
            >
              Buscar
            </button>

            <button
              type="button"
              onClick={() => {
                setBuscarId('');
                setError('');
                setMessage('');
              }}
            >
              Limpiar
            </button>

          </div>

          {reservacionesFiltradas.length > 0 ? (

            <table className="admin-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Fecha</th>
                  <th>Personas</th>
                  <th>Destino</th>
                  <th>Precio por persona</th>
                  <th>Total</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>

                {reservacionesFiltradas.map((item) => (

                  <tr key={item.id_reservacion}>

                    <td>{item.id_reservacion}</td>
                    <td>{item.nombre_cliente}</td>
                    <td>{String(item.fecha_viaje).slice(0, 10)}</td>
                    <td>{item.cantidad_personas}</td>
                    <td>{item.destino}</td>

                    <td>{formatoDinero(obtenerPrecio(item))}</td>

                    <td>{formatoDinero(item.total)}</td>

                    <td>
                      <div className="row-actions">

                        <button
                          type="button"
                          className="edit-button"
                          onClick={() => editar(item)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => eliminar(item.id_reservacion)}
                        >
                          Eliminar
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          ) : (

            <div className="empty-state">
              {buscarId
                ? 'No se encontró una reservación con ese ID.'
                : 'No hay reservaciones registradas.'}
            </div>

          )}

        </div>
      </div>
    </main>
  );
}
