import { motion } from 'framer-motion'

const orb = {
  animate: {
    scale: [1, 1.15, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
  },
}

export default function Header({ total, completed }) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <header className="relative overflow-hidden px-6 py-10 text-center">
      {/* ambient orbs */}
      <motion.div
        variants={orb}
        animate="animate"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)' }}
      />
      <motion.div
        variants={orb}
        animate="animate"
        style={{ animationDelay: '2s', background: 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)' }}
        className="pointer-events-none absolute top-10 -right-20 w-72 h-72 rounded-full"
      />

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M3 8l3.5 3.5L13 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            TaskFlow
          </h1>
        </div>

        <p className="text-slate-400 text-sm mb-6">Personal Task Manager</p>

        {/* progress bar */}
        <div className="max-w-xs mx-auto">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>{completed} done</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
          <p className="text-xs text-slate-600 mt-1">{total} tasks total</p>
        </div>
      </motion.div>
    </header>
  )
}
