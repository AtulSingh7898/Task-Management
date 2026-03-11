import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTasks } from '../hooks/useTasks'
import Navbar from '../components/Navbar'
import TaskList from '../components/TaskList'
import TaskModal from '../components/TaskModal'
import FilterBar from '../components/FilterBar'
import StatsBar from '../components/StatsBar'
import styles from './Dashboard.module.css'

export default function DashboardPage() {
  const { user } = useAuth()
  const { tasks, summary, loading, fetchTasks, createTask, updateTask, toggleTask, deleteTask } = useTasks()

  // Filter/search state
  const [filter, setFilter] = useState('all') // all | pending | completed
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('createdAt')
  const [priority, setPriority] = useState('')

  // Modal state
  const [showModal, setShowModal] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  // Load tasks whenever filters change
  const load = useCallback(() => {
    const params = { sortBy, order: 'desc' }
    if (filter !== 'all') params.status = filter
    if (search.trim()) params.search = search.trim()
    if (priority) params.priority = priority
    fetchTasks(params)
  }, [filter, search, sortBy, priority, fetchTasks])

  useEffect(() => {
    const timeout = setTimeout(load, search ? 350 : 0)
    return () => clearTimeout(timeout)
  }, [load, search])

  const openCreate = () => { setEditingTask(null); setShowModal(true) }
  const openEdit = (task) => { setEditingTask(task); setShowModal(true) }
  const closeModal = () => { setShowModal(false); setEditingTask(null) }

  const handleSave = async (data) => {
    if (editingTask) {
      await updateTask(editingTask._id, data)
    } else {
      await createTask(data)
    }
    closeModal()
    load()
  }

  return (
    <div className={styles.page}>
      <Navbar user={user} />

      <main className={`container ${styles.main}`}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.greeting}>
              Hey, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className={styles.subtext}>Here's what needs to get done.</p>
          </div>
          <button className="btn btn-primary" onClick={openCreate}>
            <span style={{fontSize:18}}>+</span> New Task
          </button>
        </div>

        {/* Stats */}
        <StatsBar summary={summary} />

        {/* Filters */}
        <FilterBar
          filter={filter} setFilter={setFilter}
          search={search} setSearch={setSearch}
          sortBy={sortBy} setSortBy={setSortBy}
          priority={priority} setPriority={setPriority}
        />

        {/* Task list */}
        <TaskList
          tasks={tasks}
          loading={loading}
          onToggle={toggleTask}
          onEdit={openEdit}
          onDelete={deleteTask}
        />
      </main>

      {/* Task create/edit modal */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={closeModal}
        />
      )}
    </div>
  )
}
