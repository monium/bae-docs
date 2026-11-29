window.GAME_DATA = {
  id: "plsql-dungeon",
  title: "PL/SQL Dungeon",
  subtitle: "Procedimientos, funciones, control de flujo, triggers y excepciones.",
  ra: "RA5",
  rounds: [
    { question: "¿Qué lenguaje procedural usa PostgreSQL?", options: ["PL/pgSQL", "PL/SQL", "T-SQL", "JavaScript"], answer: 0, explain: "PL/pgSQL es el lenguaje de PostgreSQL." },
    { question: "¿Qué sentencia invoca un procedimiento?", options: ["CALL", "SELECT", "EXECUTE", "RUN"], answer: 0, explain: "CALL ejecuta procedimientos." },
    { question: "¿Qué devuelve una función?", options: ["Un valor o una tabla", "Nada", "Solo un mensaje", "Un trigger"], answer: 0, explain: "Las funciones se usan en expresiones." },
    { question: "¿Qué estructura repite mientras se cumpla una condición?", options: ["WHILE", "IF", "CASE", "RETURN"], answer: 0, explain: "WHILE repite mientras sea verdadero." },
    { question: "¿Qué comando lanza un error propio?", options: ["RAISE EXCEPTION", "PRINT", "THROW", "ERROR"], answer: 0, explain: "RAISE EXCEPTION permite mensaje y ERRCODE." },
    { question: "¿Qué variable contiene la fila nueva en un trigger?", options: ["NEW", "OLD", "TG_OP", "FOUND"], answer: 0, explain: "NEW contiene los valores nuevos." },
    { question: "¿Qué instrucción abre un cursor?", options: ["OPEN", "FETCH", "CLOSE", "DECLARE"], answer: 0, explain: "OPEN prepara el cursor." },
    { question: "¿Qué excepción aparece si SELECT INTO no devuelve filas?", options: ["NO_DATA_FOUND", "TOO_MANY_ROWS", "DIVISION_BY_ZERO", "OTHERS"], answer: 0, explain: "NO_DATA_FOUND indica ausencia de filas." }
  ]
};
