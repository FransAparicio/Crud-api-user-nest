<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="90" alt="NestJS" />
</p>

<h1 align="center">BootService</h1>

<p align="center">
  CRUD de usuarios con NestJS, TypeORM y PostgreSQL, más un panel web
  administrativo en HTML, Tailwind CSS y JavaScript Vanilla.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeORM-ORM-FE0803?logo=typeorm&logoColor=white" alt="TypeORM" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white" alt="Vitest" />
</p>

---

## 1. Descripción

**BootService** (repositorio `crud-api-user-nest`) es una aplicación
cliente-servidor compuesta por dos piezas que viven en el mismo
repositorio:

- Un **backend** desarrollado con **NestJS** que expone una API REST para
  gestionar **usuarios** y **productos**, usando **TypeORM** como ORM y
  **PostgreSQL** como base de datos.
- Un **panel administrativo** en un único archivo `index.html`, construido
  con **Tailwind CSS** (CDN), **SweetAlert2** (CDN) y **JavaScript
  Vanilla**, que consume la API mediante `fetch()`.

El backend está organizado por módulos: `AppModule` configura TypeORM y los
módulos de la aplicación, mientras que `UsuarioModule` y `ProductoModule`
agrupan cada uno su controlador, su servicio y su entidad.

### Objetivos principales

- Exponer un CRUD REST de usuarios y productos mediante módulos,
  controladores y servicios de NestJS.
- Persistir los datos en PostgreSQL con entidades y repositorios de
  TypeORM.
- Documentar y probar los endpoints con Swagger.
- Ofrecer un panel web responsive con ABM (alta, baja y modificación) de
  ambas entidades.
- Mantener el frontend desacoplado del backend, comunicados por HTTP/JSON.

## 2. Tecnologías utilizadas

| Tecnología | Uso |
| --- | --- |
| **Node.js** (>= 20.19) | Entorno de ejecución del backend. |
| **TypeScript** | Lenguaje del backend (ESM, `module: nodenext`). |
| **NestJS 12** | Framework de la API REST y organización por módulos. |
| **TypeORM** | Mapeo de entidades y acceso a PostgreSQL. |
| **PostgreSQL** | Motor de base de datos relacional. |
| **`@nestjs/swagger`** | Documentación interactiva de los endpoints. |
| **HTML5** | Estructura del panel administrativo. |
| **Tailwind CSS** | Estilos y diseño responsive del panel. |
| **JavaScript Vanilla** | Lógica del frontend y consumo de la API con `fetch`. |
| **SweetAlert2** | Alertas, confirmaciones y notificaciones. |
| **Vitest 4** | Pruebas unitarias y end-to-end. |
| **oxlint / Prettier** | Linting y formateo del código. |
| **Git** | Control de versiones. |

> Tailwind CSS y SweetAlert2 se cargan desde CDN dentro de `index.html`,
> por lo que el frontend no requiere compilación.

## 3. Estructura del proyecto

El backend está en la raíz del repositorio y el frontend es el archivo
`index.html` de esa misma raíz. No existen carpetas `backend/` ni
`frontend/` separadas.

```text
crud-api-user-nest/
├── src/
│   ├── app.controller.ts        # GET / → "Hello World!"
│   ├── app.controller.spec.ts   # Prueba unitaria del controlador raíz
│   ├── app.module.ts            # Configuración de TypeORM y módulos
│   ├── app.service.ts
│   ├── main.ts                  # CORS, Swagger y arranque del servidor
│   ├── usuario/
│   │   ├── entities/
│   │   │   └── usuario.entity.ts    # Entidad Usuario (tabla "usuarios")
│   │   ├── usuario.controller.ts    # Rutas /usuario
│   │   ├── usuario.module.ts
│   │   └── usuario.service.ts       # Lógica con el repositorio
│   └── producto/
│       ├── entities/
│       │   └── producto.entity.ts   # Entidad Producto (tabla "productos")
│       ├── producto.controller.ts   # Rutas /producto
│       ├── producto.module.ts
│       ├── producto.service.ts      # ABM con validación de existencia
│       └── producto.service.spec.ts # Pruebas unitarias del servicio
│   └── categoria/
│       ├── dto/
│       │   ├── create-categoria.dto.ts  # Reglas de validación del alta
│       │   ├── create-categoria.dto.spec.ts
│       │   └── update-categoria.dto.ts  # PartialType sobre el DTO de alta
│       ├── entities/
│       │   └── categoria.entity.ts  # Entidad Categoria (tabla "categorias")
│       ├── categoria.controller.ts  # Rutas /categoria
│       ├── categoria.module.ts
│       ├── categoria.service.ts     # ABM con 404 y traducción de errores
│       ├── categoria.service.spec.ts
│       └── categoria.controller.spec.ts
├── test/
│   └── app.e2e-spec.ts          # Prueba end-to-end (requiere PostgreSQL)
├── pruebas/
│   └── usuario.rest             # Peticiones de ejemplo (REST Client)
├── index.html                   # Panel administrativo (frontend)
├── nest-cli.json
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── vitest.config.e2e.ts
├── .oxlintrc.json
├── .prettierrc
└── README.md
```

