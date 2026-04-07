import { Bar } from 'react-chartjs-2'
import type { MonthFilter } from '../types'
import type { Transaction } from '../types'

interface CashflowBarChartProps {
  transactions: Transaction[]
  monthFilter: MonthFilter
  isDark: boolean
}

function padMonth(y: number, m: number) {
  return `${y}-${String(m).padStart(2, '0')}`
}

/** Transactions already scoped to month or all */
export function CashflowBarChart({
  transactions,
  monthFilter,
  isDark,
}: CashflowBarChartProps) {
  const textMuted = isDark ? '#a1a1aa' : '#71717a'
  const grid = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)'
  const tooltipBg = isDark ? 'rgba(15,15,20,0.95)' : 'rgba(255,255,255,0.98)'
  const titleC = isDark ? '#f4f4f5' : '#18181b'
  let labels: string[] = []
  let income: number[] = []
  let expense: number[] = []

  if (monthFilter !== 'all') {
    const [y, mo] = monthFilter.split('-').map(Number)
    const lastDay = new Date(y, mo, 0).getDate()
    labels = Array.from({ length: lastDay }, (_, i) => String(i + 1))
    income = new Array(lastDay).fill(0)
    expense = new Array(lastDay).fill(0)
    for (const t of transactions) {
      const d = new Date(t.date + 'T12:00:00')
      if (d.getFullYear() !== y || d.getMonth() + 1 !== mo) continue
      const day = d.getDate() - 1
      if (t.type === 'income') income[day] += t.amount
      else expense[day] += t.amount
    }
  } else {
    const now = new Date()
    const months: string[] = []
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      months.push(padMonth(d.getFullYear(), d.getMonth() + 1))
    }
    labels = months.map((m) => {
      const [yy, mm] = m.split('-').map(Number)
      return new Intl.DateTimeFormat('ru-RU', {
        month: 'short',
        year: '2-digit',
      }).format(new Date(yy, mm - 1, 1))
    })
    income = new Array(12).fill(0)
    expense = new Array(12).fill(0)
    for (const t of transactions) {
      const key = t.date.slice(0, 7)
      const idx = months.indexOf(key)
      if (idx < 0) continue
      if (t.type === 'income') income[idx] += t.amount
      else expense[idx] += t.amount
    }
  }

  const hasData =
    income.some((n) => n > 0) || expense.some((n) => n > 0)

  if (!hasData) {
    return (
      <div className="flex h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 text-center text-zinc-500 dark:border-white/15 dark:bg-zinc-900/40 dark:text-zinc-500">
        <p className="text-sm">Нет данных для графика</p>
        <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-600">
          {monthFilter === 'all'
            ? 'Добавьте операции за последние месяцы'
            : 'Нет операций в этом месяце'}
        </p>
      </div>
    )
  }

  return (
    <div className="h-[300px] w-full">
      <Bar
        data={{
          labels,
          datasets: [
            {
              label: 'Доходы',
              data: income,
              backgroundColor: 'rgba(52, 211, 153, 0.65)',
              borderColor: 'rgba(16, 185, 129, 0.9)',
              borderWidth: 1,
              borderRadius: 6,
              maxBarThickness: monthFilter === 'all' ? 28 : 14,
            },
            {
              label: 'Расходы',
              data: expense,
              backgroundColor: 'rgba(251, 113, 133, 0.65)',
              borderColor: 'rgba(244, 63, 94, 0.85)',
              borderWidth: 1,
              borderRadius: 6,
              maxBarThickness: monthFilter === 'all' ? 28 : 14,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          scales: {
            x: {
              grid: { color: grid },
              ticks: { color: textMuted, maxRotation: 45, minRotation: 0 },
            },
            y: {
              beginAtZero: true,
              grid: { color: grid },
              ticks: {
                color: textMuted,
                callback: (v) =>
                  typeof v === 'number'
                    ? new Intl.NumberFormat('ru-RU', {
                        notation: 'compact',
                        maximumFractionDigits: 1,
                      }).format(v)
                    : '',
              },
            },
          },
          plugins: {
            legend: {
              labels: { color: textMuted, padding: 16, usePointStyle: true },
            },
            tooltip: {
              backgroundColor: tooltipBg,
              titleColor: titleC,
              bodyColor: textMuted,
              borderColor: grid,
              borderWidth: 1,
              padding: 12,
              callbacks: {
                label: (ctx) => {
                  const v = ctx.parsed.y
                  if (v == null) return ''
                  return ` ${ctx.dataset.label}: ${new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(v)}`
                },
              },
            },
          },
        }}
      />
    </div>
  )
}
