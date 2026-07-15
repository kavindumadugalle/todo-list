CREATE DATABASE IF NOT EXISTS `todolist`;
USE `todolist`;

CREATE TABLE IF NOT EXISTS `visitors` (
    `id`          INT AUTO_INCREMENT PRIMARY KEY,
    `visitor_id`  VARCHAR(64) NOT NULL UNIQUE,
    `created_at`  DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS `todos` (
    `id`            INT AUTO_INCREMENT PRIMARY KEY,
    `visitor_db_id` INT NOT NULL,
    `title`         VARCHAR(255) NOT NULL,
    `description`   TEXT,
    `completed`     TINYINT(1) DEFAULT 0,
    `created_at`    DATETIME NOT NULL,
    INDEX (`visitor_db_id`),
    FOREIGN KEY (`visitor_db_id`) REFERENCES `visitors` (`id`) ON DELETE CASCADE
);