### Flujo de comunicación

```text
┌──────────────────────────────────┐
│        Panel BootService         │
│ index.html · Tailwind · JS       │
│        SweetAlert2               │
└────────────────┬─────────────────┘
                 │ HTTP / JSON (fetch)
                 ▼
┌──────────────────────────────────┐
│           API REST               │
│             NestJS               │
│  UsuarioController / Service     │
│  ProductoController / Service    │
│  CategoriaController / Service   │
│         Swagger en /docs         │
└────────────────┬─────────────────┘
                 │ TypeORM
                 ▼
┌──────────────────────────────────┐
│           PostgreSQL             │
│  base: bd_crud_usuarios_nest     │
│  tablas: usuarios, productos     │
│          y categorias            │
└──────────────────────────────────┘
```

## 4. Requisitos previos

- **Node.js 20.19 o superior** (las dependencias actuales declaran
  `^20.19.0 || ^22.13.0 || >=24.11.0`). Se recomienda Node 22 o 24.
- **npm**, incluido con Node.js.
- **PostgreSQL** instalado y en ejecución en el puerto `5432`, o acceso a
  una instancia equivalente.
- **Git** para clonar y administrar el repositorio.
- Un editor de código, por ejemplo Visual Studio Code (opcional: extensión
  **REST Client** para ejecutar `pruebas/usuario.rest` y **Live Server**
  para el panel).

Comprueba las versiones instaladas:

```bash
node --version
npm --version
git --version
```

## 5. Instalación y configuración del backend

### 5.1 Instalar dependencias

Desde la raíz del repositorio:

```bash
npm install
```

### 5.2 Crear la base de datos

Crea la base de datos en PostgreSQL con el nombre que usa la aplicación:

```sql
CREATE DATABASE bd_crud_usuarios_nest;
```

La configuración de TypeORM está **escrita directamente** en
`src/app.module.ts` (el proyecto todavía no usa `@nestjs/config` ni un
archivo `.env`):

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'bd_crud_usuarios_nest',
  entities: [Usuario, Producto, Categoria],
  synchronize: true,
});
```

Si tus credenciales o el puerto son distintos, edita esos valores en
`src/app.module.ts` antes de arrancar la aplicación.

> `synchronize: true` crea y ajusta las tablas `usuarios`, `productos` y
> `categorias` a partir de las entidades. Es cómodo en desarrollo, pero no
> debe usarse en producción: allí conviene trabajar con migraciones.

### 5.3 Ejecutar el backend

```bash
# Desarrollo (compila y arranca)
npm run start

# Desarrollo con recarga automática
npm run start:dev

# Depuración con recarga automática
npm run start:debug

# Producción (requiere compilar antes)
npm run build
npm run start:prod
```

Por defecto el servidor escucha en `http://localhost:3000`. El puerto se
puede cambiar con la variable de entorno `PORT`, según `src/main.ts`:

```typescript
await app.listen(process.env.PORT ?? 3000);
```

## 6. CORS

`src/main.ts` habilita CORS con `origin: true`, lo que refleja el origen
de cada petición (cualquier origen está permitido):

```typescript
app.enableCors({
  origin: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
});
```

Esto permite que el panel servido desde otro puerto (por ejemplo `5500`)
consuma la API sin configuración adicional. Para producción se recomienda
restringir `origin` a los dominios autorizados.

