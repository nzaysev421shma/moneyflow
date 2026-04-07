import { Calendar, Filter } from 'lucide-react'
import type { MonthFilter, TypeFilter } from '../types'
import { playIconTap } from '../utils/uiSound'

interface FiltersBarProps {
  typeFilter: TypeFilter
  onTypeChange: (v: TypeFilter) => void
  monthFilter: MonthFilter
  onMonthChange: (v: MonthFilter) => void
  monthOptions: { value: string; label: string }[]
}

export function FiltersBar({
  typeFilter,
  onTypeChange,
  monthFilter,
  onMonthChange,
  monthOptions,
}: FiltersBarProps) {
  const types: { id: TypeFilter; label: string }[] = [
    { id: 'all', label: 'Все' },
    { id: 'income', label: 'Доходы' },
    { id: 'expense', label: 'Расходы' },
  ]

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-zinc-200/80 bg-white/80 p-4 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/50 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
        <button
          type="button"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-violet-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-violet-300"
          aria-label="Фильтр типа"
          onClick={() => playIconTap('soft')}
        >
          <Filter className="h-4 w-4" aria-hidden />
        </button>
        <span className="text-sm font-medium">Тип операций</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playIconTap('soft')
              onTypeChange(t.id)
            }}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              typeFilter === t.id
                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25 dark:shadow-violet-500/25'
                : 'bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200/80 hover:bg-zinc-200/80 dark:bg-zinc-800/80 dark:text-zinc-300 dark:ring-white/5 dark:hover:bg-zinc-700/80'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:max-w-xs sm:flex-row sm:items-center sm:justify-end sm:gap-3">
        <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          <button
            type="button"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-violet-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-violet-300"
            aria-label="Период"
            onClick={() => playIconTap('soft')}
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden />
          </button>
          <span className="text-sm font-medium whitespace-nowrap">Период</span>
        </div>
        <select
          value={monthFilter}
          onChange={(e) => {
            playIconTap('soft')
            onMonthChange(e.target.value as MonthFilter)
          }}
          className="w-full min-w-0 rounded-xl border border-zinc-200/80 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none ring-violet-500/50 focus:ring-2 dark:border-white/10 dark:bg-zinc-950/80 dark:text-zinc-100"
        >
          <option value="all">Весь период</option>
          {monthOptions.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
