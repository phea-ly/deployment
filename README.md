# User Management — Full Stack CRUD App

A beginner-friendly full-stack project built with **Node.js + Express + MySQL** on the backend and **Vue 3 + Pinia + Vue Router** on the frontend.

---

## Project Structure

```
user-management/
│
├── backend/                    ← Node.js REST API
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js           ← MySQL connection pool
│   │   ├── controllers/
│   │   │   └── userController.js  ← Handle HTTP req/res
│   │   ├── services/
│   │   │   └── userService.js  ← Business logic & validation
│   │   ├── models/
│   │   │   └── userModel.js    ← Raw SQL queries
│   │   ├── routes/
│   │   │   └── userRoutes.js   ← URL → controller mapping
│   │   ├── middlewares/
│   │   │   └── errorHandler.js ← Global error handler
│   │   └── app.js              ← Express app setup
│   ├── server.js               ← Entry point (starts the server)
│   ├── .env                    ← Your secret config (never commit this!)
│   └── package.json
│
├── frontend/                   ← Vue 3 SPA
│   ├── src/
│   │   ├── assets/
│   │   │   └── style.css       ← Global base styles
│   │   ├── components/
│   │   │   ├── UserTable.vue   ← Displays the list of users
│   │   │   ├── UserForm.vue    ← Create/Edit modal form
│   │   │   ├── PaginationBar.vue ← Page navigation controls
│   │   │   └── ToastNotification.vue ← Success/error popups
│   │   ├── stores/
│   │   │   └── userStore.js    ← Pinia store (global state)
│   │   ├── services/
│   │   │   └── userApi.js      ← All Axios HTTP calls
│   │   ├── views/
│   │   │   └── UsersView.vue   ← Main page layout
│   │   ├── router/
│   │   │   └── index.js        ← Vue Router config
│   │   ├── App.vue             ← Root component
│   │   └── main.js             ← App bootstrap
│   ├── index.html
│   ├── vite.config.js
│   ├── .env
│   └── package.json
│
└── database/
    └── schema.sql              ← Run this first to create the DB & table
```

### Why each folder exists

| Folder | Purpose |
|---|---|
| `config/` | External connections (database, etc.) |
| `controllers/` | Receive HTTP requests, send responses |
| `services/` | Business rules, validation logic |
| `models/` | Database queries only |
| `routes/` | URL definitions |
| `middlewares/` | Reusable request processing (auth, errors) |
| `stores/` | Global frontend state (Pinia) |
| `services/` (frontend) | API calls via Axios |
| `components/` | Reusable UI pieces |
| `views/` | Full pages (one per route) |

---

## Prerequisites

Make sure you have these installed:

- **Node.js** v18+ → https://nodejs.org
- **MySQL** v8+ → https://dev.mysql.com/downloads/
- **npm** (comes with Node.js)

---

## Step 1 — Database Setup

Open your MySQL client (MySQL Workbench, TablePlus, or terminal):

```bash
# From the terminal
mysql -u root -p < database/schema.sql
```

Or paste the contents of `database/schema.sql` directly into MySQL Workbench and run it.

This will:
1. Create the `user_management` database
2. Create the `users` table
3. Insert 5 sample users

---

## Step 2 — Backend Setup

```bash
# 1. Navigate to the backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Copy the example env file and fill in your MySQL credentials
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=user_management
```

```bash
# 4. Start the development server (auto-restarts on file changes)
npm run dev

# Or start without auto-restart
npm start
```

You should see:
```
✅ MySQL connected successfully
✅ Server is running at http://localhost:3000
```

---

## Step 3 — Frontend Setup

Open a **new terminal tab** (keep the backend running):

```bash
# 1. Navigate to the frontend folder
cd frontend

# 2. Install dependencies
npm install

# 3. Copy the env file (no changes needed for local dev)
cp .env.example .env

# 4. Start the Vite dev server
npm run dev
```

Open your browser at **http://localhost:5173**

---

## API Endpoints

Base URL: `http://localhost:3000/api`

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/users` | List all users | — |
| GET | `/users?search=alice` | Search by name/email | — |
| GET | `/users?page=2&limit=5` | Paginate results | — |
| GET | `/users/:id` | Get one user | — |
| POST | `/users` | Create a user | `{ name, email, role }` |
| PUT | `/users/:id` | Update a user | `{ name, email, role }` |
| DELETE | `/users/:id` | Delete a user | — |

### Example Requests (curl)

```bash
# Get all users
curl http://localhost:3000/api/users

# Search users
curl "http://localhost:3000/api/users?search=alice&page=1&limit=5"

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","role":"editor"}'

# Update a user
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"John Updated","email":"john@example.com","role":"admin"}'

# Delete a user
curl -X DELETE http://localhost:3000/api/users/1
```

### Example Response

```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "Alice Johnson", "email": "alice@example.com", "role": "admin" }
  ],
  "pagination": {
    "total": 5,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

---

## User Roles

| Role | Description |
|------|-------------|
| `admin` | Full access — shown with red badge |
| `editor` | Can edit content — shown with yellow badge |
| `viewer` | Read-only — shown with blue badge |

---

## Features

- **CRUD** — Create, read, update, delete users
- **Search** — Debounced search by name or email (400ms delay)
- **Pagination** — 10 users per page with prev/next and page numbers
- **Toast notifications** — Success/error popups that auto-dismiss
- **Form validation** — Client-side AND server-side validation
- **Loading states** — Skeleton animation while fetching
- **Error handling** — Global backend error handler + frontend error banner
- **Responsive** — Works on mobile and desktop

---

## How the Layers Connect

```
Browser (Vue)
  └─ UsersView.vue          ← Page component
       └─ userStore.js      ← Calls API, holds state
            └─ userApi.js   ← Axios HTTP calls
                 └─ Backend (Express)
                      └─ Routes → Controller → Service → Model → MySQL
```

---

## Common Errors & Fixes

**`ER_ACCESS_DENIED_ERROR`** — Wrong MySQL username or password in `.env`

**`ECONNREFUSED`** — MySQL server is not running. Start it with:
```bash
# macOS (Homebrew)
brew services start mysql
# Windows — open Services and start MySQL80
```

**`CORS error` in browser** — Make sure the backend `PORT` matches `VITE_API_BASE_URL` in the frontend `.env`

**`Table doesn't exist`** — You haven't run `schema.sql` yet
