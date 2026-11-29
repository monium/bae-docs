window.GAME_DATA = {
  id: "nosql-island",
  title: "NoSQL Island",
  subtitle: "Elige el modelo, entiende CAP y resuelve consultas documentales.",
  ra: "RA7",
  rounds: [
    { question: "¿Qué prioriza un sistema AP?", options: ["Disponibilidad y tolerancia a particiones", "Consistencia y disponibilidad", "Solo consistencia", "Solo latencia"], answer: 0, explain: "AP prioriza disponibilidad." },
    { question: "¿Qué significa BASE?", options: ["Disponibilidad básica y consistencia eventual", "Atomicidad y durabilidad", "Bloqueo y aislamiento", "Búsqueda y análisis"], answer: 0, explain: "BASE relaja ACID." },
    { question: "¿Qué modelo usa MongoDB?", options: ["Documental", "Clave-valor", "Grafos", "Columnar"], answer: 0, explain: "MongoDB guarda documentos BSON." },
    { question: "¿Qué modelo encaja para fraude y relaciones?", options: ["Grafos", "Documental", "Clave-valor", "Columnar"], answer: 0, explain: "Los grafos modelan relaciones complejas." },
    { question: "¿Qué técnica reparte datos por clave?", options: ["Sharding", "Replicación", "Normalización", "Indexación"], answer: 0, explain: "Sharding particiona los datos." },
    { question: "¿Qué campo identifica un documento?", options: ["_id", "id", "nombre", "clave"], answer: 0, explain: "_id es único en la colección." },
    { question: "¿Qué etapa agrupa en aggregation?", options: ["$group", "$match", "$sort", "$project"], answer: 0, explain: "$group agrupa documentos." },
    { question: "¿Cuándo conviene embeber datos?", options: ["Cuando se leen y cambian juntos", "Cuando son compartidos y grandes", "Siempre", "Nunca"], answer: 0, explain: "Embeber reduce lecturas y mantiene cohesión." }
  ]
};
