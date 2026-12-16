
const mysql = require("mysql2");
const fs = require("fs");
const path = require("path");

const sslEnabled =
    String(process.env.DB_SSL || "").toLowerCase() === "true";

const caPath = path.join(__dirname, "ca.pem");

const connectionOptions = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000
};

if (sslEnabled && fs.existsSync(caPath)) {
    connectionOptions.ssl = {
        ca: fs.readFileSync(caPath),
        rejectUnauthorized: true
    };
} else if (sslEnabled) {
    connectionOptions.ssl = {
        rejectUnauthorized: false
    };
}

const conexion = mysql.createPool(connectionOptions);

// Comprobar conexión y registrar errores
conexion.getConnection((error, connection) => {
    if (error) {
        console.error("ERROR MYSQL:", error);
        return;
    }

    console.log("MYSQL CONECTADO CORRECTAMENTE");

    connection.ping((error) => {
        if (error) {
            console.error("ERROR EN PING MYSQL:", error);
        } else {
            console.log("PING MYSQL CORRECTO");
        }

        connection.release();
    });
});

conexion.on("error", (error) => {
    console.error("ERROR EN EL POOL MYSQL:", error);
});

module.exports = conexion;
