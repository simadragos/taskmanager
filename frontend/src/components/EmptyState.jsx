import { motion } from 'framer-motion'

const icons = {
  All: (
    <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
      <rect x="8" y="10" width="32" height="4" rx="2" fill="currentColor" opacity="0.2"/>
      <rect x="8" y="20" width="24" height="4" rx="2" fill="currentColor" opacity="0.15"/>
      <rect x="8" y="30" width="28" height="4" rx="2" fill="currentColor" opacity="0.1"/>
    </svg>
  ),
  Active: (
    <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
      <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  ),
  Completed: (
    <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
      <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
      <path d="M17 24l5 5 9-10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
    </svg>
  ),
}

const messages = {
  All:       { title: 'No tasks yet',           sub: 'Press + to add your first task' },
  Active:    { title: 'Nothing active',          sub: 'All tasks are completed' },
  Completed: { title: 'No completed tasks yet',  sub: '' },
}

export default function EmptyState({ filter }) {
  const { title, sub } = messages[filter] || messages.All

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className="flex flex-col items-center justify-center py-20 text-center px-6"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="text-slate-600 mb-5"
      >
        {icons[filter] || icons.All}
      </motion.div>
      <p className="text-slate-400 font-medium mb-1">{title}</p>
      {sub && <p className="text-slate-600 text-sm">{sub}</p>}
    </motion.div>
  )
}
