```{=html}
<p align="center">
```
`<img src="https://nestjs.com/img/logo-small.svg" width="90" alt="NestJS" />`{=html}
```{=html}
</p>
```
```{=html}
<h1 align="center">
```
BootService
```{=html}
</h1>
```
```{=html}
<p align="center">
```
Backend REST con NestJS, TypeORM y PostgreSQL, acompañado de un panel
web administrativo con Tailwind CSS y JavaScript.
```{=html}
</p>
```
```{=html}
<p align="center">
```
`<img src="https://img.shields.io/badge/Node.js-Entorno%20de%20ejecuci%C3%B3n-339933?logo=node.js&logoColor=white" alt="Node.js" />`{=html}
`<img src="https://img.shields.io/badge/NestJS-Framework-E0234E?logo=nestjs&logoColor=white" alt="NestJS" />`{=html}
`<img src="https://img.shields.io/badge/TypeORM-ORM-FE0803?logo=typeorm&logoColor=white" alt="TypeORM" />`{=html}
`<img src="https://img.shields.io/badge/PostgreSQL-Base%20de%20datos-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />`{=html}
`<img src="https://img.shields.io/badge/Tailwind%20CSS-Frontend-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />`{=html}
`<img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=222" alt="JavaScript" />`{=html}
```{=html}
</p>
```

------------------------------------------------------------------------

## 1. Descripción

**BootService** es una aplicación web con arquitectura cliente-servidor.
El backend expone una API REST desarrollada con **Node.js y NestJS**,
utiliza **TypeORM** para el acceso a datos y **PostgreSQL** como motor
de base de datos. El frontend es un panel administrativo independiente,
construido con **HTML, Tailwind CSS y JavaScript Vanilla**.

El proyecto está planteado para crecer de forma modular: los módulos del
backend pueden incorporar nuevas funcionalidades sin mezclar
responsabilidades, mientras que el frontend consume los endpoints HTTP
de la API.

### Objetivos principales

-   Disponer de una API REST organizada mediante módulos, controladores
    y servicios.
-   Gestionar la persistencia de datos mediante entidades y repositorios
    de TypeORM.
-   Utilizar PostgreSQL como base de datos relacional.
-   Documentar y probar los endpoints con Swagger.
-   Administrar registros desde una interfaz web responsive.
-   Mantener separadas la aplicación backend y la interfaz frontend.

## 2. Tecnologías utilizadas

  -----------------------------------------------------------------------
  Tecnología                          Uso
  ----------------------------------- -----------------------------------
  **Node.js**                         Entorno de ejecución del backend.

  **TypeScript**                      Lenguaje utilizado en el desarrollo
                                      de NestJS.

  **NestJS**                          Framework para construir la API
                                      REST y organizar el backend por
                                      módulos.

  **TypeORM**                         ORM para mapear entidades y
                                      trabajar con la base de datos.

  **PostgreSQL**                      Motor de base de datos relacional.

  **Swagger / OpenAPI**               Documentación interactiva y pruebas
                                      de endpoints.

  **HTML5**                           Estructura del frontend.

  **Tailwind CSS**                    Estilos y diseño responsive del
                                      panel.

  **JavaScript Vanilla**              Lógica del frontend y consumo de la
                                      API mediante `fetch`.

  **SweetAlert2**                     Alertas, confirmaciones y
                                      notificaciones de la interfaz.

  **Git**                             Control de versiones del código
                                      fuente.
  -----------------------------------------------------------------------

> El frontend utiliza Tailwind CSS y SweetAlert2 desde CDN en el archivo
> HTML. No requiere un proceso de compilación propio mientras se
> mantenga esta modalidad.

## 3. Arquitectura general

La solución está dividida en dos aplicaciones independientes:

``` text
BootService/
├── backend/                 # API REST con NestJS
│   ├── src/
│   │   ├── modules/         # Módulos funcionales (según implementación)
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── test/
│   ├── package.json
│   └── .env                 # Variables locales; no subir al repositorio
│
└── frontend/                # Panel web independiente
    └── index.html
```

La estructura anterior es una organización de referencia. Ajusta los
nombres de carpetas a la estructura real del repositorio.

### Flujo de comunicación

``` text
┌──────────────────────────────────┐
│       Frontend BootService       │
│ HTML · Tailwind CSS · JavaScript │
│          SweetAlert2             │
└────────────────┬─────────────────┘
                 │ HTTP / JSON
                 │ fetch()
                 ▼
┌──────────────────────────────────┐
│           API REST               │
│             NestJS               │
│ Controllers · Services · Modules │
│          Swagger / OpenAPI       │
└────────────────┬─────────────────┘
                 │ TypeORM
                 ▼
┌──────────────────────────────────┐
│           PostgreSQL             │
│       Entidades y relaciones     │
└──────────────────────────────────┘
```

## 4. Requisitos previos

Antes de iniciar el proyecto, instala:

-   **Node.js** en una versión compatible con las dependencias del
    proyecto.
-   **npm**, incluido con Node.js.
-   **PostgreSQL** instalado y ejecutándose, o acceso a una instancia
    PostgreSQL.
