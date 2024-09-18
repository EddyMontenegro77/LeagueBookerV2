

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

CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,            
    name VARCHAR(255) NOT NULL, 
	acronym VARCHAR(10),							
    logo_url VARCHAR(255),                        
    owner_id INT NOT NULL,                       
    coach_id int not null,
    category ENUM('male', 'female', 'mixed') NOT NULL, 
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, 
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, 
    FOREIGN KEY (owner_id) REFERENCES users(id),
    FOREIGN KEY (coach_id) REFERENCES users(id)
);


select * from teams;

CREATE TABLE tournaments (
    id INT AUTO_INCREMENT PRIMARY KEY,               -- ID único para cada torneo
    name VARCHAR(255) NOT NULL,                      -- Nombre del torneo
    owner_id INT NOT NULL,                           -- ID del usuario que organiza el torneo
    type ENUM('elimination', 'league') NOT NULL, -- Tipo de torneo
    start_date DATE NOT NULL,                        -- Fecha de inicio del torneo
    end_date DATE,                                   -- Fecha de finalización del torneo (opcional)
    location VARCHAR(255) NOT NULL,                  -- Ubicación del torneo
    logo_url VARCHAR(255),                           -- URL del logo del torneo (opcional)
    winner_id INT,                                   -- ID del equipo ganador (opcional)
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,   -- Fecha de creación
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Fecha de actualización
    FOREIGN KEY (owner_id) REFERENCES users(id),     -- Relación con la tabla de usuarios
    FOREIGN KEY (winner_id) REFERENCES teams(id)     -- Relación con la tabla de equipos (opcional)
);




select * from tournaments;