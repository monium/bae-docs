<<<<<<< HEAD
CREATE TABLE tabla_nombre (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL
);

INSERT INTO tabla_nombre (id, nombre) VALUES (1, "Rosa"),(2, "Carla"),(3, "Pedro"),(5,"María Jesús");

CREATE TABLE tabla_apellido (
    id INTEGER PRIMARY KEY,
    apellido TEXT NOT NULL
);

INSERT INTO tabla_apellido (id, apellido) VALUES (1, "Morales"),(2, "Perez"),(4, "Diaz"),(5, "Mosquera");
=======
CREATE TABLE nombre (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);

INSERT INTO nombre (id, nombre) VALUES (1, "Rosa"), (2, "Carla"), (3, "Pedro");

CREATE TABLE apellido (id INTEGER PRIMARY KEY, apellido TEXT NOT NULL);

INSERT INTO apellido (id, apellido) VALUES (1, "Morales"), (2, "Perez"), (4,"Diaz");
>>>>>>> 8e09b1f384d134e7b7c99cb3265e99ec550d515f

SELECT tabla_nombre.id AS id, tabla_nombre.nombre AS nombre, tabla_apellido.apellido AS apellido FROM tabla_nombre INNER JOIN tabla_apellido ON tabla_nombre.id = tabla_apellido.id;

-- Con esto conseguimos mostrar solo las filas en las que coincide el id con el nombre y el apellido.