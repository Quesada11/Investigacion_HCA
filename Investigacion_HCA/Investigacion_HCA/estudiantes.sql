CREATE TABLE estudiantes (
    id INT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
);

INSERT INTO estudiantes (id, nombre, apellido, email) VALUES
(1, 'Ana', 'Pérez', 'ana.perez@gmail.com'),
(2, 'Luis', 'García', 'luis.garcia@gmail.com');