## 7. Documentación Swagger

La documentación se genera con `@nestjs/swagger` y se publica en:

```text
http://localhost:3000/docs
```

Título: **BackEnd NODE/NestJS**, descripción **CRUD Usuarios**, versión
**1.0.1**, etiqueta `usuarios` (ver `src/main.ts`).

Desde Swagger puedes consultar las rutas, inspeccionar parámetros y
cuerpos de solicitud, y ejecutar peticiones de prueba.

## 8. API REST

### 8.1 Endpoints de usuarios

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `GET` | `/` | Mensaje de bienvenida (`Hello World!`). |
| `GET` | `/usuario` | Lista todos los usuarios. |
| `POST` | `/usuario` | Registra un usuario. |
| `GET` | `/usuario/:id` | Consulta un usuario por su `id`. |
| `PUT` | `/usuario/:id` | Actualiza los campos enviados de un usuario. |
| `DELETE` | `/usuario/:id` | Elimina un usuario por su `id`. |

### Entidad `Usuario`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | entero | Clave primaria autogenerada. |
| `nombre` | texto | Obligatorio. |
| `correo` | texto | Obligatorio; actualmente sin restricción de unicidad. |
| `password` | texto | Obligatorio; se guarda tal cual, sin hash. |

La tabla asociada se llama `usuarios`.

### Ejemplo de registro

```json
{
  "nombre": "Juan",
  "correo": "juan.perez@gmail.com",
  "password": "123456"
}
```

El controlador de usuarios recibe el cuerpo como `any` (`@Body() datos: any`).
La aplicación registra un `ValidationPipe` global, pero ese pipe solo actúa
sobre parámetros tipados con una clase DTO (como los de categoría); los
endpoints de usuarios todavía no tienen DTO, así que la validación de entrada
sigue dependiendo de la base de datos.

### 8.2 Endpoints de productos

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `GET` | `/producto` | Lista todos los productos. |
| `POST` | `/producto` | Registra un producto. |
| `GET` | `/producto/:id` | Consulta un producto por su `id`. |
| `PUT` | `/producto/:id` | Actualiza los campos enviados de un producto. |
| `DELETE` | `/producto/:id` | Elimina un producto por su `id`. |

### Entidad `Producto`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | entero | Clave primaria autogenerada. |
| `sku` | texto | Obligatorio; sin restricción de unicidad por ahora. |
| `nombre` | texto | Obligatorio. |
| `descripcion` | texto | Obligatorio. |
| `imagen` | texto | Obligatorio; URL de la imagen del producto. |
| `precio` | `numeric(10,2)` | Obligatorio; admite decimales. |
| `stock` | entero | Obligatorio. |
| `status` | booleano | Obligatorio; indica si el producto está activo. |
| `categoriaId` | entero | Opcional; clave foránea a `categorias.id`. |
| `categoria` | objeto | Relación `ManyToOne` con `Categoria` (no se carga automáticamente). |

La tabla asociada se llama `productos`. La relación usa `onDelete: 'SET
NULL'`: si se elimina la categoría, sus productos quedan con
`categoriaId = null` en lugar de borrarse. `GET /producto` y
`GET /producto/:id` incluyen la categoría con `relations: { categoria:
true }`.

### Ejemplo de registro de producto

```json
{
  "sku": "SKU-001",
  "nombre": "Teclado mecánico",
  "descripcion": "Teclado RGB con switches azules",
  "imagen": "https://ejemplo.com/productos/teclado-rgb.png",
  "precio": 249.9,
  "stock": 12,
  "status": true,
  "categoriaId": 1
}
```

> `imagen` guarda una URL como texto: la API no recibe archivos. Para
> subir imágenes haría falta un endpoint de carga (por ejemplo con
> `@nestjs/storage` y S3) que devuelva la URL a guardar. `categoriaId` es
> opcional y debe existir en `categorias`.

### Formato de respuesta

A diferencia de `/usuario`, el servicio de productos envuelve las
respuestas en un sobre con `success`, `message` y `data`:

```json
{
  "success": true,
  "message": "Producto registrado correctamente",
  "data": {
    "id": 1,
    "sku": "SKU-001",
    "nombre": "Teclado mecánico",
    "imagen": "https://ejemplo.com/productos/teclado-rgb.png",
    "categoriaId": 1
  }
}
```

