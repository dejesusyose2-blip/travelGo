
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// ========================================
// CONSULTAR RESERVACIONES
// ========================================
router.get("/", (req, res) => {
    const sql = `
        SELECT
            r.idreservacion AS id_reservacion,
            r.cliente AS nombre_cliente,
            r.fecha_reservacion AS fecha_viaje,
            r.personas AS cantidad_personas,
            r.total,
            r.iddestino AS id_destino,
            d.nombre AS destino,
            d.pais AS ubicacion,
            d.descripcion
        FROM reservaciones r
        INNER JOIN destinos d
        ON r.iddestino = d.iddestino
        ORDER BY r.idreservacion DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            console.error("Error al consultar:", error);

            return res.status(500).json({
                mensaje: "Error al consultar reservaciones",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// ========================================
// REGISTRAR RESERVACIÓN
// ========================================
router.post("/", (req, res) => {
    console.log("DATOS RECIBIDOS:", req.body);

    const {
        nombre_cliente,
        fecha_viaje,
        cantidad_personas,
        id_destino
    } = req.body || {};

    const personas = Number(cantidad_personas);
    const destino = Number(id_destino);

    if (
        typeof nombre_cliente !== "string" ||
        !nombre_cliente.trim() ||
        !fecha_viaje ||
        !Number.isInteger(personas) ||
        personas < 1 ||
        !Number.isInteger(destino) ||
        destino < 1
    ) {
        return res.status(400).json({
            mensaje: "Completa todos los campos correctamente",
            datos_recibidos: req.body
        });
    }

    const sql = `
        INSERT INTO reservaciones
        (cliente, fecha_reservacion, personas, total, iddestino)
        SELECT ?, ?, ?, precio * ?, iddestino
        FROM destinos
        WHERE iddestino = ?
    `;

    conexion.query(
        sql,
        [
            nombre_cliente.trim(),
            fecha_viaje,
            personas,
            personas,
            destino
        ],
        (error, resultado) => {
            if (error) {
                console.error("Error al registrar:", error);

                return res.status(500).json({
                    mensaje: "Error al registrar reservación",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(400).json({
                    mensaje: "El destino seleccionado no existe"
                });
            }

            res.status(201).json({
                mensaje: "Reservación registrada correctamente",
                id_reservacion: resultado.insertId
            });
        }
    );
});

// ========================================
// EDITAR RESERVACIÓN
// ========================================
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const {
        nombre_cliente,
        fecha_viaje,
        cantidad_personas,
        id_destino
    } = req.body || {};

    const personas = Number(cantidad_personas);
    const destino = Number(id_destino);

    if (
        !Number.isInteger(id) ||
        id < 1 ||
        typeof nombre_cliente !== "string" ||
        !nombre_cliente.trim() ||
        !fecha_viaje ||
        !Number.isInteger(personas) ||
        personas < 1 ||
        !Number.isInteger(destino) ||
        destino < 1
    ) {
        return res.status(400).json({
            mensaje: "Completa todos los campos correctamente"
        });
    }

    const sql = `
        UPDATE reservaciones r
        INNER JOIN destinos d
        ON d.iddestino = ?
        SET
            r.cliente = ?,
            r.fecha_reservacion = ?,
            r.personas = ?,
            r.total = d.precio * ?,
            r.iddestino = d.iddestino
        WHERE r.idreservacion = ?
    `;

    conexion.query(
        sql,
        [
            destino,
            nombre_cliente.trim(),
            fecha_viaje,
            personas,
            personas,
            id
        ],
        (error, resultado) => {
            if (error) {
                console.error("Error al actualizar:", error);

                return res.status(500).json({
                    mensaje: "Error al actualizar reservación",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No se encontró la reservación o el destino"
                });
            }

            res.json({
                mensaje: "Reservación actualizada correctamente"
            });
        }
    );
});

// ========================================
// ELIMINAR RESERVACIÓN
// ========================================
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            mensaje: "ID de reservación inválido"
        });
    }

    const sql = `
        DELETE FROM reservaciones
        WHERE idreservacion = ?
    `;

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            console.error("Error al eliminar:", error);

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
