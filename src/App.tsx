import { useMemo, useState } from 'react'
import { Moon, PlusCircle, Sparkles, Sun } from 'lucide-react'
import { AddTransactionModal } from './components/AddTransactionModal'
import { BalanceCards } from './components/BalanceCards'
import { CashflowBarChart } from './components/CashflowBarChart'
import { ExpensePieChart } from './components/ExpensePieChart'
import { FiltersBar } from './components/FiltersBar'
import { SearchBar } from './components/SearchBar'
import { TransactionList } from './components/TransactionList'
import { useTheme } from './hooks/useTheme'
import { useTransactions } from './hooks/useTransactions'
import type { MonthFilter, TypeFilter } from './types'
import { filterByDescription, filterTransactions, sumByType } from './utils/filters'
import { getMonthSelectOptions } from './utils/monthOptions'
import { playIconTap } from './utils/uiSound'

function currentMonthValue(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export default function App() {
  const { transactions, add, remove } = useTransactions()
  const { toggleTheme, isDark } = useTheme()
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')
  const [monthFilter, setMonthFilter] = useState<MonthFilter>(currentMonthValue)
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalKey, setModalKey] = useState(0)

  function openModal() {
    playIconTap('bright')
    setModalKey((k) => k + 1)
    setModalOpen(true)
  }

  const monthOptions = useMemo(() => getMonthSelectOptions(), [])

  const filteredList = useMemo(
    () => filterTransactions(transactions, typeFilter, monthFilter),
    [transactions, typeFilter, monthFilter],
  )

  const listAfterSearch = useMemo(
    () => filterByDescription(filteredList, searchQuery),
    [filteredList, searchQuery],
  )

  const forChartsMonth = useMemo(
    () => filterTransactions(transactions, 'all', monthFilter),
    [transactions, monthFilter],
  )

  const income = sumByType(filteredList, 'income')
  const expense = sumByType(filteredList, 'expense')
  const balance = income - expense

  const sortedList = useMemo(() => {
    return [...listAfterSearch].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    )
  }, [listAfterSearch])

  const pieTransactions = useMemo(() => {
    return forChartsMonth.filter((t) => t.type === 'expense')
  }, [forChartsMonth])

  const barTransactions = useMemo(() => {
    if (monthFilter === 'all') return transactions
    return forChartsMonth
  }, [transactions, monthFilter, forChartsMonth])

  return (
    <div className="min-h-screen bg-slate-50 bg-[linear-gradient(180deg,#fafafa_0%,#f4f4f5_100%)] text-zinc-900 dark:bg-[#0a0a0f] dark:bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(124,58,237,0.22),transparent_50%),radial-gradient(ellipse_80%_50%_at_100%_50%,rgba(236,72,153,0.08),transparent),linear-gradient(180deg,#0a0a0f_0%,#0c0c14_100%)] dark:text-zinc-100">
      <header className="border-b border-zinc-200/80 bg-white/70 backdrop-blur-xl dark:border-white/5 dark:bg-zinc-950/40">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:py-8">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => playIconTap('soft')}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/30 transition hover:scale-[1.02] active:scale-[0.98]"
              aria-label="MoneyFlow"
            >
              <Sparkles className="h-6 w-6 text-white" aria-hidden />
            </button>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-widest text-violet-600 dark:text-violet-400/90">
                2026
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                MoneyFlow
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-500">Трекер доходов и расходов</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                playIconTap('bright')
                toggleTheme()
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white text-zinc-600 shadow-sm transition hover:bg-zinc-50 hover:text-violet-600 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-amber-300"
              aria-label={isDark ? 'Светлая тема' : 'Тёмная тема'}
            >
              {isDark ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:from-violet-500 hover:to-fuchsia-500 active:scale-[0.98]"
            >
              <PlusCircle className="h-5 w-5" />
              Добавить операцию
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 pb-28 sm:pb-12">
        <FiltersBar
          typeFilter={typeFilter}
          onTypeChange={setTypeFilter}
          monthFilter={monthFilter}
          onMonthChange={setMonthFilter}
          monthOptions={monthOptions}
        />

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <BalanceCards income={income} expense={expense} balance={balance} />

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/40 sm:p-6">
            <h2 className="mb-1 text-lg font-semibold text-zinc-900 dark:text-white">
              Расходы по категориям
            </h2>
            <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-500">
              Доля расходов за выбранный период
            </p>
            <ExpensePieChart expenses={pieTransactions} isDark={isDark} />
          </div>
          <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/40 sm:p-6">
            <h2 className="mb-1 text-lg font-semibold text-zinc-900 dark:text-white">
              Доходы и расходы
            </h2>
            <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-500">
              {monthFilter === 'all'
                ? 'По месяцам (последние 12)'
                : 'По дням выбранного месяца'}
            </p>
            <CashflowBarChart
              transactions={barTransactions}
              monthFilter={monthFilter}
              isDark={isDark}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-zinc-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/40 sm:p-6">
          <h2 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-white">История</h2>
          <TransactionList
            items={sortedList}
            onRemove={remove}
            searchActive={searchQuery.trim().length > 0}
            countBeforeSearch={filteredList.length}
          />
        </section>
      </main>

      <AddTransactionModal
        key={modalKey}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={add}
      />

      <button
        type="button"
        onClick={openModal}
        className="fixed bottom-6 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-xl shadow-violet-500/40 transition active:scale-95 sm:hidden"
        aria-label="Добавить операцию"
      >
        <PlusCircle className="h-7 w-7" />
      </button>
    </div>
  )
}
