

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

ALTER TABLE users
ADD COLUMN streamingUser VARCHAR(255) NULL, -- Identificador del usuario para streaming
ADD COLUMN streamingKey VARCHAR(255) NULL;  -- Clave del usuario para streaming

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
ALTER TABLE teams
MODIFY COLUMN coach_id INT NULL;




select * from teams;
select teams.name, teams.acronym, teams.category, teams.logo_url , u1.name as ownerName, u2.name as CoachName from teams,users as u1, users as u2 where teams.id = 6 and owner_id = u1.id and coach_id = u2.id;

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

ALTER TABLE tournaments
ADD COLUMN category ENUM('male', 'female', 'mixed') AFTER type;

select * from tournaments;

SELECT * FROM tournaments WHERE name LIKE CONCAT('%', 'Cha', '%');

create table tournaments_stage (
id int auto_increment primary key,
id_tournament int,
stage_name varchar(255),
foreign key (id_tournament) references tournaments(id)
);

select * from tournaments_stage;


select t.name, t.type, t.category, t.start_date,t.end_date,t.location,t.logo_url, t.winner_id, u.name from tournaments as t,users as u where t.id = 13 and u.id = owner_id;



CREATE TABLE matches (
    id INT AUTO_INCREMENT PRIMARY KEY,         -- ID único para cada partido
    home_team_id INT NOT NULL,                 -- ID del equipo local
    away_team_id INT NOT NULL,                 -- ID del equipo visitante
    tournament_id INT NULL,                    -- ID del torneo al que pertenece el partido (puede ser NULL si no está en torneo)
    start_time DATETIME NOT NULL,              -- Fecha y hora de inicio del partido
    location VARCHAR(255) NOT NULL,            -- Ubicación del partido
    score_home_team INT DEFAULT 0,             -- Puntuación del equipo local
    score_away_team INT DEFAULT 0,             -- Puntuación del equipo visitante
    status ENUM('scheduled', 'ongoing', 'completed', 'canceled') DEFAULT 'scheduled', -- Estado del partido
    duration INT DEFAULT 90,                   -- Duración del partido en minutos
    goals_home_team INT DEFAULT 0,             -- Goles del equipo local
    goals_away_team INT DEFAULT 0,             -- Goles del equipo visitante
    winner_id INT,                             -- ID del equipo ganador (puede ser NULL si hay empate)
    is_friendly BOOLEAN DEFAULT FALSE,         -- Indica si el partido es amistoso (TRUE) o oficial (FALSE)
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP, -- Fecha de creación del registro
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Fecha de actualización del registro
    FOREIGN KEY (home_team_id) REFERENCES teams(id),  -- Relación con el equipo local
    FOREIGN KEY (away_team_id) REFERENCES teams(id),  -- Relación con el equipo visitante
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE SET NULL, -- Relación con el torneo (NULL si no hay)
    FOREIGN KEY (winner_id) REFERENCES teams(id)  -- Relación con el equipo ganador
);


CREATE TABLE friendlyMatches (
    id INT AUTO_INCREMENT PRIMARY KEY,         -- Unique ID for each match
    home_team_id INT NOT NULL,                 -- ID of the home team
    away_team_id INT NOT NULL,                 -- ID of the away team
    matchDate DATE,                            -- Date of the match
    matchTime VARCHAR(255),                    -- Time of the match
    location VARCHAR(255),                     -- Match location
    score_home INT DEFAULT 0,                  -- Home team score
    score_away INT DEFAULT 0,                  -- Away team score
    status ENUM('scheduled', 'in_progress', 'finished', 'cancelled') DEFAULT 'scheduled',  -- Match status
    winnerId INT,                              -- ID of the winning team
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- Creation timestamp
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Update timestamp
    FOREIGN KEY (home_team_id) REFERENCES teams(id),  -- Foreign key for home team
    FOREIGN KEY (away_team_id) REFERENCES teams(id),  -- Foreign key for away team
    CHECK (winnerId IS NULL OR winnerId IN (home_team_id, away_team_id))  -- Ensure winnerId is either home or away team
);
select * from friendlyMatches;

ALTER TABLE friendlyMatches
ADD COLUMN referee_id INT; 

ALTER TABLE friendlyMatches
ADD CONSTRAINT fk_referee
FOREIGN KEY (referee_id) REFERENCES referees(user_id);

ALTER TABLE friendlyMatches
ADD COLUMN stream_id  VARCHAR(255) NULL; 

alter table friendlyMatches add column creator int;

ALTER TABLE friendlyMatches
ADD CONSTRAINT creator_fk
FOREIGN KEY (creator) REFERENCES users(id);


select * from friendlyMatches;
select fm.*,t1.name as HomeName, t2.name as AwayName from friendlyMatches fm, teams as t1, teams as t2 where fm.id = 2 and home_team_id = t1.id and away_team_id = t2.id;