El servicio además:

- Lanza **404** (`NotFoundException`) cuando el `id` no existe, tanto en
  la consulta como en la modificación y la eliminación.
- Lanza **400** (`BadRequestException`) cuando la base rechaza los datos
  (campos obligatorios vacíos, tipos inválidos), incluyendo el mensaje
  real del error.
- Descarta el `id` enviado en el cuerpo del `POST` y del `PUT`, porque lo
  genera la base de datos.
- Registra en el log del servidor el motivo del fallo antes de responder.

### Ejemplos con HTTP

```http
### Listar usuarios
GET http://localhost:3000/usuario

### Registrar usuario
POST http://localhost:3000/usuario
Content-Type: application/json

{
  "nombre": "Juan",
  "correo": "juan.perez@gmail.com",
  "password": "123456"
}

### Consultar usuario
GET http://localhost:3000/usuario/1

### Modificar usuario
PUT http://localhost:3000/usuario/1
Content-Type: application/json

{
  "nombre": "Juan Pérez"
}

### Eliminar usuario
DELETE http://localhost:3000/usuario/1

### Listar productos
GET http://localhost:3000/producto

### Registrar producto
POST http://localhost:3000/producto
Content-Type: application/json

{
  "sku": "SKU-001",
  "nombre": "Teclado mecánico",
  "descripcion": "Teclado RGB con switches azules",
  "imagen": "https://ejemplo.com/productos/teclado-rgb.png",
  "precio": 249.9,
  "stock": 12,
  "status": true,
  "categoriaId": 1
}

### Consultar producto
GET http://localhost:3000/producto/1

### Modificar producto
PUT http://localhost:3000/producto/1
Content-Type: application/json

{
  "precio": 229.9,
  "stock": 8
}

### Eliminar producto
DELETE http://localhost:3000/producto/1

### Listar categorías
GET http://localhost:3000/categoria

### Registrar categoría
POST http://localhost:3000/categoria
Content-Type: application/json

{
  "nombre": "Periféricos",
  "descripcion": "Teclados, mouse y monitores",
  "status": true
}

### Consultar categoría
GET http://localhost:3000/categoria/1

### Modificar categoría
PUT http://localhost:3000/categoria/1
Content-Type: application/json

{
  "descripcion": "Teclados, mouse y monitores"
}

### Eliminar categoría
DELETE http://localhost:3000/categoria/1
```

El archivo `pruebas/usuario.rest` contiene las peticiones de usuarios para
la extensión **REST Client** de VS Code. A la petición `PUT` del archivo
conviene añadirle `Content-Type: application/json` y un cuerpo JSON.

> Nota: `PUT` de usuarios usa `repository.update`, es decir, actualiza
> únicamente los campos enviados (comportamiento de actualización
> parcial). `PUT` de productos y de categorías busca el registro, aplica
> los cambios con `Object.assign` y guarda la entidad completa.

### 8.3 Endpoints de categorías

| Método | Endpoint | Descripción |
| --- | --- | --- |
| `GET` | `/categoria` | Lista las categorías ordenadas por nombre. |
| `POST` | `/categoria` | Registra una categoría. |
| `GET` | `/categoria/:id` | Consulta una categoría por su `id`. |
| `PUT` | `/categoria/:id` | Actualiza los campos enviados de una categoría. |
| `DELETE` | `/categoria/:id` | Elimina una categoría por su `id`. |

#### Entidad `Categoria`

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | entero | Clave primaria autogenerada. |
| `nombre` | texto(80) | Obligatorio y único. |
| `descripcion` | texto(255) | Opcional. |
| `status` | booleano | Activo/inactivo; vale `true` por defecto. |

La tabla asociada se llama `categorias`. Una categoría agrupa muchos
productos (`@OneToMany`) y cada producto pertenece como máximo a una
categoría (`@ManyToOne`).

#### DTO y validación

`CreateCategoriaDto` declara las reglas con `class-validator`:

```typescript
export class CreateCategoriaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  descripcion?: string;

  @IsOptional()
  @IsBoolean()
  status?: boolean;
}
```

