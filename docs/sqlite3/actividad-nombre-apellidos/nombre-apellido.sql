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

SELECT tabla_nombre.id AS id, tabla_nombre.nombre AS nombre, tabla_apellido.apellido AS apellido FROM tabla_nombre INNER JOIN tabla_apellido ON tabla_nombre.id = tabla_apellido.id;

-- Con esto conseguimos mostrar solo las filas en las que coincide el id con el nombre y el apellido.