window.GAME_DATA = {
  id: "modelabank",
  title: "ModelaBank",
  subtitle: "Entidades, relaciones, cardinalidades y normalización de InverBank.",
  ra: "RA6",
  rounds: [
    { question: "¿Qué representa una entidad?", options: ["Un objeto con existencia propia", "Una fila física", "Un índice", "Una vista"], answer: 0, explain: "Cliente, cuenta o producto son entidades." },
    { question: "En una relación 1:N, ¿dónde va la FK?", options: ["En el lado N", "En el lado 1", "En una tabla intermedia", "En ambos lados"], answer: 0, explain: "El lado N puede repetir la referencia." },
    { question: "¿Cómo se transforma una relación N:M?", options: ["Con una tabla intermedia", "Con una FK en un lado", "Con un atributo multivaluado", "No se transforma"], answer: 0, explain: "La tabla intermedia tiene PK compuesta." },
    { question: "¿Qué es una entidad débil?", options: ["La que depende de otra para identificarse", "La que no tiene atributos", "La que tiene muchas filas", "La que no se relaciona"], answer: 0, explain: "Cotización depende de producto." },
    { question: "¿Qué elimina la 1FN?", options: ["Valores multivaluados", "Dependencias transitivas", "Claves ajenas", "Índices"], answer: 0, explain: "Cada celda debe ser atómica." },
    { question: "¿Qué elimina la 3FN?", options: ["Dependencias transitivas", "Valores atómicos", "Claves candidatas", "Vistas"], answer: 0, explain: "Los atributos no clave no dependen de otros no clave." },
    { question: "¿Qué estrategia usa InverBank para los productos?", options: ["Tabla general y subtipos", "Solo tabla única", "Solo tablas por subtipo", "Sin especialización"], answer: 0, explain: "Producto general y subtipos 1:1." },
    { question: "¿Qué regla no cabe en un CHECK simple?", options: ["El límite de riesgo de una cartera", "Que el riesgo esté entre 1 y 7", "Que el saldo no sea negativo", "Que el email sea único"], answer: 0, explain: "Requiere consultar varias filas o tablas." }
  ]
};
