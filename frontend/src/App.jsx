import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import TaskCard from './components/TaskCard'
import TaskModal from './components/TaskModal'
import EmptyState from './components/EmptyState'
import './index.css'

const API = '/api/tasks'

export default function App() {
  const [tasks, setTasks]               = useState([])
  const [loading, setLoading]           = useState(true)
  const [modalOpen, setModalOpen]       = useState(false)
  const [editTask, setEditTask]         = useState(null)
  const [filter, setFilter]             = useState('All')
  const [priorityFilter, setPriority]   = useState('All')
  const [search, setSearch]             = useState('')

  /* ── fetch ── */
  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(data => { setTasks(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  /* ── derived list ── */
  const visible = tasks.filter(t => {
    const statusOk =
      filter === 'All'       ? true :
      filter === 'Active'    ? !t.completed :
                               !!t.completed
    const priorityOk = priorityFilter === 'All' || t.priority === priorityFilter
    const q = search.trim().toLowerCase()
    const searchOk = !q ||
      t.title.toLowerCase().includes(q) ||
      (t.description && t.description.toLowerCase().includes(q))
    return statusOk && priorityOk && searchOk
  })

  const completed = tasks.filter(t => t.completed).length

  /* ── CRUD ── */
  const addTask = async (form) => {
    const res  = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    const task = await res.json()
    setTasks(prev => [task, ...prev])
  }

  const updateTask = async (form) => {
    const res  = await fetch(`${API}/${editTask.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    const task = await res.json()
    setTasks(prev => prev.map(t => t.id === task.id ? task : t))
    setEditTask(null)
  }

  const toggleTask = async (id) => {
    const res  = await fetch(`${API}/${id}/toggle`, { method: 'PATCH' })
    const task = await res.json()
    setTasks(prev => prev.map(t => t.id === task.id ? task : t))
  }

  const deleteTask = async (id) => {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const openEdit = (task) => { setEditTask(task); setModalOpen(true) }
  const closeModal = () => { setModalOpen(false); setEditTask(null) }
  const handleSave = (form) => editTask ? updateTask(form) : addTask(form)

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)' }}>
      <div className="max-w-xl mx-auto pb-24">
        <Header total={tasks.length} completed={completed} />

        <FilterBar
          filter={filter} setFilter={setFilter}
          priorityFilter={priorityFilter} setPriorityFilter={setPriority}
          search={search} setSearch={setSearch}
        />

        {/* task list */}
        <div className="px-6 space-y-3">
          {loading ? (
            <div className="flex justify-center py-16">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-6 h-6 rounded-full border-2 border-indigo-500 border-t-transparent"
              />
            </div>
          ) : visible.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            <AnimatePresence mode="popLayout">
              {visible.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, scale: 0.95 }}
                  transition={{ delay: i * 0.04, type: 'spring', stiffness: 350, damping: 28 }}
                >
                  <TaskCard
                    task={task}
                    onToggle={toggleTask}
                    onEdit={openEdit}
                    onDelete={deleteTask}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setModalOpen(true)}
        className="fixed bottom-7 right-7 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-2xl shadow-lg glow-indigo flex items-center justify-center z-40"
        style={{ boxShadow: '0 0 30px rgba(99,102,241,0.5)' }}
      >
        <motion.span
          animate={{ rotate: modalOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="leading-none"
        >
          +
        </motion.span>
      </motion.button>

      <TaskModal
        open={modalOpen}
        onClose={closeModal}
        onSave={handleSave}
        editTask={editTask}
      />
    </div>
  )
}
