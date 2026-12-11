USE queueless_db;

CREATE TABLE IF NOT EXISTS tokens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tokenNumber INT UNIQUE,
    customerName VARCHAR(100) NOT NULL,
    service VARCHAR(100) NOT NULL,
    status ENUM('Waiting', 'Serving', 'Completed')
    DEFAULT 'Waiting',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SHOW TABLES;

SELECT * FROM tokens;