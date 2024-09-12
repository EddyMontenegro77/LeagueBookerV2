

CREATE TABLE users (
    email VARCHAR(255) PRIMARY KEY,               -- Correo electrónico único y clave primaria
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

