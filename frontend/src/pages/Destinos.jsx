
import { useEffect, useState } from 'react';

const API_URL = 'https://travelgo-backend-wsel.onrender.com/api/destinos';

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

  // CARGAR DESTINOS
  const cargarDestinos = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('No se pudieron cargar los destinos');
      }

      const data = await response.json();
      setDestinos(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    cargarDestinos();
  }, []);

  // BÚSQUEDA EXACTA POR ID
  const destinosFiltrados = destinos.filter((item) => {
    if (!buscarId.trim()) return true;

    return String(item.id_destino) === buscarId.trim();
  });

  // CAPTURAR DATOS DEL FORMULARIO
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  // REGISTRAR O ACTUALIZAR DESTINO
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMensaje('');
    setError('');

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...form,
            precio: Number(form.precio)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.mensaje || 'No se pudo guardar el destino');
      }

      setMensaje(data.mensaje);
      setForm(formularioVacio);
      setEditingId(null);
      setBuscarId('');

      await cargarDestinos();

    } catch (err) {
      setError(err.message);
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
        throw new Error(
          data.mensaje || 'No se pudo eliminar el destino'
        );
      }

      setMensaje(data.mensaje);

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

        {/* FORMULARIO */}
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
            >
              {editingId ? 'Actualizar destino' : 'Guardar destino'}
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

        {/* TABLA DE DESTINOS */}
        <div className="admin-table-wrap">

          <h2>Destinos registrados</h2>

          {/* BUSCADOR POR ID */}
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
