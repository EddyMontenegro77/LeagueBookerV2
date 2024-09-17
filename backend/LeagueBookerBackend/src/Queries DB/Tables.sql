

CREATE TABLE users (
	id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) unique,               -- Correo electrónico único y clave primaria
    name VARCHAR(100) NOT NULL,                   -- Nombre del usuario
    password_hash VARCHAR(255) NULL,              -- Contraseña encriptada/hasheada
    sex ENUM('male', 'female') NOT NULL, -- Género del usuario
    image VARCHAR(255) NULL,                      -- URL de la imagen de perfil
    auth_provider ENUM('local', 'google', 'other') NOT NULL DEFAULT 'local', -- Proveedor de autenticación
    verified BOOLEAN DEFAULT FALSE,               -- Estado de verificación de la cuenta
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Fecha de creación del registro
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Fecha de actualización
    deleted_at TIMESTAMP NULL                     -- Fecha de eliminación lógica (soft delete) 
);

select * from users;
SELECT id,password_hash from users where email = "dbances009@gmail.com";

CREATE TABLE notices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    creator int,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (creator) REFERENCES users(id)  
);

select * from notices;

