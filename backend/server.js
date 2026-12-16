const express = require("express");
const cors = require("cors");
require("dotenv").config();



const app = express();

app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
    res.send("Backend de TravelGo funcionando correctamente");
});

// Conectar las rutas
const destinosRoutes = require("./routes/destinos");
const reservacionesRoutes = require("./routes/reservaciones");

app.use("/api/destinos", destinosRoutes);
app.use("/api/reservaciones", reservacionesRoutes);
app.get("/api/health/database", (req, res) => {
    const conexion = require("./config/db");

    conexion.query("SELECT 1 AS conectado", (error) => {
        if (error) {
            return res.status(500).json({
                conectado: false,
                error: error.message
            });
        }

        res.json({ conectado: true });
    });
});

// Iniciar servidor
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});