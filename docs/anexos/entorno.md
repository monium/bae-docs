---
icon: lucide/terminal
---

# Entorno de trabajo

## SQLite

SQLite viene instalado en macOS y en muchas distribuciones Linux. Comprueba:

```bash
sqlite3 --version
```

Abrir la base de InverBank:

```bash
sqlite3 docs/assets/db/inverbank.sqlite
```

```text
.tables
.schema clientes
.headers on
.mode column
SELECT * FROM clientes LIMIT 5;
.quit
```

Si no está instalado:

=== "Debian / Ubuntu"

    ```bash
    sudo apt install sqlite3
    ```

=== "macOS"

    ```bash
    brew install sqlite
    ```

## PostgreSQL

### Con Docker

```bash
docker run -d \
  --name inverbank-pg \
  -e POSTGRES_PASSWORD=inverbank \
  -e POSTGRES_DB=inverbank \
  -p 5432:5432 \
  postgres:16
```

```bash
psql -h localhost -U postgres -d inverbank
```

### Instalación local

Descarga PostgreSQL desde [postgresql.org](https://www.postgresql.org/download/) o usa el gestor de paquetes de tu sistema.

## DBeaver

[DBeaver](https://dbeaver.io/) es un cliente universal gratuito. Pasos:

1. Descarga e instala DBeaver Community.
2. **Nueva conexión** → SQLite → selecciona `docs/assets/db/inverbank.sqlite`.
3. **Nueva conexión** → PostgreSQL → host `localhost`, puerto `5432`, base `inverbank`.
4. Ejecuta SQL con `Ctrl+Enter` (o `Cmd+Enter` en macOS).

## MongoDB

### Con Docker

```bash
docker run -d --name inverbank-mongo -p 27017:27017 mongo:7
mongosh mongodb://localhost:27017
```

### Atlas

1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Crea un clúster gratuito.
3. Añade un usuario y tu IP.
4. Conecta con `mongosh "mongodb+srv://..."`.

## Comandos útiles

| Herramienta | Comando |
|---|---|
| SQLite | `sqlite3 archivo.db` |
| PostgreSQL | `psql -h localhost -U postgres -d inverbank` |
| MongoDB | `mongosh mongodb://localhost:27017` |
| Docker | `docker ps`, `docker logs`, `docker stop` |

!!! warning "Contraseñas"
    No guardes contraseñas reales en el repositorio. Usa variables de entorno o un fichero `.env` ignorado por Git.
