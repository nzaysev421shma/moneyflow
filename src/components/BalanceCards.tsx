import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react'
import { playIconTap } from '../utils/uiSound'

interface BalanceCardsProps {
  income: number
  expense: number
  balance: number
}

function formatMoney(n: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(n)
}

export function BalanceCards({ income, expense, balance }: BalanceCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div
        className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-md shadow-emerald-500/5 transition hover:border-emerald-300/60 dark:border-white/10 dark:from-emerald-500/15 dark:to-teal-600/5 dark:shadow-emerald-500/5 dark:hover:border-emerald-400/30"
        style={{ animationDelay: '0ms' }}
      >
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-400/25 blur-2xl transition group-hover:bg-emerald-400/35 dark:bg-emerald-500/20 dark:group-hover:bg-emerald-400/30" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Доходы</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-emerald-700 tabular-nums dark:text-emerald-300 sm:text-3xl">
              {formatMoney(income)}
            </p>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 ring-1 ring-emerald-500/25 transition hover:bg-emerald-500/25 dark:bg-emerald-500/20 dark:text-emerald-400 dark:ring-emerald-400/30"
            aria-label="Доходы"
            onClick={() => playIconTap('soft')}
          >
            <ArrowDownLeft className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-rose-50 to-white p-5 shadow-md shadow-rose-500/5 transition hover:border-rose-300/60 dark:border-white/10 dark:from-rose-500/15 dark:to-orange-600/5 dark:shadow-rose-500/5 dark:hover:border-rose-400/30">
        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-rose-400/25 blur-2xl transition group-hover:bg-rose-400/35 dark:bg-rose-500/20 dark:group-hover:bg-rose-400/30" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Расходы</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight text-rose-700 tabular-nums dark:text-rose-300 sm:text-3xl">
              {formatMoney(expense)}
            </p>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 ring-1 ring-rose-500/25 transition hover:bg-rose-500/25 dark:bg-rose-500/20 dark:text-rose-400 dark:ring-rose-400/30"
            aria-label="Расходы"
            onClick={() => playIconTap('soft')}
          >
            <ArrowUpRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>

      <div className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-violet-50 via-fuchsia-50/80 to-indigo-50 p-5 shadow-md shadow-violet-500/10 transition hover:border-violet-300/60 dark:border-white/10 dark:from-violet-500/20 dark:via-fuchsia-500/10 dark:to-indigo-600/10 dark:shadow-violet-500/10 dark:hover:border-violet-400/30 sm:col-span-1">
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/25" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Баланс</p>
            <p
              className={`mt-1 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
                balance >= 0
                  ? 'text-violet-800 dark:text-violet-200'
                  : 'text-amber-700 dark:text-amber-300'
              }`}
            >
              {formatMoney(balance)}
            </p>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-700 ring-1 ring-violet-500/25 transition hover:bg-violet-500/25 dark:bg-violet-500/25 dark:text-violet-300 dark:ring-violet-400/40"
            aria-label="Баланс"
            onClick={() => playIconTap('soft')}
          >
            <Wallet className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
