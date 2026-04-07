import { Doughnut } from 'react-chartjs-2'
import { getCategory, getCategoryDisplayLabel } from '../categories'
import type { Transaction } from '../types'

interface ExpensePieChartProps {
  expenses: Transaction[]
  isDark: boolean
}

export function ExpensePieChart({ expenses, isDark }: ExpensePieChartProps) {
  const textMuted = isDark ? '#a1a1aa' : '#71717a'
  const grid = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)'
  const tooltipBg = isDark ? 'rgba(15,15,20,0.95)' : 'rgba(255,255,255,0.98)'
  const titleC = isDark ? '#f4f4f5' : '#18181b'
  const buckets = new Map<
    string,
    { label: string; color: string; amount: number }
  >()
  for (const t of expenses) {
    if (t.type !== 'expense') continue
    const key =
      t.categoryId === 'other' && t.customCategoryLabel?.trim()
        ? `other::${t.customCategoryLabel.trim()}`
        : t.categoryId
    const label = getCategoryDisplayLabel(t)
    const color = getCategory(t.categoryId).color
    const prev = buckets.get(key)
    if (prev) prev.amount += t.amount
    else buckets.set(key, { label, color, amount: t.amount })
  }

  const entries = [...buckets.entries()].filter(([, v]) => v.amount > 0)
  const labels = entries.map(([, v]) => v.label)
  const dataVals = entries.map(([, v]) => v.amount)
  const colors = entries.map(([, v]) => v.color)

  if (entries.length === 0) {
    return (
      <div className="flex h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50/80 text-center text-zinc-500 dark:border-white/15 dark:bg-zinc-900/40 dark:text-zinc-500">
        <p className="text-sm">Нет расходов за выбранный период</p>
        <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-600">
          Добавьте операцию или смените фильтр
        </p>
      </div>
    )
  }

  return (
    <div className="h-[280px] w-full">
      <Doughnut
        data={{
          labels,
          datasets: [
            {
              data: dataVals,
              backgroundColor: colors.map((c) => c + 'cc'),
              borderColor: colors.map((c) => c),
              borderWidth: 2,
              hoverOffset: 8,
            },
          ],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: textMuted,
                padding: 14,
                usePointStyle: true,
                font: { size: 11 },
              },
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
                  const v = ctx.parsed
                  return ` ${new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(v)}`
                },
              },
            },
          },
        }}
      />
    </div>
  )
}
