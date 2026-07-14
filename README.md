# Order Tracker – Sistema de seguimiento de órdenes

Aplicación web para el seguimiento de órdenes/pedidos de un negocio de servicios
(ej. lavandería, taller, mensajería). Construida con **Node.js + Express + Sequelize (SQLite) + EJS**,
siguiendo el patrón **MVC** (Modelos, Controladores, Vistas) con migraciones y seeders.

Este repositorio da continuidad a la **Evidencia 1** (modelado de base de datos) y corresponde
a la **Evidencia 2**: codificación de la parte lógica del proyecto.

## Stack técnico

| Capa                 | Tecnología                          |
|----------------------|--------------------------------------|
| Backend / servidor   | Node.js, Express                     |
| ORM / Migraciones    | Sequelize + Sequelize-CLI            |
| Base de datos        | SQLite (archivo `database.sqlite3`)  |
| Vistas               | EJS (sin diseño, HTML básico)        |
| Autenticación        | express-session + bcryptjs           |
| Subida de archivos   | multer (fotos de evidencia)          |

## Estructura del proyecto

```
order-tracker/
├── config/config.js         # Configuración de la base de datos (sequelize-cli)
├── models/                  # Modelos y relaciones (Role, Department, User, Order)
├── migrations/               # Migraciones (llaves primarias y foráneas)
├── seeders/                  # Datos de prueba
├── controllers/               # Lógica de negocio (auth, home, dashboard, users, orders)
├── middlewares/               # auth.js (rutas protegidas) y upload.js (multer)
├── routes/index.js            # Definición de rutas
├── views/                     # Vistas EJS (públicas y protegidas)
├── public/uploads/orders/     # Fotos de evidencia subidas
├── app.js / server.js         # Bootstrap de la aplicación
```

## Modelo de datos (resumen de relaciones)

- **Role** `hasMany` **User**
- **Department** `hasMany` **User** y `hasMany` **Order**
- **User** `belongsTo` **Role**, `belongsTo` **Department**, `hasMany` **Order** (como creador)
- **Order** `belongsTo` **Department**, `belongsTo` **User** (createdBy)
- `Order` usa **`paranoid: true`** en Sequelize para implementar **borrado lógico** (columna `deletedAt`),
  lo que permite "archivar" una orden sin eliminarla físicamente, y **restaurarla** después.

## Funcionalidad implementada

### Público (sin registro)
- **Home** con formulario de búsqueda por número de factura.
  - Si el estado es **entregado** → muestra la foto de evidencia de entrega.
  - Si el estado es **en proceso** → muestra el nombre del proceso y la fecha.
  - Si el estado es **en ruta** → muestra la foto de evidencia en ruta.

### Usuarios registrados (rutas protegidas con middleware de sesión)
- **Dashboard** con estadísticas y enlaces a las secciones.
- **Usuarios**
  - Listado general (activos e inactivos).
  - Creación, asignando **rol** y/o **departamento**.
  - Edición de datos básicos, cambio de departamento o de **estado a inactivo**.
- **Órdenes**
  - Listado general, ordenado de la más reciente a la más antigua.
  - Creación de orden.
  - Actualización de datos generales.
  - Cambio de estado (`pendiente` → `en_proceso` → `en_ruta` → `entregado`):
    - Si el nuevo estado es **en ruta**, permite adjuntar foto de evidencia.
    - Si el nuevo estado es **entregado**, permite adjuntar foto de evidencia.
    - Si el nuevo estado es **en proceso**, permite indicar nombre del proceso y fecha.
  - Ver detalle de una orden.
  - **Eliminar (borrado lógico / archivar)** una orden.
  - **Órdenes archivadas**: listado de órdenes archivadas con opción de **restaurar**.

## Cómo correr el proyecto (migrar y poblar)

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar migraciones (crea las tablas con sus PK/FK)
npx sequelize-cli db:migrate

# 3. Ejecutar seeders (puebla la base de datos con datos de prueba)
npx sequelize-cli db:seed:all

# 4. Levantar el servidor
node server.js
# La app corre en http://localhost:3000
```

### Usuario de prueba (login)
```
Correo:      admin@tienda.com
Contraseña:  password123
```
(También existen los usuarios `rosa@tienda.com`, `pedro@tienda.com` y `exempleado@tienda.com`
—este último con estado **inactivo**— todos con la misma contraseña.)

### Facturas de prueba para la búsqueda pública
| Factura | Estado      |
|---------|-------------|
| F-0001  | Pendiente   |
| F-0002  | En proceso  |
| F-0003  | En ruta     |
| F-0004  | Entregado   |
| F-0005  | Archivada (no aparece en búsqueda pública) |

## Historial de cambios

### Evidencia 2 (actual)
- Se agregaron los modelos `Role`, `Department`, `User` y `Order`, con sus relaciones (`belongsTo` / `hasMany`).
- Se crearon las migraciones respetando llaves primarias y foráneas.
- Se crearon los controladores: `authController`, `homeController`, `dashboardController`,
  `userController`, `orderController`.
- Se agregaron seeders para poblar roles, departamentos, usuarios y órdenes de prueba.
- Se implementaron las vistas básicas públicas y protegidas (dashboard, usuarios, órdenes).
- Se implementó autenticación con sesiones y middleware de protección de rutas.
- Se implementó borrado lógico (archivado) y restauración de órdenes.
- Se implementó subida de fotos de evidencia para los estados "en ruta" y "entregado".

### Evidencia 1
- Diseño inicial de la base de datos y planteamiento de entidades.