SELECT 
fm.id, t1.name as t1name,  t2.name as t2name, t1.logo_url as t1logo,t2.logo_url as t2logo, matchDate, matchTime, location, 
score_home, score_away, status, winnerId
FROM friendlyMatches as fm, teams as t1, teams as t2 where home_team_id = t1.id and away_team_id = t2.id
ORDER BY matchDate, matchTime ;


select * from teams;

select * from notices;


select * from users;

CREATE TABLE players (
    user_id INT PRIMARY KEY,                -- ID del usuario que corresponde al jugador
    position ENUM('goalkeeper', 'defender', 'midfielder', 'forward') NOT NULL, -- Posición del jugador
    nickname VARCHAR(100),
    shirt_number INT,                       -- Número de camiseta del jugador
    goals_scored INT DEFAULT 0,             -- Goles anotados por el jugador
    assists INT DEFAULT 0,                  -- Asistencias realizadas
    yellow_cards INT DEFAULT 0,             -- Tarjetas amarillas
    red_cards INT DEFAULT 0,                -- Tarjetas rojas
    birthdate DATE,                         -- Fecha de nacimiento
    nationality VARCHAR(100),               -- Nacionalidad del jugador
    matches_played INT DEFAULT 0,           -- Partidos jugados
    minutes_played INT DEFAULT 0,           -- Minutos jugados
    FOREIGN KEY (user_id) REFERENCES users(id) -- Relación con la tabla de usuarios
);
select * from players;

select id,name,nickname from users, players where user_id = users.id and name like concat ('%', 'Magic', '%') or nickname like concat('%', 'Magic', '%');
select * from users;

SELECT u.id, u.name, p.nickname 
FROM users u 
JOIN players p ON u.id = p.user_id 
WHERE u.name LIKE CONCAT('%', 'Magic', '%') 
   OR p.nickname LIKE CONCAT('%', 'Magic', '%');
   
CREATE TABLE team_invitations (
    id INT AUTO_INCREMENT PRIMARY KEY,     -- ID único para cada invitación
    team_id INT NOT NULL,                  -- ID del equipo que envía la invitación
    player_id INT NOT NULL,                -- ID del jugador invitado
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending', -- Estado de la invitación
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Fecha de creación
    FOREIGN KEY (team_id) REFERENCES teams(id),  -- Relación con la tabla de equipos
    FOREIGN KEY (player_id) REFERENCES players(user_id)  -- Relación con la tabla de jugadores
);
ALTER TABLE team_invitations
ADD CONSTRAINT unique_team_player_invitation UNIQUE (team_id, player_id);

ALTER TABLE team_invitations
ADD COLUMN position_x DECIMAL(10, 2) NULL,
ADD COLUMN position_y DECIMAL(10, 2) NULL;

select * from team_invitations;

SELECT team_invitations.id, name from team_invitations, teams where player_id = 11 and team_id = teams.id and status= 'pending';

SELECT player_id, name,status from team_invitations,users where team_id = 7 and player_id = users.id;

CREATE TABLE team_invitations_coach (
    id INT AUTO_INCREMENT PRIMARY KEY,     -- ID único para cada invitación
    team_id INT NOT NULL,                  -- ID del equipo que envía la invitación
    coach_id INT NOT NULL,                -- ID del jugador invitado
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending', -- Estado de la invitación
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Fecha de creación
    FOREIGN KEY (team_id) REFERENCES teams(id),  -- Relación con la tabla de equipos
    FOREIGN KEY (coach_id) REFERENCES coaches(user_id), -- Relación con la tabla de jugadores
    UNIQUE (team_id, coach_id)
);

SELECT 
   u.id,
    u.name AS userName
FROM 
    coaches c 
JOIN 
    users u ON c.user_id = u.id 
WHERE 
    u.name LIKE CONCAT('%', 'co', '%');
select * from coaches;


CREATE TABLE tournament_invitations (
    id INT AUTO_INCREMENT PRIMARY KEY,                -- ID único para cada invitación
    tournament_id INT NOT NULL,                       -- ID del torneo al que se invita
    team_id INT NOT NULL,                             -- ID del equipo invitado
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending', -- Estado de la invitación
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Fecha de creación
    FOREIGN KEY (tournament_id) REFERENCES tournaments(id) ON DELETE CASCADE, -- Relación con la tabla de torneos
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE -- Relación con la tabla de equipos
);
ALTER TABLE tournament_invitations
ADD CONSTRAINT unique_tournament_team UNIQUE (tournament_id, team_id);


select * from tournament_invitations;