-   **Git** para clonar y administrar el repositorio.
-   Un editor de código, por ejemplo Visual Studio Code.

Comprueba las versiones instaladas:

``` bash
node --version
npm --version
git --version
```

## 5. Configuración del backend

### 5.1 Instalar dependencias

Abre una terminal en la carpeta del backend:

``` bash
cd backend
npm install
```

### 5.2 Configurar PostgreSQL

Crea una base de datos para el proyecto en PostgreSQL. Por ejemplo,
puedes utilizar el nombre `bootservice_db`.

La conexión de TypeORM debe configurarse con los datos de tu entorno. Si
tu aplicación utiliza variables de entorno, un archivo `.env` podría
contener una configuración como esta:

``` env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=bootservice_db
```

Los nombres de las variables son ilustrativos: deben coincidir con los
que lea la configuración real de TypeORM en el proyecto.

**Importante:** no publiques contraseñas ni archivos `.env` con
credenciales reales. Incluye un `.env.example` sin secretos para
documentar las variables necesarias.

### 5.3 Configuración de TypeORM

TypeORM permite relacionar las entidades de NestJS con las tablas de
PostgreSQL. La configuración debe indicar, como mínimo:

-   Tipo de base de datos: `postgres`.
-   Host, puerto, usuario y contraseña.
-   Nombre de la base de datos.
-   Entidades que debe registrar TypeORM.
-   Estrategia de migraciones.

Ejemplo conceptual de configuración:

``` typescript
{
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  autoLoadEntities: true,
  synchronize: false,
}
```

> En entornos compartidos o de producción, utiliza migraciones para
> controlar los cambios del esquema. No habilites `synchronize: true` en
> producción.

### 5.4 Ejecutar el backend

Los comandos disponibles en el proyecto NestJS son:

``` bash
# Desarrollo
npm run start

# Desarrollo con recarga automática
npm run start:dev

# Producción
npm run start:prod
```

Por defecto, la API está configurada para escuchar en:

``` text
http://localhost:3000
```

El puerto puede cambiarse mediante la variable `PORT`, de acuerdo con la
configuración de `main.ts`.

## 6. CORS y configuración de la API

Como el frontend y el backend se ejecutan en puertos diferentes durante
el desarrollo, NestJS debe permitir las solicitudes desde el origen del
frontend.

En `src/main.ts`, habilita CORS antes de iniciar el servidor:

``` typescript
app.enableCors({
  origin: [
    'http://localhost:5500',
    'http://127.0.0.1:5500',
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
});
```

Los orígenes del ejemplo corresponden a un frontend servido localmente
en el puerto `5500`. Si utilizas otro puerto o dominio, actualiza la
lista.

Para desarrollo local también puedes usar `app.enableCors()` sin
opciones, aunque para producción es preferible permitir únicamente los
dominios autorizados.

## 7. Documentación Swagger

El backend incorpora documentación de la API mediante `@nestjs/swagger`.

La documentación se publica en:

``` text
http://localhost:3000/docs
```

Desde Swagger puedes:

-   Consultar los endpoints disponibles.
-   Revisar los métodos HTTP.
-   Inspeccionar parámetros y cuerpos de solicitud documentados.
-   Ejecutar peticiones de prueba.
-   Consultar las respuestas de la API.

La documentación debe mantenerse sincronizada con los controladores y
DTO del backend.

## 8. API de usuarios

El módulo de usuarios expone las siguientes operaciones:

  Método     Endpoint         Descripción
  ---------- ---------------- --------------------------------------------
  `GET`      `/usuario`       Obtener el listado de usuarios.
  `POST`     `/usuario`       Registrar un usuario.
  `GET`      `/usuario/:id`   Consultar un usuario por su identificador.
  `PUT`      `/usuario/:id`   Actualizar un usuario existente.
  `DELETE`   `/usuario/:id`   Eliminar un usuario.

### Ejemplo de registro

El frontend utiliza estos campos para registrar un usuario:

``` json
{
  "nombre": "Juan",
  "correo": "juan.perez@gmail.com",
  "password": "123456"
}
```

Este JSON es un ejemplo de los datos enviados por el formulario. Las
reglas de validación, los tipos y los campos obligatorios definitivos
deben corresponder al DTO implementado en NestJS.

### Ejemplos de prueba con HTTP

``` http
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
  "nombre": "Juan Pérez",
  "correo": "juan.perez@gmail.com",
  "password": "123456"
}

### Eliminar usuario
DELETE http://localhost:3000/usuario/1
```

> Ajusta el cuerpo de `PUT` a las reglas del DTO de actualización. En
> una aplicación real, las contraseñas deben almacenarse mediante un
> hash seguro; nunca en texto plano.

## 9. Configuración y ejecución del frontend

El frontend es una aplicación independiente construida con:

-   HTML5.
-   Tailwind CSS mediante CDN.
-   JavaScript Vanilla.
-   `fetch()` para consumir la API REST.
-   SweetAlert2 para alertas y confirmaciones.

No necesita React, Vue, Vite ni un proceso de compilación mientras se
mantenga como un archivo HTML independiente.

