# Task Manager (Full-Stack)

Simple full-stack Task Manager built with React (Vite) and Node.js (Express), using in-memory storage.

## Tech Stack

- Frontend: React + Vite, functional components and hooks
- Backend: Node.js + Express
- Data: In-memory array (no database)

## Project Structure

```
.
├─ backend/
│  ├─ src/
│  │  ├─ routes/
│  │  │  └─ tasks.js
│  │  ├─ app.js
│  │  └─ server.js
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  └─ package.json
└─ README.md
```

## Backend API

Base URL: `http://localhost:4000`

- `GET /tasks` - Get all tasks
- `POST /tasks` - Create task (`{ "title": "..." }`, title required)
- `PUT /tasks/:id` - Edit task title (`{ "title": "..." }`)
- `PATCH /tasks/:id` - Toggle task completion
- `DELETE /tasks/:id` - Delete task

Task shape:

```json
{
  "id": 1,
  "title": "Example task",
  "completed": false,
  "createdAt": "2026-04-10T12:00:00.000Z"
}
```

## Setup Instructions

### 1) Install dependencies

Backend:

```bash
cd backend
npm install
```

Frontend:

```bash
cd frontend
npm install
```

### 2) Run backend

```bash
cd backend
npm run dev
```

Backend runs on `http://localhost:4000`.

### 3) Run frontend

In a separate terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Optional Frontend API Config

Frontend uses `VITE_API_BASE_URL` if provided, otherwise defaults to `http://localhost:4000`.

Example:

```bash
VITE_API_BASE_URL=http://localhost:4000
```

## Notes

- Tasks are persisted in `backend/src/data/tasks.json`, so they remain after page refresh and backend restart.
- UI is intentionally minimal for assignment simplicity.

## Extra Features Included

- Filter tasks by `All`, `Completed`, and `Incomplete`
- Edit an existing task title
- Persistent task storage in local JSON file
