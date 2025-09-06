-- Crear la tabla task
CREATE TABLE IF NOT EXISTS task (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo
INSERT INTO task (title, description, completed) VALUES 
('Configurar base de datos', 'Configurar MySQL con Docker', TRUE),
('Implementar CRUD', 'Crear operaciones CRUD para tasks', FALSE),
('Escribir tests', 'Crear tests unitarios para el módulo de DB', FALSE),
('Documentar API', 'Crear documentación completa', FALSE);
