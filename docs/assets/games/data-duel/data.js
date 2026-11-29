window.GAME_DATA = {
  id: "data-duel",
  title: "Data Duel",
  subtitle: "Ronda rápida de fundamentos: datos, ficheros, SGBD, RGPD y Big Data.",
  ra: "RA1",
  rounds: [
    { question: "¿Qué es un dato?", options: ["Un hecho registrado", "Una decisión", "Una tabla", "Un índice"], answer: 0, explain: "El dato es la materia prima; la información surge al interpretarlo." },
    { question: "¿Qué aporta un SGBD frente a un fichero plano?", options: ["Integridad, concurrencia y seguridad", "Más hojas de cálculo", "Menos usuarios", "Datos sin estructura"], answer: 0, explain: "El SGBD centraliza el control y garantiza reglas." },
    { question: "¿Qué nivel ANSI/SPARC contiene las vistas de usuario?", options: ["Externo", "Conceptual", "Interno", "Físico"], answer: 0, explain: "El nivel externo es la vista particular." },
    { question: "¿Qué técnica reparte filas entre nodos?", options: ["Fragmentación horizontal", "Fragmentación vertical", "Replicación", "Normalización"], answer: 0, explain: "La horizontal reparte filas; la vertical, columnas." },
    { question: "¿Qué norma protege los datos personales en la UE?", options: ["RGPD", "ISO 9001", "SQL-92", "WCAG"], answer: 0, explain: "El RGPD regula el tratamiento de datos personales." },
    { question: "¿Qué significa la A de ACID?", options: ["Atomicidad", "Agregación", "Aislamiento", "Archivo"], answer: 0, explain: "Atomicidad: todo o nada." },
    { question: "¿Qué modelo usarías para noticias con estructura variable?", options: ["Documental", "Jerárquico", "Relacional puro", "Columnar"], answer: 0, explain: "Los documentos permiten esquemas flexibles." },
    { question: "¿Qué es un data warehouse?", options: ["Un almacén modelado para análisis", "Un fichero CSV", "Un índice B-tree", "Una réplica de escritura"], answer: 0, explain: "Se usa para reporting y OLAP." }
  ]
};
