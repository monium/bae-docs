window.GAME_DATA = {
  id: "sql-quest-inverbank",
  title: "SQL Quest · InverBank",
  subtitle: "Filtra, ordena, agrega y une tablas para resolver la misión.",
  ra: "RA3",
  rounds: [
    { question: "¿Qué cláusula filtra filas?", options: ["WHERE", "HAVING", "ORDER BY", "LIMIT"], answer: 0, explain: "WHERE filtra antes de agrupar." },
    { question: "¿Cómo se comprueba un NULL?", options: ["IS NULL", "= NULL", "<> NULL", "NULL()"], answer: 0, explain: "NULL no se compara con =." },
    { question: "¿Qué devuelve INNER JOIN?", options: ["Solo filas con pareja en ambas tablas", "Todas las filas de la izquierda", "Todas las filas de ambas", "Ninguna"], answer: 0, explain: "Exige coincidencia." },
    { question: "¿Qué join conserva clientes sin cuenta?", options: ["LEFT JOIN desde clientes", "INNER JOIN", "CROSS JOIN", "RIGHT JOIN desde cuentas"], answer: 0, explain: "LEFT JOIN conserva el lado izquierdo." },
    { question: "¿Qué función cuenta filas?", options: ["COUNT(*)", "SUM", "AVG", "MAX"], answer: 0, explain: "COUNT(*) cuenta todas las filas." },
    { question: "¿Qué cláusula filtra grupos?", options: ["HAVING", "WHERE", "ORDER BY", "LIMIT"], answer: 0, explain: "HAVING se aplica tras GROUP BY." },
    { question: "¿Qué operador busca un patrón?", options: ["LIKE", "IN", "BETWEEN", "EXISTS"], answer: 0, explain: "LIKE usa % y _." },
    { question: "¿Qué consulta ordena de mayor a menor saldo?", options: ["ORDER BY saldo DESC", "ORDER BY saldo ASC", "GROUP BY saldo", "LIMIT saldo"], answer: 0, explain: "DESC ordena descendente." }
  ]
};
