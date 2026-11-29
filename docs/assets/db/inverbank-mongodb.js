// InverBank · datos de ejemplo para MongoDB
// Uso: mongosh mongodb://localhost:27017/inverbank_nosql docs/assets/db/inverbank-mongodb.js

db = db.getSiblingDB("inverbank_nosql");

db.productos.drop();
db.clientes.drop();
db.noticias.drop();
db.cotizaciones.drop();

db.productos.insertMany([
  {
    nombre: "Indexa RV Global",
    tipo: "fondo_indexado",
    riesgo: 5,
    gestora: "Indexa Capital",
    atributos: { benchmark: "MSCI World", gestion: "indexada" },
    etiquetas: ["global", "renta variable", "indexado"]
  },
  {
    nombre: "Fidelity Global Focus",
    tipo: "fondo_activo",
    riesgo: 6,
    gestora: "Fidelity",
    atributos: { benchmark: "MSCI World", gestion: "activa" },
    etiquetas: ["global", "gestión activa"]
  },
  {
    nombre: "iShares Core MSCI World",
    tipo: "etf",
    riesgo: 5,
    gestora: "BlackRock",
    atributos: { indice: "MSCI World", replicacion: "física" },
    etiquetas: ["etf", "global"]
  },
  {
    nombre: "Bitcoin",
    tipo: "cripto",
    riesgo: 7,
    gestora: "Bit2Me",
    atributos: { red: "Bitcoin", capitalizacion: "alta" },
    etiquetas: ["cripto", "volátil"]
  },
  {
    nombre: "Oro físico",
    tipo: "metal",
    riesgo: 4,
    atributos: { metal: "oro", unidad: "onza" },
    etiquetas: ["refugio", "metal"]
  },
  {
    nombre: "Cuenta Remunerada 12M",
    tipo: "cuenta_remunerada",
    riesgo: 1,
    atributos: { tin: 0.025, plazo_meses: 12 },
    etiquetas: ["ahorro", "liquidez"]
  }
]);

db.clientes.insertMany([
  {
    nombre: "Ana García",
    perfil: "moderado",
    favoritos: [
      { producto: "Indexa RV Global", desde: "2024-01-10" },
      { producto: "Oro físico", desde: "2024-06-01" }
    ]
  },
  {
    nombre: "Luis Martín",
    perfil: "conservador",
    favoritos: [{ producto: "Cuenta Remunerada 12M", desde: "2024-02-01" }]
  },
  {
    nombre: "Marta Sánchez",
    perfil: "agresivo",
    favoritos: [
      { producto: "Bitcoin", desde: "2024-03-15" },
      { producto: "iShares Core MSCI World", desde: "2024-04-01" }
    ]
  }
]);

db.noticias.insertMany([
  { titulo: "Los fondos indexados superan a la gestión activa en 2024", fecha: "2025-01-15", etiquetas: ["fondos", "indexación"], resumen: "El flujo hacia fondos indexados vuelve a marcar récord." },
  { titulo: "El oro recupera atractivo como refugio", fecha: "2025-02-10", etiquetas: ["oro", "mercados"], resumen: "La incertidumbre impulsa la demanda de metales preciosos." },
  { titulo: "Bitcoin y la volatilidad regulatoria", fecha: "2025-03-05", etiquetas: ["cripto", "regulación"], resumen: "Las criptomonedas siguen siendo un activo de alto riesgo." }
]);

db.cotizaciones.insertMany([
  { id_producto: 1, fecha: "2025-01-31", precio: 111.20, moneda: "EUR" },
  { id_producto: 1, fecha: "2025-02-28", precio: 112.50, moneda: "EUR" },
  { id_producto: 1, fecha: "2025-03-31", precio: 113.80, moneda: "EUR" },
  { id_producto: 4, fecha: "2025-03-31", precio: 49800.00, moneda: "EUR" },
  { id_producto: 5, fecha: "2025-03-31", precio: 1920.00, moneda: "EUR" }
]);

print("InverBank NoSQL cargado: productos, clientes, noticias y cotizaciones.");
