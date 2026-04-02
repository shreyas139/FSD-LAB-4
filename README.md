# FSD Lab 4: React Frontend + Node.js Backend

A full-stack application with React Vite frontend and Express.js backend featuring a Counter app and Task manager.

## Project Structure

```
.
├── server/          # Node.js + Express backend
│   ├── index.js     # Express server with API routes
│   └── package.json
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx  # Main React component
│   │   ├── App.css  # Component styles
│   │   └── main.jsx # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## Backend Setup (Express Server)

### Installation

```bash
cd server
npm install
```

### Start Backend Server

```bash
# Development (with hot reload)
npm run dev

# Or production
npm start
```

The server will run on `http://localhost:3000`

### API Endpoints

- **GET /api/hello** - Test endpoint
  - Response: `{ message: "Hello from Express API" }`

- **GET /api/tasks** - Get all tasks
  - Response: Array of task objects

- **POST /api/tasks** - Create a new task
  - Request body: `{ title: "Task name" }`
  - Response: Created task object

- **PATCH /api/tasks/:id/toggle** - Toggle task completion status
  - Response: Updated task object

## Frontend Setup (React + Vite)

### Installation

```bash
cd client
npm install
```

### Start Frontend Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or next available port)

### Build for Production

```bash
npm run build
```

## Running the Application

### Step 1: Start Backend
Open a terminal and navigate to the `server` folder:
```bash
cd server
npm install  # First time only
npm run dev
```

### Step 2: Start Frontend
Open another terminal and navigate to the `client` folder:
```bash
cd client
npm install  # First time only
npm run dev
```

### Step 3: Access the App
Open your browser and go to: `http://localhost:5173`

## Features

### Counter
- Display current counter value
- **Increment** button to increase counter by 1
- **Reset** button to set counter back to 0

### Tasks
- **Add Task**: Input field and button to create new tasks
- **View Tasks**: List of all tasks fetched from backend
- **Toggle Task**: Checkbox to mark tasks as complete/incomplete
- **API Integration**: All task operations sync with the backend

## Technologies Used

### Backend
- Node.js
- Express.js
- CORS middleware
- Nodemon (development)

### Frontend
- React 18
- Vite
- Axios
- CSS3

## Notes

- Make sure the backend server is running before starting the frontend
- The frontend calls the API at `http://localhost:3000/api`
- Tasks are stored in memory on the backend; data will be lost on server restart
- CORS is enabled to allow requests from the frontend

## Troubleshooting

**Frontend shows "Failed to load tasks"**
- Make sure the backend is running on port 3000
- Check browser console for error details

**Port already in use**
- Backend default: 3000
- Frontend default: 5173
- Change ports in `server/index.js` or `client/vite.config.js` if needed
