
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR DESTINOS
router.get("/", (req, res) => {
    const sql = `
        SELECT
            iddestino AS id_destino,
            nombre,
            pais AS ubicacion,
            descripcion AS precio
        FROM destinos
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar destinos",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// REGISTRAR DESTINO
router.post("/", (req, res) => {
    const { nombre, ubicacion, precio } = req.body;

    if (!nombre || !ubicacion || !precio) {
        return res.status(400).json({
            mensaje: "Completa todos los campos"
        });
    }

    const sql = `
        INSERT INTO destinos (nombre, pais, descripcion)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, ubicacion, String(precio)],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar destino",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Destino registrado correctamente",
                id_destino: resultado.insertId
            });
        }
    );
});

// EDITAR DESTINO
router.put("/:id", (req, res) => {
    const { nombre, ubicacion, precio } = req.body;
    const id = req.params.id;

    if (!nombre || !ubicacion || !precio) {
        return res.status(400).json({
            mensaje: "Completa todos los campos"
        });
    }

    const sql = `
        UPDATE destinos
        SET nombre = ?, pais = ?, descripcion = ?
        WHERE iddestino = ?
    `;

    conexion.query(
        sql,
        [nombre, ubicacion, String(precio), id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar destino",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "No se encontró el destino"
                });
            }

            res.json({
                mensaje: "Destino actualizado correctamente"
            });
        }
    );
});

// ELIMINAR DESTINO
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM destinos WHERE iddestino = ?";

    conexion.query(sql, [id], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "No se pudo eliminar el destino. Puede tener reservaciones relacionadas.",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "No se encontró el destino"
            });
        }

        res.json({
            mensaje: "Destino eliminado correctamente"
        });
    });
});

module.exports = router;
