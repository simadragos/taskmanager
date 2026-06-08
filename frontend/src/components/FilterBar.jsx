import { motion } from 'framer-motion'

const filters = ['All', 'Active', 'Completed']
const priorities = ['All', 'High', 'Medium', 'Low']

export default function FilterBar({ filter, setFilter, priorityFilter, setPriorityFilter, search, setSearch }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="px-6 mb-6 flex flex-col gap-3"
    >
      {/* search */}
      <div className="relative">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none"
        >
          <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search tasks..."
          className="w-full glass-light rounded-xl pl-9 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
              <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {/* status + priority filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="glass-light rounded-xl p-1 flex gap-1 flex-1">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="relative flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors"
            >
              {filter === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 bg-indigo-600 rounded-lg"
                  transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
                />
              )}
              <span className={`relative z-10 ${filter === f ? 'text-white' : 'text-slate-400'}`}>{f}</span>
            </button>
          ))}
        </div>

        <div className="glass-light rounded-xl p-1 flex gap-1">
          {priorities.map(p => {
            const colors = { High: 'bg-red-600', Medium: 'bg-amber-500', Low: 'bg-green-600', All: 'bg-slate-600' }
            return (
              <button
                key={p}
                onClick={() => setPriorityFilter(p)}
                className="relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors"
              >
                {priorityFilter === p && (
                  <motion.span
                    layoutId="priority-pill"
                    className={`absolute inset-0 rounded-lg ${colors[p]}`}
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.4 }}
                  />
                )}
                <span className={`relative z-10 ${priorityFilter === p ? 'text-white' : 'text-slate-400'}`}>{p}</span>
              </button>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
