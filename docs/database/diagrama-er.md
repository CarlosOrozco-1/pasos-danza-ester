# 📊 Diagrama Entidad-Relación - Base de Datos SQLite

## Descripción
Este diagrama representa la estructura de la base de datos SQLite para la aplicación de Pasos de Danza. Al ser un proyecto de tamaño moderado, utilizamos una sola tabla principal con campos esenciales.

## Entidades y Atributos

### Tabla: `pasos`

| Campo | Tipo | Constraints | Descripción |
|-------|------|-------------|-------------|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | Identificador único del paso |
| `nombre` | TEXT | NOT NULL | Nombre descriptivo del paso de danza |
| `embedCode` | TEXT | NOT NULL | Código iframe de YouTube embebido |
| `fecha` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de creación del registro |
| `fechaActualizacion` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de última modificación |

## Relaciones

- **Autónoma**: La tabla `pasos` es independiente (no hay relaciones FK en esta versión simple)
- **Uso**: Un solo conjunto de datos para todos los pasos de danza

## SQL Schema

```sql
CREATE TABLE IF NOT EXISTS pasos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  embedCode TEXT NOT NULL,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  fechaActualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Índices Recomendados

```sql
-- Índice para búsquedas por nombre (si se implementa búsqueda)
CREATE INDEX idx_pasos_nombre ON nombre(nombre);
```

## Gestión de Migraciones

Para SQLite, las migraciones se manejan típicamente mediante:
1. `ALTER TABLE` statements cuando es necesario
2. Recreación de la base de datos para cambios mayores
3. Versionado manual del schema (`v1.0`, `v2.0`, etc.)