CREATE TABLE referees (
    user_id INT PRIMARY KEY,                 -- ID del usuario (referee)
    license_number VARCHAR(255),             -- Número de licencia
    years_of_experience INT,                 -- Años de experiencia como árbitro
    matches_officiated INT,                  -- Cantidad de partidos arbitrados
    referee_category ENUM('professional', 'amateur', 'youth'), -- Categoría del árbitro
    status boolean,                       -- Disponibilidad para oficiar partidos
    contact_email VARCHAR(255),              -- Email de contacto
    contact_phone VARCHAR(20),               -- Teléfono de contacto
    FOREIGN KEY (user_id) REFERENCES users(id)
);
select * from referees;
ALTER TABLE referees
    CHANGE COLUMN years_of_experience start_date DATE;
ALTER TABLE referees
	ADD birthdate DATE;


CREATE TABLE coaches (
    user_id INT PRIMARY KEY,                -- ID del usuario (coach)
    years_of_experience INT,                -- Años de experiencia
    coaching_style VARCHAR(255),                    -- Estilo de entrenamiento 
    hierarchy_level ENUM('head_coach', 'assistant_coach'), -- Jerarquía
    contact_email VARCHAR(255),             -- Email de contacto
    contact_phone VARCHAR(20),              -- Teléfono de contacto
    FOREIGN KEY (user_id) REFERENCES users(id)
);
ALTER TABLE coaches
    CHANGE COLUMN years_of_experience start_date DATE;

ALTER TABLE coaches CHANGE hierarchy_level old_hierarchy_level ENUM('head_coach', 'assistant_coach');

-- Paso 2: Crear la nueva columna con el nuevo ENUM
ALTER TABLE coaches ADD COLUMN hierarchy_level ENUM('head coach', 'assistant coach');

ALTER TABLE coaches DROP COLUMN old_hierarchy_level;

select * from coaches;

select * from teams;

select * from users;

CREATE TABLE friendly_match_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,               -- ID del partido
    team_id INT,                         -- ID del equipo (opcional, si aplica)
    player_id INT,                       -- ID del jugador que participa en el evento
    event_type ENUM('goal', 'yellow card', 'red card', 'free kick', 'corner', 'foul', 'offside') NOT NULL, -- Tipo de evento
    minute INT,   -- Minuto en que ocurrió el evento
    FOREIGN KEY (match_id) REFERENCES friendlyMatches(id), -- SOlo para partidos amistosos??
    FOREIGN KEY (team_id) REFERENCES teams(id),
    FOREIGN KEY (player_id) REFERENCES players(user_id)
);
select * from friendly_match_events;

ALTER TABLE friendlyMatches
ADD possession_home DECIMAL(5,2) DEFAULT 0.00,
ADD possession_away DECIMAL(5,2) DEFAULT 0.00,
ADD avg_speed_home DECIMAL(5,2) DEFAULT 0.00,
ADD avg_speed_away DECIMAL(5,2) DEFAULT 0.00;

select * from friendlyMatches;
select * from friendly_match_events; 


select * from tournament_invitations;


CREATE TABLE leagueMatch (
    id INT AUTO_INCREMENT PRIMARY KEY,         -- Unique ID for each match
    home_team_id INT NOT NULL,                 -- ID of the home team
    away_team_id INT NOT NULL,                 -- ID of the away team
    matchDate DATE,                            -- Date of the match
    matchTime VARCHAR(255),                    -- Time of the match
    location VARCHAR(255),                     -- Match location
    score_home INT DEFAULT 0,                  -- Home team score
    score_away INT DEFAULT 0,                  -- Away team score
    tournament_id int not null,
	stage_id varchar(255) NOT NULL, 
    status ENUM('scheduled', 'in_progress', 'finished', 'cancelled') DEFAULT 'scheduled',  -- Match status
    winnerId INT,                              -- ID of the winning team
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- Creation timestamp
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Update timestamp
    FOREIGN KEY (home_team_id) REFERENCES teams(id),  -- Foreign key for home team
    FOREIGN KEY (away_team_id) REFERENCES teams(id),  -- Foreign key for away team
    foreign key (tournament_id) references tournaments(id),
    CHECK (winnerId IS NULL OR winnerId IN (home_team_id, away_team_id))  -- Ensure winnerId is either home or away team
);
drop table leagueMatch;
select * from leagueMatch;
SELECT * from leagueMatch where tournament_id = 15;

select * from teams;
CREATE TABLE league_match_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,               -- ID del partido
    team_id INT,                         -- ID del equipo (opcional, si aplica)
    player_id INT,                       -- ID del jugador que participa en el evento
    event_type ENUM('goal', 'yellow card', 'red card', 'free kick', 'corner', 'foul', 'offside') NOT NULL, -- Tipo de evento
    minute INT,   -- Minuto en que ocurrió el evento
    FOREIGN KEY (match_id) REFERENCES leagueMatch(id), -- SOlo para partidos amistosos??
    FOREIGN KEY (team_id) REFERENCES teams(id),
    FOREIGN KEY (player_id) REFERENCES players(user_id)
);



