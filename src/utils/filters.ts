import type { MonthFilter, Transaction, TypeFilter } from '../types'

export function isInMonth(isoDate: string, month: string): boolean {
  return isoDate.slice(0, 7) === month
}

export function filterTransactions(
  list: Transaction[],
  typeFilter: TypeFilter,
  monthFilter: MonthFilter,
): Transaction[] {
  return list.filter((t) => {
    if (typeFilter !== 'all' && t.type !== typeFilter) return false
    if (monthFilter !== 'all' && !isInMonth(t.date, monthFilter)) return false
    return true
  })
}

export function sumByType(
  list: Transaction[],
  type: 'income' | 'expense',
): number {
  return list.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0)
}

/** Поиск по описанию и по названию своей категории (без учёта регистра) */
export function filterByDescription(
  list: Transaction[],
  query: string,
): Transaction[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter((t) => {
    const desc = t.description.toLowerCase()
    const custom = (t.customCategoryLabel ?? '').toLowerCase()
    return desc.includes(q) || custom.includes(q)
  })
}
