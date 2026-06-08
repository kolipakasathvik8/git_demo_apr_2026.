-- Mini Ecommerce Database Schema
-- Create Databases
CREATE DATABASE IF NOT EXISTS ecommerce_user;
CREATE DATABASE IF NOT EXISTS ecommerce_product;
CREATE DATABASE IF NOT EXISTS ecommerce_order;

-- ============================================
-- ECOMMERCE_USER Database
-- ============================================
USE ecommerce_user;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email_id VARCHAR(100) NOT NULL UNIQUE,
    user_id VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    address VARCHAR(255),
    phone VARCHAR(20),
    user_type INT NOT NULL DEFAULT 1 COMMENT '0=admin, 1=customer',
    is_logged_in BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_email (email_id)
);

-- ============================================
-- ECOMMERCE_PRODUCT Database
-- ============================================
USE ecommerce_product;

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    prod_name VARCHAR(255) NOT NULL,
    prod_desc TEXT,
    prod_cat VARCHAR(50) NOT NULL,
    make VARCHAR(100),
    available_qty INT NOT NULL DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL,
    uom VARCHAR(50),
    prod_rating DECIMAL(3, 2) DEFAULT 0.0,
    image_url VARCHAR(500),
    date_of_manufacture DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (prod_cat),
    INDEX idx_name (prod_name),
    FULLTEXT INDEX ft_search (prod_name, prod_desc)
);

-- ============================================
-- ECOMMERCE_ORDER Database
-- ============================================
USE ecommerce_order;

-- Carts Table
CREATE TABLE IF NOT EXISTS carts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total_qty INT NOT NULL DEFAULT 0,
    total_price DECIMAL(10, 2) NOT NULL DEFAULT 0.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_user_cart (user_id)
);

-- Cart Items Table
CREATE TABLE IF NOT EXISTS cart_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cart_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    UNIQUE KEY uk_cart_product (cart_id, product_id)
);

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_status VARCHAR(50) NOT NULL DEFAULT 'PENDING' COMMENT 'PENDING, COMPLETED, CANCELLED',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_order (user_id),
    INDEX idx_status (order_status),
    INDEX idx_order_date (order_date)
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- Order Events Table (for SAGA Pattern)
CREATE TABLE IF NOT EXISTS order_events (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    event_data JSON,
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP NULL,
    INDEX idx_order_event (order_id, event_type)
);

-- ============================================
-- Sample Data
-- ============================================
USE ecommerce_user;

-- Insert Admin User
INSERT INTO users (first_name, last_name, email_id, user_id, password_hash, address, phone, user_type)
VALUES ('Admin', 'User', 'admin@ecommerce.com', 'admin', SHA2('admin123', 256), '123 Admin St', '1234567890', 0);

-- Insert Sample Customer
INSERT INTO users (first_name, last_name, email_id, user_id, password_hash, address, phone, user_type)
VALUES ('John', 'Doe', 'john@example.com', 'johndoe', SHA2('password123', 256), '456 Customer Ave', '0987654321', 1);

USE ecommerce_product;

-- Insert Sample Products
INSERT INTO products (prod_name, prod_desc, prod_cat, make, available_qty, price, uom, prod_rating, date_of_manufacture)
VALUES 
('Wireless Headphones', 'High-quality wireless headphones with noise cancellation', 'electronics', 'Sony', 50, 99.99, 'pc', 4.5, '2024-01-15'),
('Smartphone', 'Latest model smartphone with advanced features', 'electronics', 'Apple', 30, 999.99, 'pc', 4.8, '2024-02-01'),
('Cotton T-Shirt', 'Comfortable 100% cotton t-shirt', 'apparel', 'Nike', 100, 29.99, 'pc', 4.2, '2024-01-01'),
('Stainless Steel Utensils Set', 'Premium kitchen utensils set', 'kitchen', 'Bergner', 25, 49.99, 'set', 4.6, '2023-12-15'),
('Programming Book', 'Learn advanced programming concepts', 'books', 'Tech Press', 60, 39.99, 'pc', 4.7, '2023-11-01');