CREATE TABLE eliminationMatch (
    id INT AUTO_INCREMENT PRIMARY KEY,         -- Unique ID for each match
    home_team_id INT NOT NULL,                 -- ID of the home team
    away_team_id INT NOT NULL,                 -- ID of the away team
    matchDate DATE,                            -- Date of the match
    matchTime VARCHAR(255),                    -- Time of the match
    location VARCHAR(255),                     -- Match location
    score_home INT DEFAULT 0,                  -- Home team score
    score_away INT DEFAULT 0,                  -- Away team score
    status ENUM('scheduled', 'in_progress', 'finished', 'cancelled') DEFAULT 'scheduled',  -- Match status
    winnerId INT,                              -- ID of the winning team
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,  -- Creation timestamp
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Update timestamp
    FOREIGN KEY (home_team_id) REFERENCES teams(id),  -- Foreign key for home team
    FOREIGN KEY (away_team_id) REFERENCES teams(id),  -- Foreign key for away team
    CHECK (winnerId IS NULL OR winnerId IN (home_team_id, away_team_id))  -- Ensure winnerId is either home or away team
);

CREATE TABLE elimination_match_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id INT NOT NULL,               -- ID del partido
    team_id INT,                         -- ID del equipo (opcional, si aplica)
    player_id INT,                       -- ID del jugador que participa en el evento
    event_type ENUM('goal', 'yellow card', 'red card', 'free kick', 'corner', 'foul', 'offside') NOT NULL, -- Tipo de evento
    minute INT,   -- Minuto en que ocurrió el evento
    FOREIGN KEY (match_id) REFERENCES eliminationMatch(id), -- SOlo para partidos amistosos??
    FOREIGN KEY (team_id) REFERENCES teams(id),
    FOREIGN KEY (player_id) REFERENCES players(user_id)
);

select * from tournaments;
select * from tournament_invitations;
SELECT * FROM tournament_invitations WHERE tournament_id = 13 AND team_id = 8 AND status = 'accepted';
select * from teams;
select * from leagueMatch;
SELECT tm.id,tm.name from tournament_invitations, tournaments as t,teams as tm where tournament_id = 15 and t.id= tournament_id and tm.id = team_id;

select * from users;

SELECT *, t1.name as nameHome, t2.name as awayName from leagueMatch,teams as t1, teams as t2 where tournament_id = 13 and home_team_id = t1.id and away_team_id = t2.id; 

select * from leagueMatch;
select * from teams;
select * from coaches;

select fm.*,t1.name as HomeName, t2.name as AwayName, t1.coach_id as CoachHome, t2.coach_id as CoachAwy,t1.owner_id   from friendlyMatches fm, teams as t1, teams as t2 where fm.id = 1 and home_team_id = t1.id and away_team_id = t2.id;

select * from players;
select * from teams;

select * from tournament_invitations;
select * from team_invitations;

select * from team_invitations, players, users as u where team_id =7 and status = 'accepted' and player_id = user_id and user_id = u.id;


select * from friendly_match_events;

select * from friendlyMatches;

select event_type, minute, teams.name as TeamName, users.name as PlayerName from friendly_match_events, teams,users where match_id = 13 and team_id = teams.id and player_id = users.id;

select * from tournament_invitations;
select * from friendlyMatches;
select * from leagueMatch;
select * from tournaments;
select * from leagueMatch;
SELECT * from tournaments_stage;
select * from users;
select * from teams;

ALTER TABLE leagueMatch
ADD possession_home DECIMAL(5,2) DEFAULT 0.00,
ADD possession_away DECIMAL(5,2) DEFAULT 0.00,
ADD avg_speed_home DECIMAL(5,2) DEFAULT 0.00,
ADD avg_speed_away DECIMAL(5,2) DEFAULT 0.00,
ADD stream_id varchar(255) null;

alter table leagueMatch
	add creator int;

select * from league_match_events;
select * from teams;
select * from eliminationMatch;

ALTER TABLE eliminationMatch
ADD possession_home DECIMAL(5,2) DEFAULT 0.00,
ADD possession_away DECIMAL(5,2) DEFAULT 0.00,
ADD avg_speed_home DECIMAL(5,2) DEFAULT 0.00,
ADD avg_speed_away DECIMAL(5,2) DEFAULT 0.00,
ADD stream_id varchar(255) null;

alter table tournament_id
	add creator int;
    
alter table eliminationMatch
add tournament_id int;


select *  from coaches;

-- An 39 Sm 40 Slot 41 Nuri 42  Unai 44 
