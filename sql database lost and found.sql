-- =========================================================
-- Smart Item Recovery AI-Driven Management System
-- Database Setup Script for MySQL
-- Databases: user_db, item_db, notification_db
-- =========================================================

-- 1. User Database
CREATE DATABASE IF NOT EXISTS user_db;
USE user_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    username VARCHAR(255) DEFAULT NULL,
    email VARCHAR(255) UNIQUE DEFAULT NULL,
    password VARCHAR(255) DEFAULT NULL,
    role VARCHAR(255) DEFAULT NULL,
    name VARCHAR(255) DEFAULT NULL,
    roll_no VARCHAR(255) DEFAULT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Item Database
CREATE DATABASE IF NOT EXISTS item_db;
USE item_db;

CREATE TABLE IF NOT EXISTS items (
    id BIGINT NOT NULL AUTO_INCREMENT,
    item_name VARCHAR(255) DEFAULT NULL,
    description VARCHAR(255) DEFAULT NULL,
    category VARCHAR(255) DEFAULT NULL,
    color VARCHAR(255) DEFAULT NULL,
    location VARCHAR(255) DEFAULT NULL,
    date_found DATE DEFAULT NULL,
    status VARCHAR(255) DEFAULT NULL,
    reported_by VARCHAR(255) DEFAULT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample item records
INSERT INTO items (item_name, description, category, color, location, date_found, status, reported_by)
SELECT 'Black Wallet', 'Leather wallet with KLH ID card inside', 'Wallet', 'Black', 'CSE Block 2nd Floor', '2026-08-26', 'FOUND', 'poojitha@gmail.com'
WHERE NOT EXISTS (SELECT 1 FROM items WHERE item_name = 'Black Wallet');

INSERT INTO items (item_name, description, category, color, location, date_found, status, reported_by)
SELECT 'Blue Water Bottle', 'Steel water bottle with KLH sticker', 'Bottle', 'Blue', 'Library 1st Floor', '2026-08-26', 'LOST', 'poojitha@gmail.com'
WHERE NOT EXISTS (SELECT 1 FROM items WHERE item_name = 'Blue Water Bottle');

-- 3. Notification Database
CREATE DATABASE IF NOT EXISTS notification_db;
USE notification_db;

CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT NOT NULL AUTO_INCREMENT,
    email VARCHAR(255) DEFAULT NULL,
    message VARCHAR(255) DEFAULT NULL,
    status VARCHAR(255) DEFAULT NULL,
    created_at DATETIME(6) DEFAULT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample notification record
INSERT INTO notifications (email, message, status, created_at)
SELECT 'poojitha@gmail.com', 'A black wallet matching your description was found in CSE Block.', 'UNREAD', NOW()
WHERE NOT EXISTS (SELECT 1 FROM notifications WHERE email = 'poojitha@gmail.com');
