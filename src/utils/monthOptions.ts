/** YYYY-MM options: 2026-01 … current month + 1 year ahead, plus 'all' */
export function getMonthSelectOptions(): { value: string; label: string }[] {
  const out: { value: string; label: string }[] = []
  const start = new Date(2026, 0, 1)
  const end = new Date()
  end.setMonth(end.getMonth() + 12)

  const fmt = new Intl.DateTimeFormat('ru-RU', {
    month: 'long',
    year: 'numeric',
  })

  for (let d = new Date(start); d <= end; d.setMonth(d.getMonth() + 1)) {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const value = `${y}-${m}`
    const label = fmt.format(d).replace(/^./, (c) => c.toUpperCase())
    out.push({ value, label })
  }

  return out.reverse()
}
