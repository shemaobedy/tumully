CREATE DATABASE shemashop;
USE shemashop;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(255),
    category VARCHAR(100),
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, description, price, image_url, category, featured) VALUES
('Wireless Headphones', 'Premium noise-cancelling wireless headphones', 199.99, '/images/headphones.jpg', 'Electronics', TRUE),
('Smart Watch', 'Advanced fitness tracking smartwatch', 299.99, '/images/smartwatch.jpg', 'Electronics', TRUE),
('Laptop Backpack', 'Water-resistant laptop backpack', 49.99, '/images/backpack.jpg', 'Accessories', FALSE),
('Coffee Maker', 'Automatic drip coffee maker', 89.99, '/images/coffee-maker.jpg', 'Home', TRUE);