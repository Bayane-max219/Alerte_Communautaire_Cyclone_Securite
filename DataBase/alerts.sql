-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3306
-- Généré le : mer. 07 jan. 2026 à 13:00
-- Version du serveur : 8.0.31
-- Version de PHP : 8.2.0

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `alerte_communautaire`
--

-- --------------------------------------------------------

--
-- Structure de la table `alerts`
--

DROP TABLE IF EXISTS `alerts`;
CREATE TABLE IF NOT EXISTS `alerts` (
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `type` enum('CYCLONE','PLUIE','INONDATION','SECURITE') NOT NULL,
  `level` enum('INFORMATION','VIGILANCE','DANGER') NOT NULL,
  `zone_id` int UNSIGNED NOT NULL,
  `description` text NOT NULL,
  `status` enum('EN_ATTENTE','VALIDEE','REJETEE') NOT NULL DEFAULT 'EN_ATTENTE',
  `created_by` int UNSIGNED NOT NULL,
  `validated_by` int UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_alerts_zone` (`zone_id`),
  KEY `fk_alerts_created_by` (`created_by`),
  KEY `fk_alerts_validated_by` (`validated_by`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `alerts`
--

INSERT INTO `alerts` (`id`, `type`, `level`, `zone_id`, `description`, `status`, `created_by`, `validated_by`, `created_at`, `updated_at`) VALUES
(5, 'CYCLONE', 'DANGER', 10, 'Cyclone intense attendu sur la côte est, rafales violentes et fortes pluies.', 'VALIDEE', 1, 1, '2026-01-07 12:37:41', '2026-01-07 12:37:41'),
(6, 'PLUIE', 'VIGILANCE', 9, 'Épisodes de pluies intenses prévus, risques de crues rapides.', 'VALIDEE', 1, 1, '2026-01-07 12:37:41', '2026-01-07 12:37:41'),
(7, 'INONDATION', 'DANGER', 11, 'Débordement possible des rivières, évitez les zones basses et berges.', 'VALIDEE', 1, 1, '2026-01-07 12:37:41', '2026-01-07 12:37:41'),
(8, 'SECURITE', 'INFORMATION', 1, 'Signalements d\'insécurité urbaine, renforcez la vigilance dans les quartiers sensibles.', 'VALIDEE', 1, 1, '2026-01-07 12:37:41', '2026-01-07 12:37:41'),
(9, 'PLUIE', 'INFORMATION', 19, 'Pluies faibles à modérées prévues sur plusieurs jours, surveiller les zones de glissement de terrain.', 'VALIDEE', 1, 1, '2026-01-07 12:37:41', '2026-01-07 12:37:41'),
(10, 'INONDATION', 'VIGILANCE', 25, 'Risque d\'inondation dans les zones proches des fleuves après fortes pluies.', 'VALIDEE', 1, 1, '2026-01-07 12:37:42', '2026-01-07 12:37:42'),
(11, 'PLUIE', 'VIGILANCE', 15, 'Pluies orageuses attendues, attention aux routes glissantes et crues soudaines.', 'VALIDEE', 1, 1, '2026-01-07 12:37:42', '2026-01-07 12:37:42'),
(12, 'CYCLONE', 'VIGILANCE', 16, 'Perturbation tropicale en approche, surveiller les annonces officielles.', 'EN_ATTENTE', 1, NULL, '2026-01-07 12:37:42', '2026-01-07 12:37:42'),
(13, 'SECURITE', 'VIGILANCE', 23, 'Tensions signalées dans certaines communes rurales, limiter les déplacements non essentiels.', 'EN_ATTENTE', 1, NULL, '2026-01-07 12:37:42', '2026-01-07 12:37:42'),
(14, 'SECURITE', 'INFORMATION', 24, 'Manque de pluie prolongé, économisez l\'eau et suivez les consignes locales.', 'VALIDEE', 1, 1, '2026-01-07 12:37:42', '2026-01-07 12:37:42');

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `alerts`
--
ALTER TABLE `alerts`
  ADD CONSTRAINT `fk_alerts_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `fk_alerts_validated_by` FOREIGN KEY (`validated_by`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `fk_alerts_zone` FOREIGN KEY (`zone_id`) REFERENCES `zones` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
