---
icon: lucide/leaf
---

# Chuleta MongoDB

## Conexión

```bash
mongosh mongodb://localhost:27017
mongosh "mongodb+srv://usuario:clave@cluster.mongodb.net/inverbank"
```

## Bases y colecciones

```javascript
show dbs
use inverbank_nosql
db.createCollection("productos")
show collections
db.productos.drop()
```

## CRUD

```javascript
db.productos.insertOne({ nombre: "Indexa RV Global", tipo: "fondo_indexado", riesgo: 5 })
db.productos.insertMany([{ nombre: "Bitcoin", tipo: "cripto" }, { nombre: "Oro", tipo: "metal" }])

db.productos.find()
db.productos.find({ tipo: "cripto" })
db.productos.find({ riesgo: { $gte: 5 } }, { nombre: 1, riesgo: 1, _id: 0 })
db.productos.findOne({ nombre: "Bitcoin" })

db.productos.updateOne({ nombre: "Bitcoin" }, { $set: { riesgo: 7 } })
db.productos.updateMany({ tipo: "cripto" }, { $inc: { riesgo: 1 } })
db.productos.replaceOne({ nombre: "Oro" }, { nombre: "Oro físico", tipo: "metal", riesgo: 4 })

db.productos.deleteOne({ nombre: "Bitcoin" })
db.productos.deleteMany({ tipo: "cripto" })
```

## Operadores

```javascript
$eq $ne $gt $gte $lt $lte
$in $nin $exists $regex
$and $or $not $nor
$set $unset $inc $push $pull $addToSet
```

## Arrays y objetos

```javascript
db.clientes.find({ "direccion.ciudad": "Santa Cruz" })
db.clientes.find({ etiquetas: "global" })
db.clientes.updateOne({ nombre: "Ana" }, { $push: { favoritos: "Oro" } })
db.clientes.updateOne({ nombre: "Ana" }, { $pull: { favoritos: "Oro" } })
```

## Aggregation

```javascript
db.productos.aggregate([
  { $match: { riesgo: { $gte: 4 } } },
  { $group: { _id: "$tipo", total: { $sum: 1 }, media: { $avg: "$riesgo" } } },
  { $sort: { total: -1 } },
  { $limit: 5 }
])
```

Etapas: `$match`, `$project`, `$group`, `$sort`, `$limit`, `$skip`, `$lookup`, `$unwind`, `$set`, `$count`, `$out`.

## Índices

```javascript
db.productos.createIndex({ tipo: 1 })
db.productos.createIndex({ nombre: "text" })
db.productos.createIndex({ tipo: 1, riesgo: -1 })
db.productos.getIndexes()
db.productos.dropIndex("tipo_1")
db.productos.find({ tipo: "etf" }).explain("executionStats")
```

## Copias

```bash
mongodump --db inverbank_nosql --out backup/
mongorestore --db inverbank_nosql backup/inverbank_nosql
```
