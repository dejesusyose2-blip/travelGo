CREATE DATABASE IF NOT EXISTS travelgo CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE travelgo;

CREATE TABLE IF NOT EXISTS destinos (
  iddestino INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  pais VARCHAR(100) NOT NULL,
  descripcion VARCHAR(500) NOT NULL DEFAULT '',
  precio DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS reservaciones (
  idreservacion INT AUTO_INCREMENT PRIMARY KEY,
  cliente VARCHAR(150) NOT NULL,
  fecha_reservacion DATE NOT NULL,
  personas INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  iddestino INT NOT NULL,
  CONSTRAINT fk_reservacion_destino
    FOREIGN KEY (iddestino) REFERENCES destinos(iddestino)
);
