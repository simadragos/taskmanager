import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const priorityConfig = {
  High:   { badge: 'bg-red-500/20 text-red-400 border border-red-500/30',   dot: 'bg-red-400',   cls: 'priority-high' },
  Medium: { badge: 'bg-amber-500/20 text-amber-400 border border-amber-500/30', dot: 'bg-amber-400', cls: 'priority-medium' },
  Low:    { badge: 'bg-green-500/20 text-green-400 border border-green-500/30', dot: 'bg-green-400',  cls: 'priority-low' },
}

function parseDue(dateStr) {
  if (!dateStr) return null
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function formatDue(date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const cfg = priorityConfig[task.priority] || priorityConfig.Medium

  const due = parseDue(task.due_date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const isOverdue = due && due < today && !task.completed

  const createdDate = new Date(task.created_at).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short',
  })

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -40, scale: 0.95 }}
      whileHover={{ y: -2, transition: { duration: 0.15 } }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`glass rounded-2xl p-5 cursor-pointer group ${cfg.cls} ${task.completed ? 'opacity-60' : ''} ${isOverdue ? 'overdue' : ''}`}
    >
      <div className="flex items-start gap-4">
        {/* checkbox */}
        <motion.button
          onClick={() => onToggle(task.id)}
          whileTap={{ scale: 0.85 }}
          className="mt-0.5 flex-shrink-0"
        >
          <motion.div
            animate={{
              backgroundColor: task.completed ? '#6366f1' : 'transparent',
              borderColor: task.completed ? '#6366f1' : '#475569',
            }}
            className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
          >
            {task.completed && (
              <motion.svg
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-2.5 h-2.5 text-white"
                viewBox="0 0 10 8"
                fill="none"
              >
                <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </motion.svg>
            )}
          </motion.div>
        </motion.button>

        {/* content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-sm font-semibold ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
              {task.title}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.badge}`}>
              <span className={`inline-block w-1.5 h-1.5 rounded-full ${cfg.dot} mr-1`} />
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p className="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-2">{task.description}</p>
          )}

          <div className="flex items-center gap-3">
            <span className="text-slate-600 text-xs">{createdDate}</span>
            {due && (
              <span className={`text-xs font-medium flex items-center gap-1 ${isOverdue ? 'text-red-400' : 'text-slate-500'}`}>
                <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 flex-shrink-0">
                  <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M4 1v2M8 1v2M1 5h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                {isOverdue ? 'Overdue · ' : 'Due · '}{formatDue(due)}
              </span>
            )}
          </div>
        </div>

        {/* actions */}
        <div className="flex-shrink-0 flex items-center gap-1">
          <AnimatePresence mode="wait">
            {confirmDelete ? (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1"
              >
                <button
                  onClick={() => onDelete(task.id)}
                  className="px-2.5 py-1 rounded-lg bg-red-600/80 hover:bg-red-600 text-white text-xs font-medium transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1 rounded-lg bg-slate-700/60 hover:bg-slate-600/60 text-slate-300 text-xs font-medium transition-colors"
                >
                  Cancel
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="icons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onEdit(task)}
                  className="w-7 h-7 rounded-lg bg-slate-700/50 hover:bg-indigo-600/40 flex items-center justify-center text-slate-400 hover:text-indigo-300 transition-colors"
                  title="Edit"
                >
                  <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
                    <path d="M9.5 2L12 4.5L5 11.5H2.5V9L9.5 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setConfirmDelete(true)}
                  className="w-7 h-7 rounded-lg bg-slate-700/50 hover:bg-red-600/40 flex items-center justify-center text-slate-400 hover:text-red-400 transition-colors"
                  title="Delete"
                >
                  <svg viewBox="0 0 14 14" fill="none" className="w-3.5 h-3.5">
                    <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3 4l.8 7.5h6.4L11 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}
