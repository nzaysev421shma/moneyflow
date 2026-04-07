import { Trash2 } from 'lucide-react'
import type { Transaction } from '../types'
import { getCategory, getCategoryDisplayLabel } from '../categories'
import { playIconDelete, playIconTap } from '../utils/uiSound'

interface TransactionListProps {
  items: Transaction[]
  onRemove: (id: string) => void
  searchActive: boolean
  /** Сколько операций было до фильтра по описанию */
  countBeforeSearch: number
}

function formatMoney(n: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(n)
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso + 'T12:00:00'))
}

export function TransactionList({
  items,
  onRemove,
  searchActive,
  countBeforeSearch,
}: TransactionListProps) {
  if (items.length === 0) {
    if (searchActive && countBeforeSearch > 0) {
      return (
        <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 py-16 text-center dark:border-white/15 dark:bg-zinc-900/30">
          <p className="text-zinc-600 dark:text-zinc-400">Нет совпадений по описанию</p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">
            Попробуйте другой запрос или сбросьте поиск
          </p>
        </div>
      )
    }
    return (
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 py-16 text-center dark:border-white/15 dark:bg-zinc-900/30">
        <p className="text-zinc-600 dark:text-zinc-500">Операций пока нет</p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-600">
          Нажмите «Добавить», чтобы создать первую запись
        </p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {items.map((t, i) => {
        const cat = getCategory(t.categoryId)
        const displayLabel = getCategoryDisplayLabel(t)
        const Icon = cat.icon
        const isInc = t.type === 'income'
        return (
          <li
            key={t.id}
            className="animate-slide-up flex items-center gap-3 rounded-xl border border-zinc-200/80 bg-white/90 p-3 backdrop-blur-sm transition hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-white/15"
            style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
          >
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-zinc-200/80 dark:ring-white/10"
              style={{
                backgroundColor: `${cat.color}22`,
                color: cat.color,
              }}
              aria-label={`Категория: ${displayLabel}`}
              onClick={() => playIconTap('soft')}
            >
              <Icon className="h-5 w-5" aria-hidden />
            </button>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">{displayLabel}</span>
                <span className="text-xs text-zinc-500 dark:text-zinc-500">{formatDate(t.date)}</span>
              </div>
              {t.description ? (
                <p className="truncate text-sm text-zinc-600 dark:text-zinc-400">{t.description}</p>
              ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span
                className={`text-right text-base font-semibold tabular-nums sm:text-lg ${
                  isInc ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {isInc ? '+' : '−'}
                {formatMoney(t.amount)}
              </span>
              <button
                type="button"
                onClick={() => {
                  playIconDelete()
                  onRemove(t.id)
                }}
                className="rounded-lg p-2 text-zinc-400 transition hover:bg-rose-500/15 hover:text-rose-600 dark:text-zinc-500 dark:hover:text-rose-400"
                aria-label="Удалить операцию"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
