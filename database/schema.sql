CREATE DATABASE IF NOT EXISTS `finance_app`;
USE `finance_app`;

CREATE TABLE IF NOT EXISTS `usuarios` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `nombre` VARCHAR(100) NOT NULL,
    `email` VARCHAR(150) UNIQUE NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `ingreso_semanal` DECIMAL(10,2) DEFAULT 200.00,
    `monto_ahorro_semanal` DECIMAL(10,2) DEFAULT 40.00,
    `rol` VARCHAR(20) DEFAULT 'USER',
    `activo` BOOLEAN DEFAULT TRUE,
    `telefono` VARCHAR(30) DEFAULT '',
    `tarjeta_preferida` VARCHAR(30) DEFAULT 'BCP',
    `creado_en` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `configuracion_presupuesto` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `usuario_id` BIGINT UNIQUE NOT NULL,
    `porc_necesidades` INT DEFAULT 50,
    `porc_deseos` INT DEFAULT 30,
    `porc_ahorro` INT DEFAULT 20,
    `monto_ahorro_fijo` DECIMAL(10,2) DEFAULT NULL,
    CONSTRAINT `fk_config_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS `gastos` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `usuario_id` BIGINT NOT NULL,
    `descripcion` VARCHAR(255) NOT NULL,
    `monto` DECIMAL(10,2) NOT NULL,
    `categoria` ENUM('Necesidades','Deseos','Ahorro') NOT NULL,
    `fecha_gasto` DATE NOT NULL,
    `es_tarjeta_credito` BOOLEAN DEFAULT FALSE,
    `metodo_pago` VARCHAR(30) DEFAULT 'EFECTIVO',
    `creado_en` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT `fk_gasto_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE
);

CREATE INDEX `idx_gastos_usuario_fecha` ON `gastos`(`usuario_id`, `fecha_gasto`);

CREATE TABLE IF NOT EXISTS `tarjeta_io` (
    `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
    `usuario_id` BIGINT UNIQUE NOT NULL,
    `entidad` VARCHAR(30) DEFAULT 'BCP',
    `nombre_tarjeta` VARCHAR(80) DEFAULT 'Tarjeta iO BCP',
    `dia_cierre` INT DEFAULT 20,
    `dia_pago` INT DEFAULT 10,
    `linea_utilizada` DECIMAL(10,2) DEFAULT 0.00,
    `limite_credito` DECIMAL(10,2) DEFAULT 1500.00,
    `porcentaje_cashback` DECIMAL(5,2) DEFAULT 1.00,
    `cashback_acumulado` DECIMAL(10,2) DEFAULT 0.00,
    CONSTRAINT `fk_tarjeta_usuario` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE
);

-- Seed Data: Usuario Principal & Administrador
INSERT IGNORE INTO `usuarios` (`id`, `nombre`, `email`, `password_hash`, `ingreso_semanal`, `monto_ahorro_semanal`, `rol`, `activo`, `telefono`, `tarjeta_preferida`) 
VALUES 
(1, 'Usuario Principal', 'usuario@financeapp.com', '123456', 200.00, 40.00, 'USER', TRUE, '999888777', 'BCP'),
(2, 'Administrador General', 'admin@financeapp.com', 'admin123', 500.00, 150.00, 'ADMIN', TRUE, '999000111', 'INTERBANK');

INSERT IGNORE INTO `configuracion_presupuesto` (`usuario_id`, `porc_necesidades`, `porc_deseos`, `porc_ahorro`, `monto_ahorro_fijo`) 
VALUES 
(1, 50, 30, 20, 40.00),
(2, 50, 20, 30, 150.00);

INSERT IGNORE INTO `tarjeta_io` (`usuario_id`, `entidad`, `nombre_tarjeta`, `dia_cierre`, `dia_pago`, `linea_utilizada`, `limite_credito`, `porcentaje_cashback`, `cashback_acumulado`) 
VALUES 
(1, 'BCP', 'Tarjeta iO BCP', 20, 10, 0.00, 1500.00, 1.00, 0.00),
(2, 'INTERBANK', 'Interbank Benefit', 25, 15, 0.00, 3000.00, 1.50, 0.00);