### 9.1 Iniciar el frontend

Ubícate en la carpeta del frontend:

``` bash
cd frontend
```

Puedes utilizar la herramienta `serve` mediante `npx`:

``` bash
npx serve . -l 5500
```

Abre el panel en el navegador:

``` text
http://localhost:5500
```

También puedes utilizar la extensión **Live Server** de Visual Studio
Code.

### 9.2 Conexión con el backend

La URL base inicial de la API es:

``` text
http://localhost:3000
```

El panel permite configurar la URL base desde su sección de conexión. El
frontend realiza las solicitudes al endpoint `/usuario`.

Asegúrate de que:

1.  PostgreSQL esté activo.
2.  NestJS esté ejecutándose.
3.  CORS permita el origen del frontend.
4.  La URL base configurada sea correcta.
5.  El endpoint `/usuario` responda correctamente.

### 9.3 Funcionalidades del panel

-   Dashboard administrativo responsive.
-   Sidebar adaptable a escritorio y dispositivos móviles.
-   Listado y búsqueda de usuarios.
-   Paginación local de 5, 10, 25 o 50 registros.
-   Formularios de registro y modificación.
-   Consulta de usuarios por identificador.
-   Confirmación de eliminación.
-   Alertas y notificaciones con SweetAlert2.
-   Consola visual para inspeccionar respuestas HTTP y errores.
-   Configuración de la URL de la API.

La paginación actual se realiza en el navegador sobre los registros
recibidos desde `GET /usuario`; no representa paginación del lado del
servidor.

## 10. Ejecutar el proyecto completo

Se necesitan dos terminales independientes.

**Terminal 1 --- Backend**

``` bash
cd backend
npm install
npm run start:dev
```

**Terminal 2 --- Frontend**

``` bash
cd frontend
npx serve . -l 5500
```

### Direcciones locales

  Servicio    URL
  ----------- ---------------------------------
  Panel web   `http://localhost:5500`
  API REST    `http://localhost:3000`
  Usuarios    `http://localhost:3000/usuario`
  Swagger     `http://localhost:3000/docs`

## 11. Pruebas

El proyecto NestJS incluye comandos de prueba definidos en sus scripts:

``` bash
# Pruebas unitarias
npm run test

# Pruebas end-to-end
npm run test:e2e

# Cobertura de pruebas
npm run test:cov
```

Ejecuta estos comandos desde la carpeta del backend. La disponibilidad y
configuración de cada prueba dependen de los archivos de test del
proyecto.

## 12. Buenas prácticas de desarrollo

Para mantener una base de código segura y fácil de mantener:

-   Organiza el backend por módulos funcionales.
-   Separa controladores, servicios, DTO y entidades.
-   Valida los datos de entrada mediante DTO y `ValidationPipe`.
-   Utiliza migraciones de TypeORM para modificar el esquema de
    PostgreSQL.
-   Mantén las credenciales fuera del repositorio.
-   Aplica hash seguro a las contraseñas.
-   Restringe CORS a los dominios autorizados en producción.
-   Maneja errores HTTP de forma consistente.
-   Documenta los endpoints con Swagger.
-   Mantén el frontend desacoplado del backend y consume la API mediante
    HTTP.
-   Utiliza Git para registrar cambios pequeños y descriptivos.

## 13. Solución de problemas frecuentes

### Error de conexión o `Failed to fetch`

Comprueba que NestJS esté activo y que la URL base sea correcta.

### Error de CORS

Verifica que el origen del frontend esté permitido en `app.enableCors()`
y reinicia el backend después de modificar `main.ts`.

### Error de conexión con PostgreSQL

Revisa el estado del servicio PostgreSQL, el puerto, el nombre de la
base de datos y las credenciales configuradas.

### Error `404 Not Found`

Comprueba que la ruta exista en el controlador y que el prefijo global
de la API, si existe, esté contemplado en la URL del frontend.

### Error `400 Bad Request`

Revisa el JSON enviado y compáralo con las validaciones y propiedades
definidas en el DTO correspondiente.

### Error `500 Internal Server Error`

Consulta la terminal donde se ejecuta NestJS para revisar el detalle del
error del servidor.

## 14. Control de versiones

Para registrar cambios con Git:

``` bash
git status
git add .
git commit -m "feat: descripción del cambio"
git push
```

No agregues al repositorio archivos con contraseñas, secretos,
credenciales o configuraciones privadas.

## 15. Recursos oficiales

-   [Node.js](https://nodejs.org/)
-   [NestJS](https://docs.nestjs.com/)
-   [TypeORM](https://typeorm.io/)
-   [PostgreSQL](https://www.postgresql.org/docs/)
-   [Tailwind CSS](https://tailwindcss.com/docs)
-   [SweetAlert2](https://sweetalert2.github.io/)
-   [Swagger / OpenAPI](https://swagger.io/specification/)
-   [Git](https://git-scm.com/doc)

------------------------------------------------------------------------

```{=html}
<p align="center">
```
`<strong>`{=html}BootService`</strong>`{=html}`<br>`{=html} Desarrollo
modular · API REST · Administración web
```{=html}
</p>
```
