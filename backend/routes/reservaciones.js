
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR RESERVACIONES
router.get("/", (req, res) => {
    const sql = `
        SELECT
            r.id_reservacion,
            r.nombre_cliente,
            r.fecha_viaje,
            r.cantidad_personas,
            r.id_destino,
            d.nombre AS destino,
            d.ubicacion,
            d.precio
        FROM reservaciones r
        INNER JOIN destinos d
        ON r.id_destino = d.id_destino
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar reservaciones",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// REGISTRAR RESERVACIÓN
router.post("/", (req, res) => {
    const {
        nombre_cliente,
        fecha_viaje,
        cantidad_personas,
        id_destino
    } = req.body;

    if (!nombre_cliente || !fecha_viaje ||
        !cantidad_personas || !id_destino) {
        return res.status(400).json({
            mensaje: "Completa todos los campos"
        });
    }

    const sql = `
        INSERT INTO reservaciones
        (nombre_cliente, fecha_viaje, cantidad_personas, id_destino)
        VALUES (?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre_cliente, fecha_viaje, cantidad_personas, id_destino],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar reservación",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Reservación registrada correctamente",
                id_reservacion: resultado.insertId
            });
        }
    );
});

// EDITAR RESERVACIÓN
router.put("/:id", (req, res) => {
    const id = req.params.id;

    const {
        nombre_cliente,
        fecha_viaje,
        cantidad_personas,
        id_destino
    } = req.body;

    if (!nombre_cliente || !fecha_viaje ||
        !cantidad_personas || !id_destino) {
        return res.status(400).json({
            mensaje: "Completa todos los campos"
        });
    }

    const sql = `
        UPDATE reservaciones
        SET nombre_cliente = ?,
            fecha_viaje = ?,
            cantidad_personas = ?,
            id_destino = ?
        WHERE id_reservacion = ?
    `;

    conexion.query(
        sql,
        [nombre_cliente, fecha_viaje, cantidad_personas, id_destino, id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar reservación",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No se encontró la reservación"
                });
            }

            res.json({
                mensaje: "Reservación actualizada correctamente"
            });
        }
    );
});

// ELIMINAR RESERVACIÓN
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    const sql = `
        DELETE FROM reservaciones
        WHERE id_reservacion = ?
    `;

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar reservación",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "No se encontró la reservación"
            });
        }

        res.json({
            mensaje: "Reservación eliminada correctamente"
        });
    });
});

module.exports = router;
