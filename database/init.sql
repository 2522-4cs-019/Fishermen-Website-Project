DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS catches;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(10) CHECK (role IN ('buyer', 'seller', 'admin'))
);

CREATE TABLE catches (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    species VARCHAR(50),
    weight DECIMAL(10,2),
    quality VARCHAR(5),
    price DECIMAL(10,2),
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);