# Contact Manager — Prueba Técnica

Una **Single Page Application** completamente containerizada para gestionar registros de contacto
(CRUD completo) con notificaciones por correo electrónico en tiempo real.

---

## 🗂 Estructura del Proyecto

```
rodelag/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── contactController.js   # Lógica CRUD
│   │   │   └── emailController.js     # Envío de correos (Nodemailer)
│   │   ├── routes/
│   │   │   └── contacts.js            # Router Express
│   │   ├── db.js                      # Pool PostgreSQL (pg)
│   │   └── server.js                  # Entry point Express
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ContactForm.jsx        # Formulario de contacto
│   │   │   ├── ContactList.jsx        # Lista + Editar + Eliminar
│   │   │   ├── EditModal.jsx          # Modal de edición
│   │   │   └── Toast.jsx              # Notificaciones
│   │   ├── lib/
│   │   │   └── api.js                 # Cliente Axios
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── nginx.conf                     # Proxy /api → backend + SPA fallback
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── Dockerfile
├── database/
│   └── init.sql                       # Creación de tabla + trigger
├── .env.example
├── docker-compose.yml
└── README.md
```

---

## 🚀 Inicio Rápido

### 1. Clonar / Descargar el proyecto

```bash
git clone <url-del-repositorio>
cd rodelag
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales reales (ver sección de Variables de Entorno).

> **Para Gmail:** activa la verificación en dos pasos en tu cuenta de Google y genera una
> **Contraseña de Aplicación** en la sección *Seguridad → Contraseñas de aplicación*.
> Usa esa contraseña (16 caracteres) en `SMTP_PASS`, NO tu contraseña normal.

### 3. Levantar el sistema

```bash
docker-compose up --build
```

El primer arranque tarda ~60–90 s mientras Docker construye las imágenes y PostgreSQL inicializa
la base de datos. Espera a ver el mensaje:

```
rodelag_backend  | 🚀 Backend running on port 3000
```

### 4. Abrir la aplicación

| Servicio   | URL                       |
|------------|---------------------------|
| Frontend   | <http://localhost>        |
| Backend API | <http://localhost:3000/api/contacts> |
| Health check | <http://localhost:3000/api/health> |

### 5. Detener el sistema

```bash
docker-compose down          # detiene y elimina contenedores
docker-compose down -v       # + elimina el volumen de datos de PostgreSQL
```

---

## 🔑 Variables de Entorno

Copia `.env.example` a `.env` y completa cada valor:

| Variable | Descripción | Ejemplo |
|---|---|---|
| `POSTGRES_DB` | Nombre de la base de datos | `rodelag_db` |
| `POSTGRES_USER` | Usuario de PostgreSQL | `rodelag_user` |
| `POSTGRES_PASSWORD` | Contraseña de PostgreSQL | `supersecretpassword` |
| `DB_HOST` | Host del servicio DB (Docker: usa `db`) | `db` |
| `DB_PORT` | Puerto de PostgreSQL | `5432` |
| `PORT` | Puerto del backend | `3000` |
| `SMTP_HOST` | Servidor SMTP | `smtp.gmail.com` |
| `SMTP_PORT` | Puerto SMTP | `587` |
| `SMTP_SECURE` | `true` (465) / `false` (587) | `false` |
| `SMTP_USER` | Usuario SMTP (tu Gmail) | `tu@gmail.com` |
| `SMTP_PASS` | Contraseña de Aplicación de Google | `abcd efgh ijkl mnop` |
| `SMTP_FROM` | Nombre y email del remitente | `"Contact Manager <tu@gmail.com>"` |
| `NOTIFICATION_EMAIL` | Email receptor de notificaciones | `alcidesfriassanchez@gmail.com` |

---

## 📡 Endpoints de la API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET`    | `/api/contacts`     | Listar todos los contactos |
| `GET`    | `/api/contacts/:id` | Obtener un contacto por ID |
| `POST`   | `/api/contacts`     | Crear contacto + enviar email |
| `PUT`    | `/api/contacts/:id` | Actualizar un contacto |
| `DELETE` | `/api/contacts/:id` | Eliminar un contacto |
| `GET`    | `/api/health`       | Health check del servidor |