`UpdateCategoriaDto` extiende `PartialType(CreateCategoriaDto)` de
`@nestjs/swagger`: todos los campos pasan a ser opcionales, pero conservan
las mismas reglas. El `ValidationPipe` global de `src/main.ts` usa
`whitelist`, `forbidNonWhitelisted` y `transform`, de modo que un tipo
incorrecto o un campo desconocido devuelve **400** antes de llegar al
servicio.

#### Ejemplo de registro

```json
{
  "nombre": "Periféricos",
  "descripcion": "Teclados, mouse y monitores",
  "status": true
}
```

Las respuestas usan el mismo sobre `{ success, message, data }` que
productos. Si el nombre ya existe, PostgreSQL devuelve el código `23505` y
el servicio responde **400** con `"Ya existe una categoría con ese
nombre"`. Un `id` inexistente devuelve **404**.

#### Asociar una categoría a un producto

```json
{
  "sku": "SKU-002",
  "nombre": "Mouse inalámbrico",
  "descripcion": "Mouse ergonómico 2.4 GHz",
  "imagen": "https://ejemplo.com/productos/mouse.png",
  "precio": 120,
  "stock": 5,
  "status": true,
  "categoriaId": 1
}
```

Para quitarle la categoría a un producto, envía `"categoriaId": null`.

## 9. Panel administrativo (frontend)

El panel es el archivo `index.html` de la raíz. No necesita React, Vue ni
Vite: Tailwind CSS, SweetAlert2 y la fuente Inter se cargan desde CDN.

### 9.1 Iniciar el panel

Desde la raíz del repositorio (donde está `index.html`):

```bash
npx serve . -l 5500
```

Abre el panel en:

```text
http://localhost:5500
```

También puedes usar la extensión **Live Server** de VS Code sobre
`index.html`.

### 9.2 Conexión con el backend

La URL base por defecto es `http://localhost:3000` y se puede cambiar
desde la sección **Conexión API** del panel. La URL se guarda en el
`localStorage` del navegador con la clave `boots_api_url`.

El panel realiza las peticiones contra `/usuario`, `/producto` y
`/categoria`. Para que funcione, verifica que:

1. PostgreSQL esté activo y la base `bd_crud_usuarios_nest` exista.
2. NestJS esté ejecutándose en el puerto configurado.
3. La URL base del panel apunte al backend.
4. Los endpoints `/usuario`, `/producto` y `/categoria` respondan
   correctamente.

### 9.3 Funcionalidades del panel

- Dashboard responsive con resumen (total de usuarios, total de productos,
  estado del servicio y última operación).
- Sidebar adaptable a escritorio y móvil.
- **ABM completo de usuarios**: listado, búsqueda por cualquier campo,
  alta, consulta, edición y baja.
- **ABM completo de productos**: listado, búsqueda por SKU/nombre/
  descripción, filtro por estado, alta, consulta, edición y baja.
- **ABM completo de categorías**: listado con búsqueda por nombre o
  descripción, filtro por estado, paginación, alta, consulta, edición y
  baja contra `/categoria`.
- Tabla de categorías con la cantidad de productos asociados a cada una y
  ficha de detalle con descripción, estado y total de productos. Al
  eliminar una categoría con productos, la confirmación avisa que esos
  productos quedarán sin categoría (`SET NULL`).
- Paginación local de 5, 10, 25 o 50 registros en ambas tablas.
- Acciones **Ver**, **Editar** y **Borrar** representadas con iconos SVG y
  microinteracciones de Tailwind CSS (tooltip, elevación y color según la
  acción): azul para ver, ámbar para editar y rojo para eliminar.
- Vista **Ver** como tarjeta de detalle, no como formulario: cabecera con
  degradado, imagen grande, descripción y precio/stock como badges; en
  usuarios, avatar con iniciales, ID y campos en tiles, con la contraseña
  oculta tras un botón **Mostrar**.
- Formulario de usuario en modal con opción avanzada de editar el JSON
  enviado.
- Formulario de producto con SKU, nombre, descripción, URL de imagen
  (con vista previa), precio, stock, un selector de categoría cargado
  desde `GET /categoria` y un switch de estado activo/inactivo.
- Chip con el nombre de la categoría en la tabla de productos y en la
  ficha de detalle; los productos sin categoría muestran
  **Sin categoría**.
