import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
})

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await api.get('/tasks')
        setTasks(response.data)
      } catch {
        setError('Failed to fetch tasks. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const handleAddTask = async (event) => {
    event.preventDefault()

    if (!title.trim()) {
      setError('Title is required.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const response = await api.post('/tasks', { title })
      setTasks((prevTasks) => [...prevTasks, response.data])
      setTitle('')
    } catch {
      setError('Failed to create task. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggleTask = async (taskId) => {
    setError('')

    try {
      const response = await api.patch(`/tasks/${taskId}`)
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === taskId ? response.data : task)),
      )
    } catch {
      setError('Failed to update task. Please try again.')
    }
  }

  const handleDeleteTask = async (taskId) => {
    setError('')

    try {
      await api.delete(`/tasks/${taskId}`)
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))
    } catch {
      setError('Failed to delete task. Please try again.')
    }
  }

  const handleStartEdit = (task) => {
    setEditingTaskId(task.id)
    setEditingTitle(task.title)
  }

  const handleCancelEdit = () => {
    setEditingTaskId(null)
    setEditingTitle('')
  }

  const handleSaveEdit = async (taskId) => {
    if (!editingTitle.trim()) {
      setError('Title is required.')
      return
    }

    setError('')

    try {
      const response = await api.put(`/tasks/${taskId}`, { title: editingTitle })
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === taskId ? response.data : task)),
      )
      handleCancelEdit()
    } catch {
      setError('Failed to edit task. Please try again.')
    }
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') {
      return task.completed
    }

    if (filter === 'incomplete') {
      return !task.completed
    }

    return true
  })

  return (
    <main className="app-shell">
      <section className="task-card">
        <header className="task-header">
          <h1>Task Manager</h1>
          <p>Plan your day. Finish what matters.</p>
        </header>

        <form className="task-form" onSubmit={handleAddTask}>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter task title"
            aria-label="Task title"
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Task'}
          </button>
        </form>

        <div className="filter-group" role="group" aria-label="Filter tasks">
          <button
            type="button"
            className={`filter-button ${filter === 'all' ? 'is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`filter-button ${filter === 'completed' ? 'is-active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button
            type="button"
            className={`filter-button ${filter === 'incomplete' ? 'is-active' : ''}`}
            onClick={() => setFilter('incomplete')}
          >
            Incomplete
          </button>
        </div>

        {loading && <p className="status-message">Loading tasks...</p>}
        {error && <p className="error-message">{error}</p>}

        {!loading && filteredTasks.length === 0 && (
          <p className="status-message">No tasks yet. Add one above.</p>
        )}

        {!loading && filteredTasks.length > 0 && (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className={`task-item ${task.completed ? 'is-completed' : ''}`}
              >
                {editingTaskId === task.id ? (
                  <div className="edit-row">
                    <input
                      type="text"
                      value={editingTitle}
                      onChange={(event) => setEditingTitle(event.target.value)}
                      aria-label="Edit task title"
                    />
                    <div className="action-group">
                      <button
                        type="button"
                        className="save-button"
                        onClick={() => handleSaveEdit(task.id)}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        className="cancel-button"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <label className="task-label">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleTask(task.id)}
                      />
                      <span>{task.title}</span>
                    </label>
                    <div className="action-group">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => handleStartEdit(task)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
