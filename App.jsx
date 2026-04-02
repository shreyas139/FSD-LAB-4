import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_BASE_URL = 'http://localhost:3000/api'

function App() {
  // Counter state
  const [counter, setCounter] = useState(0)

  // Tasks state
  const [tasks, setTasks] = useState([])
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch tasks on mount
  useEffect(() => {
    fetchTasks()
  }, [])

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(`${API_BASE_URL}/tasks`)
      setTasks(response.data)
    } catch (err) {
      setError('Failed to load tasks. Make sure backend is running on http://localhost:3000')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // Add new task
  const handleAddTask = async (e) => {
    e.preventDefault()

    if (!newTaskTitle.trim()) {
      alert('Please enter a task title')
      return
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/tasks`, {
        title: newTaskTitle
      })
      setTasks([...tasks, response.data])
      setNewTaskTitle('')
    } catch (err) {
      setError('Failed to add task')
      console.error(err)
    }
  }

  // Toggle task completion
  const handleToggleTask = async (taskId) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/tasks/${taskId}/toggle`)
      setTasks(tasks.map(task => task.id === taskId ? response.data : task))
    } catch (err) {
      setError('Failed to toggle task')
      console.error(err)
    }
  }

  // Reset counter
  const handleResetCounter = () => {
    setCounter(0)
  }

  return (
    <div className="container">
      <h1>Counter & Tasks App</h1>

      {/* Counter Section */}
      <section className="section counter-section">
        <h2>Counter</h2>
        <div className="counter-display">
          <p className="counter-value">{counter}</p>
        </div>
        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => setCounter(counter + 1)}
          >
            Increment
          </button>
          <button
            className="btn btn-secondary"
            onClick={handleResetCounter}
          >
            Reset
          </button>
        </div>
      </section>

      {/* Tasks Section */}
      <section className="section tasks-section">
        <h2>Tasks</h2>

        {error && <div className="error-message">{error}</div>}

        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="add-task-form">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Enter task title..."
            className="input-field"
          />
          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </form>

        {/* Task List */}
        {loading ? (
          <p className="loading">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="no-tasks">No tasks yet. Create one to get started!</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className="task-checkbox"
                />
                <span className="task-title">{task.title}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default App
