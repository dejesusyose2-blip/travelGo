import { useEffect, useState } from 'react';

const API_URL =
  `${import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? 'https://travelgo-backend-wsel.onrender.com'
      : 'http://localhost:3001')}/api/destinos`;

const formularioVacio = {
  nombre: '',
  ubicacion: '',
  precio: ''
};

export function Destinos() {
  const [destinos, setDestinos] = useState([]);
  const [form, setForm] = useState(formularioVacio);
  const [editingId, setEditingId] = useState(null);
  const [buscarId, setBuscarId] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  // CARGAR DESTINOS
  const cargarDestinos = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('No se pudieron cargar los destinos');
      }

      const data = await response.json();
      setDestinos(data);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    cargarDestinos();
  }, []);

  // FILTRAR DESTINOS
  const destinosFiltrados = destinos.filter((item) =>
    String(item.id_destino).includes(buscarId.trim())
  );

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

    setMensaje('');
    setError('');
    setCargando(true);

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            nombre: form.nombre.trim(),
            ubicacion: form.ubicacion.trim(),
            precio: Number(form.precio)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || 'No se pudo guardar el destino');
      }

      setMensaje(data.mensaje || 'Destino guardado correctamente');

      setForm(formularioVacio);
      setEditingId(null);
      setBuscarId('');

      await cargarDestinos();

    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  // EDITAR DESTINO
  const editarDestino = (destino) => {
    setEditingId(destino.id_destino);

    setForm({
      nombre: destino.nombre,
      ubicacion: destino.ubicacion,
      precio: String(destino.precio)
    });

    setMensaje('');
    setError('');
  };

  // CANCELAR EDICIÓN
  const cancelarEdicion = () => {
    setEditingId(null);
    setForm(formularioVacio);
    setMensaje('');
    setError('');
  };

  // ELIMINAR DESTINO
  const eliminarDestino = async (id) => {
    const confirmar = window.confirm(
      '¿Estás seguro de eliminar este destino?'
    );

    if (!confirmar) return;

    setMensaje('');
    setError('');

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || 'No se pudo eliminar el destino');
      }

      setMensaje(data.mensaje || 'Destino eliminado correctamente');

      if (editingId === id) {
        cancelarEdicion();
      }

      await cargarDestinos();

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="admin-page">

      <h1>Administración de destinos</h1>

      {mensaje && (
        <div className="status-message">
          {mensaje}
        </div>
      )}

      {error && (
        <div className="status-message error-message">
          {error}
        </div>
      )}

      <div className="admin-grid">

        <form className="admin-form" onSubmit={handleSubmit}>

          <h2>
            {editingId ? 'Editar destino' : 'Registrar nuevo destino'}
          </h2>

          <label>
            Nombre del destino
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. Cancún"
              required
            />
          </label>

          <label>
            Ubicación
            <input
              type="text"
              name="ubicacion"
              value={form.ubicacion}
              onChange={handleChange}
              placeholder="Ej. Quintana Roo, México"
              required
            />
          </label>

          <label>
            Precio
            <input
              type="number"
              name="precio"
              min="0"
              step="0.01"
              value={form.precio}
              onChange={handleChange}
              placeholder="Ej. 4500"
              required
            />
          </label>

          <div className="form-actions">

            <button
              type="submit"
              className="primary-button button"
              disabled={cargando}
            >
              {cargando
                ? 'Guardando...'
                : editingId
                  ? 'Actualizar destino'
                  : 'Guardar destino'}
            </button>

            {editingId && (
              <button
                type="button"
                className="secondary-button"
                onClick={cancelarEdicion}
              >
                Cancelar
              </button>
            )}

          </div>
        </form>

        <div className="admin-table-wrap">

          <h2>Destinos registrados</h2>

          <div className="buscador">

            <input
              type="number"
              placeholder="Buscar destino por ID..."
              value={buscarId}
              onChange={(e) => setBuscarId(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setBuscarId('')}
            >
              Limpiar
            </button>

          </div>

          {destinosFiltrados.length > 0 ? (

            <table className="admin-table">

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Ubicación</th>
                  <th>Precio</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {destinosFiltrados.map((item) => (

                  <tr key={item.id_destino}>

                    <td>{item.id_destino}</td>
                    <td>{item.nombre}</td>
                    <td>{item.ubicacion}</td>

                    <td>
                      {Number(item.precio).toLocaleString('es-MX', {
                        style: 'currency',
                        currency: 'MXN'
                      })}
                    </td>

                    <td>
                      <div className="row-actions">

                        <button
                          type="button"
                          className="edit-button"
                          onClick={() => editarDestino(item)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() => eliminarDestino(item.id_destino)}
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
              No se encontraron destinos con ese ID.
            </div>

          )}

        </div>
      </div>
    </main>
  );
}