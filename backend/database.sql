CREATE DATABASE IF NOT EXISTS travelgo
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE travelgo;

CREATE TABLE IF NOT EXISTS destinos (
    id_destino INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    ubicacion VARCHAR(150) NOT NULL,
    precio DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS reservaciones (
    id_reservacion INT AUTO_INCREMENT PRIMARY KEY,
    nombre_cliente VARCHAR(150) NOT NULL,
    fecha_viaje DATE NOT NULL,
    cantidad_personas INT NOT NULL,
    id_destino INT NOT NULL,
    FOREIGN KEY (id_destino)
    REFERENCES destinos(id_destino)
);