### Cuerpo de la petición (POST / PUT)

```json
{
  "name":    "María García",
  "email":   "maria@ejemplo.com",
  "subject": "Consulta general",
  "message": "Hola, me gustaría recibir más información."
}
```

---

## 🏛 Justificación de la Arquitectura

### ¿Por qué React 18 + Vite + Tailwind CSS?

**React** es actualmente el framework frontend más adoptado del mercado, con un ecosistema
maduro y un modelo de componentes que facilita la separación de responsabilidades.
La elección de **Vite** sobre Create React App (CRA) no es trivial: Vite aprovecha ES Modules
nativos del navegador y el transformado ultrarrápido de **esbuild** para obtener tiempos de
arranque en frío de `<300 ms` frente a los varios segundos de Webpack.

**Tailwind CSS v3** permite diseño *utility-first* sin overhead de CSS sin usar. En producción,
PurgeCSS elimina todas las clases no usadas, resultando en hojas de estilo de **<10 KB** (gzipped).
La consistencia del sistema de diseño (paleta de colores, espaciados, tipografía) garantiza
coherencia visual sin necesidad de un design system externo.

### ¿Por qué Node.js + Express?

**Node.js** comparte el mismo lenguaje que el frontend (JavaScript), reduciendo la curva de
aprendizaje del equipo y facilitando compartir DTOs o validaciones. Su modelo *event-driven*
es ideal para operaciones I/O concurrentes como consultas a PostgreSQL y llamadas SMTP, que son
exactamente las cargas de trabajo de esta aplicación.

**Express** es deliberadamente minimalista: solo incluye lo que el servicio necesita, lo que
resulta en imágenes Docker más pequeñas y arranques más rápidos que alternativas como NestJS.

### ¿Por qué PostgreSQL?

PostgreSQL ofrece el mejor balance entre **robustez ACID**, **soporte de tipos de datos avanzados**
y **escalabilidad horizontal** (incluyendo replicación lógica y particionado de tablas).
A diferencia de MySQL, PostgreSQL tiene soporte nativo para JSON, arrays y búsqueda de texto
completo (*full-text search*), características muy valiosas si el modelo de datos evoluciona.

### ¿Por qué Docker + Docker Compose?

La containerización resuelve el problema clásico de "funciona en mi máquina":

- **Reproducibilidad total**: el mismo `docker-compose up` produce el mismo entorno en
  desarrollo, CI/CD y producción.
- **Aislamiento de red**: los servicios se comunican a través de la red bridge de Docker
  (`db`, `backend`) sin exponer puertos innecesarios al host.
- **Init SQL automático**: PostgreSQL ejecuta `/docker-entrypoint-initdb.d/init.sql` en el
  primer arranque, garantizando que la tabla `contacts` exista sin migraciones manuales.
- **Nginx como reverse proxy**: el contenedor frontend sirve los assets estáticos con
  caché agresiva y redirige `/api/*` al backend, eliminando problemas de CORS en producción.
- **Health checks**: el backend sólo arranca cuando PostgreSQL reporta `healthy`, evitando
  errores de conexión en los primeros segundos.

### Diagrama de comunicación

```
Browser
  │
  ├─ GET /           → Nginx (frontend:80)  → index.html + assets
  └─ /api/*  ────────→ Nginx (proxy_pass)  → backend:3000 → PostgreSQL:5432
                                                   │
                                                   └─ SMTP (Gmail / otro)
```

---

## 🛠 Desarrollo Local (sin Docker)

```bash
# Terminal 1 — Backend
cd backend
npm install
# Asegúrate de tener PostgreSQL corriendo localmente con las credenciales del .env
node src/server.js

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
# Abre http://localhost:5173
```

---

## 🏭 Stack en un vistazo

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Frontend | React | 18 |
| Bundler | Vite | 6 |
| Estilos | Tailwind CSS | 3 |
| HTTP Client | Axios | 1.7 |
| Backend | Node.js + Express | 20 / 4 |
| Base de Datos | PostgreSQL | 16 |
| Email | Nodemailer | 6.9 |
| Servidor estático | Nginx | 1.27 |
| Containers | Docker + Docker Compose | v2 |