- Miniatura de la imagen en la tabla, con las iniciales del producto como
  respaldo cuando la URL está vacía o no carga.
- Precio formateado en bolivianos (`Bs`) y stock con semáforo (rojo sin
  existencias, ámbar hasta 5 unidades, verde por encima).
- Confirmación de eliminación con SweetAlert2.
- Consola visual con la última respuesta HTTP y su estado.
- Configuración persistente de la URL de la API.

La paginación y la búsqueda se hacen en el navegador sobre los registros
recibidos de `GET /usuario` y `GET /producto`; no son paginación del lado
del servidor. El panel tolera ambos formatos de respuesta: arreglos
directos y el sobre `{ success, message, data }` que devuelve `/producto`.

## 10. Ejecutar el proyecto completo

Se necesitan dos terminales.

**Terminal 1 — Backend**

```bash
npm install
npm run start:dev
```

**Terminal 2 — Frontend**

```bash
npx serve . -l 5500
```

### Direcciones locales

| Servicio | URL |
| --- | --- |
| Panel web | `http://localhost:5500` |
| API REST | `http://localhost:3000` |
| Usuarios | `http://localhost:3000/usuario` |
| Productos | `http://localhost:3000/producto` |
| Swagger | `http://localhost:3000/docs` |

## 11. Pruebas

El proyecto usa **Vitest**. Las pruebas unitarias están junto al código
(`src/app.controller.spec.ts`, `src/producto/producto.service.spec.ts` y
los `*.spec.ts` de `src/categoria/`) y la end-to-end en `test/`.

`producto.service.spec.ts` cubre con `vi.fn()` un repositorio simulado:
listado, alta, consulta, modificación y baja, incluyendo los casos de
`404`, la traducción de errores de TypeORM a `400`, la propagación de
errores inesperados y el manejo de excepciones que no son `Error`.

`categoria.service.spec.ts` aplica el mismo patrón al ABM de categorías,
incluida la traducción del código `23505` (nombre duplicado).
`categoria.controller.spec.ts` verifica la delegación a un servicio
simulado y `create-categoria.dto.spec.ts` valida las reglas de
`class-validator` de `CreateCategoriaDto` y `UpdateCategoriaDto`.

```bash
# Pruebas unitarias
npm test

# Modo watch
npm run test:watch

# Cobertura
npm run test:cov

# Depuración
npm run test:debug

# Pruebas end-to-end
npm run test:e2e
```

`vitest.config.ts` recoge los archivos `**/*.spec.ts` y
`vitest.config.e2e.ts` los `**/*.e2e-spec.ts`. La prueba end-to-end
importa `AppModule`, por lo que **necesita PostgreSQL en ejecución** con
la base configurada.

## 12. Scripts disponibles

| Script | Acción |
| --- | --- |
| `npm run build` | Compila el proyecto con `nest build` en `dist/`. |
| `npm run start` | Arranca NestJS. |
| `npm run start:dev` | Arranca con recarga automática. |
| `npm run start:debug` | Arranca en modo depuración con watch. |
| `npm run start:prod` | Ejecuta `node dist/main`. |
| `npm run deploy` | Despliegue con `nest deploy`. |
| `npm run format` | Formatea `src/` y `test/` con Prettier. |
| `npm run lint` | Linting con oxlint (`src/` y `test/`). |
| `npm test` | Ejecuta las pruebas unitarias. |
| `npm run test:watch` | Pruebas en modo watch. |
| `npm run test:cov` | Pruebas con cobertura. |
| `npm run test:debug` | Pruebas en modo depuración. |
| `npm run test:e2e` | Pruebas end-to-end. |

## 13. Convenciones del código

- El proyecto es **ESM** (`"type": "module"` en `package.json`), por lo que
  los imports relativos deben terminar en `.js` (por ejemplo
  `./usuario/usuario.module.js`). No existe `__dirname`; usa
  `import.meta.dirname` si lo necesitas.
- Prettier usa comillas simples y comas finales (`singleQuote: true`,
  `trailingComma: "all"`).
- oxlint está configurado con `typescript/no-floating-promises` como error
  y `typescript/no-explicit-any` desactivado.
- Los nombres de carpetas, archivos y rutas están en español
  (`usuario`, `producto`, `nombre`, `correo`, `password`).

