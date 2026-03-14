-- Database Export for markup_store
-- Generated at 2026-02-18T00:10:10.312Z

-- Structure for table `products`
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Name` varchar(100) NOT NULL,
  `Description` text,
  `Price` decimal(10,2) NOT NULL,
  `Category` varchar(50) DEFAULT NULL,
  `Stock` int DEFAULT '0',
  PRIMARY KEY (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `products`
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (1, 'Labial Mate Terciopelo', 'Larga duración, acabado suave y color intenso.', '25.00', 'Labios', 100);
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (2, 'Base Líquida Radiance', 'Cobertura media a total, acabado natural y luminoso.', '45.00', 'Rostro', 50);
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (3, 'Paleta de Sombras Pastel', '12 tonos suaves y pigmentados para looks soñadores.', '35.00', 'Ojos', 30);
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (4, 'Máscara de Pestañas Volumen', 'Volumen extremo sin grumos, resistente al agua.', '18.00', 'Ojos', 80);
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (5, 'Iluminador Polvo de Hadas', 'Brillo etéreo para resaltar tus mejores rasgos.', '22.00', 'Rostro', 40);
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (6, 'Delineador Líquido Precisión', 'Punta fina para un delineado perfecto y duradero.', '15.00', 'Ojos', 60);
INSERT INTO `products` (`Id`, `Name`, `Description`, `Price`, `Category`, `Stock`) VALUES (7, 'Rubor en Crema Melocotón', 'Tono natural y fácil de difuminar para un aspecto saludable.', '20.00', 'Rostro', 45);

-- Structure for table `users`
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `Id` int NOT NULL AUTO_INCREMENT,
  `Username` varchar(50) NOT NULL,
  `PasswordHash` varchar(255) NOT NULL,
  `Role` varchar(20) DEFAULT 'User',
  PRIMARY KEY (`Id`),
  UNIQUE KEY `Username` (`Username`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `users`
INSERT INTO `users` (`Id`, `Username`, `PasswordHash`, `Role`) VALUES (1, 'admin', '$2a$10$Rwa0KlRE6M2lyjlArwDw2umDBJSTRguwKcIR4CrxFeVlNZAxDDt.m', 'Admin');

