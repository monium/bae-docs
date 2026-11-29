window.GAME_DATA = {
  id: "bankops",
  title: "BankOps",
  subtitle: "Decisiones de transacciones, bloqueos, integridad y seguridad.",
  ra: "RA4 · RA2",
  rounds: [
    { question: "¿Qué hace ROLLBACK?", options: ["Deshace la transacción", "Confirma los cambios", "Crea un savepoint", "Borra la tabla"], answer: 0, explain: "Vuelve al estado anterior." },
    { question: "¿Qué propiedad ACID garantiza todo o nada?", options: ["Atomicidad", "Consistencia", "Aislamiento", "Durabilidad"], answer: 0, explain: "Atomicidad agrupa las operaciones." },
    { question: "¿Qué nivel evita lecturas no repetibles?", options: ["REPEATABLE READ", "READ UNCOMMITTED", "READ COMMITTED", "Ninguno"], answer: 0, explain: "Mantiene estable la lectura." },
    { question: "¿Qué es un deadlock?", options: ["Dos transacciones se bloquean mutuamente", "Una consulta lenta", "Un índice roto", "Un trigger recursivo"], answer: 0, explain: "Cada una espera un recurso de la otra." },
    { question: "¿Qué comando confirma una transacción?", options: ["COMMIT", "ROLLBACK", "BEGIN", "SAVEPOINT"], answer: 0, explain: "COMMIT guarda los cambios." },
    { question: "¿Qué privilegio permite leer?", options: ["SELECT", "INSERT", "UPDATE", "DELETE"], answer: 0, explain: "SELECT permite consultar." },
    { question: "¿Qué principio limita los permisos?", options: ["Mínimo privilegio", "Máximo rendimiento", "Redundancia", "Normalización"], answer: 0, explain: "Cada rol solo tiene lo necesario." },
    { question: "¿Qué SGBD permite probar DCL y bloqueos de fila?", options: ["PostgreSQL", "SQLite", "CSV", "Redis"], answer: 0, explain: "SQLite no tiene usuarios ni bloqueos de fila." }
  ]
};