## 14. Buenas prácticas y mejoras pendientes

El proyecto funciona, pero hay puntos a mejorar para llevarlo a
producción:

- **Credenciales y configuración**: mover host, puerto, usuario,
  contraseña y base de datos a variables de entorno (por ejemplo con
  `@nestjs/config`) y añadir un `.env.example` sin secretos.
- **Validación**: crear DTO con `class-validator` o esquemas estándar y
  activar `ValidationPipe`, en lugar de recibir `@Body() datos: any`.
  Los formularios del panel validan lo básico, pero la API aún no
  rechaza cuerpos inválidos antes de llegar a la base.
- **Contraseñas**: almacenar un hash seguro (bcrypt/argon2) y nunca la
  contraseña en texto plano; además, no devolver el campo `password` en
  las respuestas.
- **Esquema**: reemplazar `synchronize: true` por migraciones de TypeORM
  en entornos compartidos o de producción.
- **CORS**: sustituir `origin: true` por una lista de orígenes
  autorizados.
- **Errores HTTP**: el servicio de productos ya responde `404` cuando el
  `id` no existe y `400` ante datos rechazados por la base; falta aplicar
  el mismo criterio en `UsuarioService`.
- **Unicidad**: evaluar una restricción única para `correo` y para el
  `sku` de los productos.
- **Frontend**: mantener el panel desacoplado y consumiendo la API por
  HTTP; si crece, separar HTML, CSS y JS en archivos propios.
- **Git**: registrar cambios pequeños y descriptivos; no subir `.env` ni
  credenciales (`.gitignore` ya excluye `.env`).

## 15. Solución de problemas frecuentes

### Error de conexión o `Failed to fetch`

Comprueba que NestJS esté activo, que la URL base del panel sea correcta
y que el backend escuche en el puerto esperado.

### Error de CORS

Con `origin: true` cualquier origen está permitido, así que un error de
CORS suele indicar que el backend no está levantado o que la URL es
incorrecta. Si restringes `origin` en `main.ts`, reinicia el backend
después del cambio.

### Error de conexión con PostgreSQL

Revisa que el servicio esté activo en `localhost:5432`, que exista la
base `bd_crud_usuarios_nest` y que usuario y contraseña coincidan con los
de `src/app.module.ts`.

### `database "bd_crud_usuarios_nest" does not exist`

Crea la base con `CREATE DATABASE bd_crud_usuarios_nest;` y vuelve a
arrancar el backend.

### Error `404 Not Found`

Verifica la ruta en el controlador (`/usuario` o `/producto`) y que la URL
base del panel no incluya un prefijo inexistente. La API no usa prefijo
global. El panel también muestra `404` cuando consultás o editás un
registro que ya no existe.

### `relation "productos" does not exist`

La entidad `Producto` debe estar registrada en `TypeOrmModule.forRoot`
(`entities: [Usuario, Producto]`) y `ProductoModule` importado en
`AppModule`; de lo contrario `synchronize` no crea la tabla. Si ya existía
una tabla `productos` creada a mano con `precio` entero, eliminala y deja
que TypeORM la regenere con `numeric(10,2)`.

### Error `500 Internal Server Error`

Consulta la terminal donde corre NestJS para ver el detalle del error
(por ejemplo, columnas `NOT NULL` sin valor en el JSON enviado).

### Las pruebas end-to-end fallan al conectar

`npm run test:e2e` levanta `AppModule`, que se conecta a PostgreSQL.
Asegúrate de tener la base creada y el servicio activo.

## 16. Control de versiones

```bash
git status
git add .
git commit -m "feat: descripción del cambio"
git push
```

No agregues al repositorio archivos con contraseñas, secretos o
credenciales reales.

## 17. Recursos oficiales

- [Node.js](https://nodejs.org/)
- [NestJS](https://docs.nestjs.com/)
- [TypeORM](https://typeorm.io/)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [SweetAlert2](https://sweetalert2.github.io/)
- [Swagger / OpenAPI](https://swagger.io/specification/)
- [Vitest](https://vitest.dev/)
- [Git](https://git-scm.com/doc)

---

<p align="center">
  <strong>BootService</strong><br />
  CRUD de usuarios y productos · API REST con NestJS · Panel administrativo web
</p>
