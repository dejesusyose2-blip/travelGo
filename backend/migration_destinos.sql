USE travelgo;

SET @columna_precio = (
    SELECT COUNT(*)
    FROM INFORMATION_SCHEMA.COLUMNS
    WHERE TABLE_SCHEMA = 'travelgo'
      AND TABLE_NAME = 'destinos'
      AND COLUMN_NAME = 'precio'
);

SET @sql_precio = IF(
    @columna_precio = 0,
    'ALTER TABLE destinos ADD COLUMN precio DECIMAL(10,2) NOT NULL DEFAULT 0 AFTER descripcion',
    'SELECT 1'
);

PREPARE agregar_precio FROM @sql_precio;
EXECUTE agregar_precio;
DEALLOCATE PREPARE agregar_precio;
