import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const panel = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 350, damping: 28 } },
  exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.18 } },
}

export default function TaskModal({ open, onClose, onSave, editTask }) {
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium', due_date: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title,
        description: editTask.description || '',
        priority: editTask.priority,
        due_date: editTask.due_date || '',
      })
    } else {
      setForm({ title: '', description: '', priority: 'Medium', due_date: '' })
    }
    setError('')
  }, [editTask, open])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) { setError('Title is required.'); return }
    onSave(form)
    onClose()
  }

  const priorities = ['High', 'Medium', 'Low']
  const priorityColors = {
    High:   'border-red-500 bg-red-500/20 text-red-300',
    Medium: 'border-amber-500 bg-amber-500/20 text-amber-300',
    Low:    'border-green-500 bg-green-500/20 text-green-300',
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={overlay}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
        >
          <motion.div
            variants={panel}
            onClick={e => e.stopPropagation()}
            className="glass w-full max-w-md rounded-2xl p-6 glow-indigo"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold text-slate-100">
                {editTask ? 'Edit Task' : 'New Task'}
              </h2>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-7 h-7 rounded-lg bg-slate-700/60 text-slate-400 hover:text-white flex items-center justify-center"
              >
                <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                  <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* title */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Title *</label>
                <input
                  autoFocus
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  placeholder="What needs to be done?"
                  className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
              </div>

              {/* description */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Add details..."
                  rows={3}
                  className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                />
              </div>

              {/* due date */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Due Date</label>
                <input
                  type="date"
                  value={form.due_date}
                  onChange={e => set('due_date', e.target.value)}
                  className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition-colors [color-scheme:dark]"
                />
              </div>

              {/* priority */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Priority</label>
                <div className="flex gap-2">
                  {priorities.map(p => (
                    <motion.button
                      key={p}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => set('priority', p)}
                      className={`flex-1 py-2 rounded-xl text-xs font-medium border transition-all ${
                        form.priority === p ? priorityColors[p] : 'border-slate-700 text-slate-500 hover:border-slate-500'
                      }`}
                    >
                      {p}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all glow-indigo"
              >
                {editTask ? 'Save Changes' : 'Add Task'}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
