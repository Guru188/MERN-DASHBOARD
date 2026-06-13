# TaskFlow - MERN Task Management Dashboard

A modern, full-stack task management dashboard built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- **CRUD Operations** - Create, Read, Update, and Delete tasks
- **Status Management** - Mark tasks as Todo, In Progress, or Completed
- **Priority Levels** - Set tasks as Low, Medium, or High priority
- **Search & Filter** - Search tasks and filter by status/priority
- **Dashboard Analytics** - View task statistics with charts
- **Responsive Design** - Fully responsive UI for all devices
- **Due Dates** - Set and track task due dates

## Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS        |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB (Mongoose ODM)              |
| Charts     | Recharts                            |
| Icons      | Lucide React                        |
| Routing    | React Router v6                     |
| HTTP       | Axios                               |
| Toasts     | React Hot Toast                     |

## Project Structure

```
MERN Dashboard/
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   ├── TaskChart.jsx
│   │   │   ├── TaskModal.jsx
│   │   │   └── TaskTable.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   └── Tasks.jsx
│   │   ├── services/          # API service layer
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── server/                    # Express backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── README.md
```

## Prerequisites

- **Node.js** v18+ installed
- **MongoDB** running locally or a MongoDB Atlas connection string

## Installation

### 1. Clone / Open the project

```bash
cd "MERN Dashboard"
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

### 3. Install Client Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

**Server** (`server/.env`):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
```

> For MongoDB Atlas, replace `MONGO_URI` with your connection string.

**Client** (`client/.env`):

```env
VITE_API_URL=http://localhost:5000/api/tasks
```

## Running the Project

Open **two terminals**:

### Terminal 1 - Backend Server

```bash
cd server
npm run dev
```

Server runs at `http://localhost:5000`

### Terminal 2 - Frontend Client

```bash
cd client
npm run dev
```

Client runs at `http://localhost:5173`

## API Routes

| Method | Endpoint        | Description         |
| ------ | --------------- | ------------------- |
| GET    | /api/tasks      | Get all tasks       |
| POST   | /api/tasks      | Create a new task   |
| PUT    | /api/tasks/:id  | Update a task       |
| DELETE | /api/tasks/:id  | Delete a task       |

### Query Parameters (GET)

| Parameter | Description            | Example         |
| --------- | ---------------------- | --------------- |
| search    | Search by title/desc   | `?search=design`|
| status    | Filter by status       | `?status=Todo`  |
| priority  | Filter by priority     | `?priority=High`|
| sortBy    | Sort field             | `?sortBy=title` |
| order     | Sort order             | `?order=desc`   |

## Task Fields

| Field       | Type   | Values                           |
| ----------- | ------ | -------------------------------- |
| title       | String | Required, max 100 chars          |
| description | String | Optional, max 500 chars          |
| priority    | String | Low, Medium, High                |
| status      | String | Todo, In Progress, Completed     |
| dueDate     | Date   | Optional                         |
