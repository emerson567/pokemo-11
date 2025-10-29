-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 29-10-2025 a las 03:14:33
-- Versión del servidor: 8.0.30
-- Versión de PHP: 8.4.11

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `pokemon_db`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pokemon`
--

CREATE TABLE `pokemon` (
  `id` int NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `foto` varchar(500) DEFAULT NULL,
  `poder` int NOT NULL,
  `tamano` decimal(5,2) NOT NULL COMMENT 'en metros',
  `peso` decimal(6,2) NOT NULL COMMENT 'en kilogramos',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `pokemon`
--

INSERT INTO `pokemon` (`id`, `nombre`, `foto`, `poder`, `tamano`, `peso`, `created_at`) VALUES
(1, 'Pikachu', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png', 320, 0.40, 6.00, '2025-10-28 21:33:21'),
(2, 'Charizard', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png', 534, 1.70, 90.50, '2025-10-28 21:33:21'),
(3, 'Bulbasaur', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png', 318, 0.70, 6.90, '2025-10-28 21:33:21'),
(4, 'Squirtle', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png', 314, 0.50, 9.00, '2025-10-28 21:33:21'),
(5, 'Mewtwo', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png', 680, 2.00, 122.00, '2025-10-28 21:33:21'),
(6, 'Gengar', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png', 500, 1.50, 40.50, '2025-10-28 21:33:21'),
(7, 'Dragonite', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png', 600, 2.20, 210.00, '2025-10-28 21:33:21'),
(8, 'Eevee', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png', 325, 0.30, 6.50, '2025-10-28 21:33:21'),
(9, 'Snorlax', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png', 540, 2.10, 460.00, '2025-10-28 21:33:21'),
(10, 'Gyarados', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/130.png', 540, 6.50, 235.00, '2025-10-28 21:33:21');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(20) DEFAULT 'user',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `username`, `password`, `role`, `created_at`) VALUES
(2, 'trainer', '$2b$10$QXVX2ylhMqahLzaBoD6LqesyqPr9e4XLYgwPhp6ZUiGUtowjc4MNK', 'user', '2025-10-28 22:07:55'),
(3, 'trainer2', '$2b$10$mddbnNnNZZBBS5tHTSsbS.JnRaQrvlFjv1zSNMcuHBXJBaal6.Zka', 'user', '2025-10-28 22:13:59'),
(4, 'trainer4', '$2b$10$iTTEEcLyDIatMf.6iZx08ukN585OcO5Axq1hB9syEVyaakTTy1pr6', 'user', '2025-10-28 22:36:33'),
(5, 'trainer5', '$2b$10$sHnMGOXBUegrPyTSryrU3e.gJvcX70PieTGX5UKipq1j305WAJ0IG', 'user', '2025-10-28 22:42:30'),
(6, 'trainer6', '$2b$10$p8WKov1jnzRXYtwb/gJ.F.YqHgW9SjnEChs8JWwmBYbsMLkLKu0yK', 'user', '2025-10-28 22:46:45'),
(7, 'testuser9', '$2b$10$hjNNbZPUDjaiRiq9CJXI8.8iLZ6bN/MN0rGzBGxu1PmY5qiFiQl8W', 'user', '2025-10-28 22:57:53'),
(8, 'testuser10', '$2b$10$F9GICd/nczEsQpt4pczLieoVLWMAxBZqoYBIltEzvCzvvRQkFeKNi', 'user', '2025-10-28 23:28:06'),
(9, 'testuser11', '$2b$10$JiMJQ1A875/gqYMMBc3ULeMJMVV8Dw6P2l1eyKtOXrkouufoh4zmi', 'user', '2025-10-28 23:31:41'),
(10, '1', '$2b$10$MF0DlWNFDX0jH/QDi/z7GOWUTg21hF7pMez3t2qZIv04.1Y0814pu', 'user', '2025-10-29 02:30:30');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `pokemon`
--
ALTER TABLE `pokemon`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `pokemon`
--
ALTER TABLE `pokemon`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
