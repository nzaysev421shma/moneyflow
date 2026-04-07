import { useEffect, useId, useRef, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Wallet2,
  X,
} from 'lucide-react'
import { CATEGORIES } from '../categories'
import type { CategoryId, Transaction, TransactionType } from '../types'
import { playIconTap } from '../utils/uiSound'

interface AddTransactionModalProps {
  open: boolean
  onClose: () => void
  onAdd: (data: Omit<Transaction, 'id' | 'createdAt'>) => void
}

function todayIso() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/\s/g, '').replace(',', '.')
  if (cleaned === '') return null
  const n = Number.parseFloat(cleaned)
  if (!Number.isFinite(n) || n <= 0) return null
  return Math.round(n * 100) / 100
}

export function AddTransactionModal({
  open,
  onClose,
  onAdd,
}: AddTransactionModalProps) {
  const titleId = useId()
  const amountInputRef = useRef<HTMLInputElement>(null)
  const [type, setType] = useState<TransactionType>('expense')
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState<CategoryId>('food')
  const [customCategoryLabel, setCustomCategoryLabel] = useState('')
  const [date, setDate] = useState(todayIso)
  const [description, setDescription] = useState('')
  const [amountError, setAmountError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const t = window.setTimeout(() => amountInputRef.current?.focus(), 100)
    return () => window.clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        playIconTap('soft')
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  function closeModal() {
    playIconTap('soft')
    onClose()
  }

  function selectType(next: TransactionType) {
    playIconTap('soft')
    setType(next)
    setCategoryId(next === 'income' ? 'salary' : 'food')
    setCustomCategoryLabel('')
    setAmountError(null)
  }

  function handleAmountChange(v: string) {
    const filtered = v.replace(/[^\d.,\s]/g, '')
    setAmount(filtered)
    if (amountError) setAmountError(null)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const num = parseAmount(amount)
    if (num === null) {
      setAmountError('Введите сумму больше нуля')
      amountInputRef.current?.focus()
      return
    }

    playIconTap('bright')
    onAdd({
      type,
      amount: num,
      categoryId,
      customCategoryLabel:
        categoryId === 'other' && customCategoryLabel.trim()
          ? customCategoryLabel.trim()
          : undefined,
      date,
      description: description.trim(),
    })
    setAmount('')
    setDescription('')
    setCustomCategoryLabel('')
    setCategoryId('food')
    setType('expense')
    setAmountError(null)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-stretch lg:justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="animate-backdrop-in absolute inset-0 bg-black/50 backdrop-blur-md dark:bg-black/65"
        onClick={closeModal}
        aria-label="Закрыть"
      />

      <div
        className="animate-sheet-from-bottom relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[1.35rem] border border-zinc-200/90 border-b-0 bg-gradient-to-b from-white via-slate-50 to-zinc-100 shadow-2xl shadow-zinc-400/30 dark:border-white/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 dark:shadow-black/50 lg:animate-slide-in-right lg:max-h-none lg:h-full lg:max-w-[26rem] lg:rounded-none lg:rounded-l-[1.35rem] lg:border-b lg:border-r-0 lg:border-t"
        style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        <header className="shrink-0 border-b border-zinc-200/80 px-5 pb-4 pt-5 dark:border-white/10 sm:px-6 sm:pt-6">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-zinc-300/80 dark:bg-white/15 lg:hidden" aria-hidden />
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-fuchsia-600/15 ring-1 ring-violet-200/80 dark:from-violet-500/30 dark:to-fuchsia-600/20 dark:ring-white/10"
                aria-label="Операция"
                onClick={() => playIconTap('soft')}
              >
                <Wallet2 className="h-5 w-5 text-violet-600 dark:text-violet-300" aria-hidden />
              </button>
              <div>
                <h2
                  id={titleId}
                  className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-xl"
                >
                  Новая операция
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-500">
                  Заполните поля и нажмите «Добавить»
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="shrink-0 rounded-xl p-2.5 text-zinc-500 transition hover:bg-zinc-200/80 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
              aria-label="Закрыть"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 [scrollbar-width:thin] [scrollbar-color:rgba(0,0,0,0.12)_transparent] dark:[scrollbar-color:rgba(255,255,255,0.12)_transparent]">
            <div>
              <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Тип операции
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => selectType('income')}
                  className={`flex flex-col items-center gap-2 rounded-2xl px-4 py-5 text-center transition ${
                    type === 'income'
                      ? 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-900/30 ring-2 ring-emerald-400/50 dark:shadow-emerald-900/40'
                      : 'bg-zinc-100 text-zinc-500 ring-1 ring-zinc-200/90 hover:bg-zinc-200/80 hover:text-zinc-800 dark:bg-zinc-800/90 dark:text-zinc-400 dark:ring-white/10 dark:hover:bg-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  <ArrowDownLeft
                    className={`h-8 w-8 ${type === 'income' ? 'text-white' : 'text-zinc-400 dark:text-zinc-500'}`}
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-sm font-bold sm:text-base">Доход</span>
                  <span className="text-[11px] font-normal opacity-80 sm:text-xs">Поступление денег</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectType('expense')}
                  className={`flex flex-col items-center gap-2 rounded-2xl px-4 py-5 text-center transition ${
                    type === 'expense'
                      ? 'bg-gradient-to-br from-rose-600 to-red-800 text-white shadow-lg shadow-rose-900/30 ring-2 ring-rose-400/50 dark:shadow-rose-900/40'
                      : 'bg-zinc-100 text-zinc-500 ring-1 ring-zinc-200/90 hover:bg-zinc-200/80 hover:text-zinc-800 dark:bg-zinc-800/90 dark:text-zinc-400 dark:ring-white/10 dark:hover:bg-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  <ArrowUpRight
                    className={`h-8 w-8 ${type === 'expense' ? 'text-white' : 'text-zinc-400 dark:text-zinc-500'}`}
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="text-sm font-bold sm:text-base">Расход</span>
                  <span className="text-[11px] font-normal opacity-80 sm:text-xs">Трата денег</span>
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="tx-amount"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
              >
                Сумма, ₽
              </label>
              <input
                ref={amountInputRef}
                id="tx-amount"
                type="text"
                name="amount"
                inputMode="decimal"
                autoComplete="transaction-amount"
                enterKeyHint="done"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                placeholder="0"
                aria-invalid={amountError ? true : undefined}
                aria-describedby={amountError ? 'amount-err' : undefined}
                className={`w-full rounded-2xl border bg-white px-4 py-4 text-2xl font-semibold tabular-nums tracking-tight text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:ring-2 dark:bg-zinc-900/90 dark:text-white dark:placeholder:text-zinc-600 ${
                  amountError
                    ? 'border-rose-500/60 ring-rose-500/30 focus:ring-rose-500/40 dark:border-rose-500/60'
                    : 'border-zinc-200 focus:border-violet-500/40 focus:ring-violet-500/40 dark:border-white/10 dark:focus:border-violet-500/40'
                }`}
              />
              {amountError ? (
                <p id="amount-err" className="mt-2 text-sm text-rose-600 dark:text-rose-400" role="alert">
                  {amountError}
                </p>
              ) : (
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-600">
                  Можно ввести с клавиатуры, например 1500 или 99,50
                </p>
              )}
            </div>

            <div>
              <span className="mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Категория
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="listbox" aria-label="Категория">
                {CATEGORIES.map((c) => {
                  const Icon = c.icon
                  const selected = categoryId === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        playIconTap('soft')
                        setCategoryId(c.id)
                        if (c.id !== 'other') setCustomCategoryLabel('')
                      }}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                        selected
                          ? 'text-zinc-900 dark:text-zinc-50'
                          : 'bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200/80 hover:bg-zinc-200/70 hover:ring-zinc-300 dark:bg-zinc-800/60 dark:text-zinc-300 dark:ring-white/5 dark:hover:bg-zinc-800 dark:hover:ring-white/10'
                      }`}
                      style={
                        selected
                          ? {
                              backgroundColor: `${c.color}20`,
                              boxShadow: `0 0 0 2px ${c.color}99`,
                            }
                          : undefined
                      }
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-zinc-200/80 dark:ring-white/10"
                        style={{
                          backgroundColor: `${c.color}22`,
                          color: c.color,
                        }}
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 leading-tight">{c.label}</span>
                    </button>
                  )
                })}
              </div>

              {categoryId === 'other' ? (
                <div className="mt-4">
                  <label
                    htmlFor="tx-custom-category"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
                  >
                    Своя категория
                  </label>
                  <input
                    id="tx-custom-category"
                    type="text"
                    name="customCategory"
                    value={customCategoryLabel}
                    onChange={(e) => setCustomCategoryLabel(e.target.value)}
                    placeholder="Например: подписки, хобби, питомец…"
                    maxLength={48}
                    autoComplete="off"
                    className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/40 placeholder:text-zinc-400 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-100 dark:placeholder:text-zinc-600"
                  />
                  <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-600">
                    Если оставить пустым, в списке будет «Прочее»
                  </p>
                </div>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="tx-desc"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
              >
                Описание
              </label>
              <textarea
                id="tx-desc"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Например: обед в кафе, метро, премия…"
                className="w-full resize-none rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/40 placeholder:text-zinc-400 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-100 dark:placeholder:text-zinc-600"
              />
            </div>

            <div>
              <label
                htmlFor="tx-date"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500"
              >
                Дата
              </label>
              <input
                id="tx-date"
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3.5 text-sm text-zinc-900 outline-none transition focus:border-violet-500/40 focus:ring-2 focus:ring-violet-500/40 dark:border-white/10 dark:bg-zinc-900/90 dark:text-zinc-100"
              />
            </div>
          </div>

          <footer className="shrink-0 border-t border-zinc-200/80 bg-white/95 px-5 py-4 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/95 sm:px-6">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={closeModal}
                className="flex-1 rounded-2xl border border-zinc-200/90 bg-zinc-100 py-3.5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-200/90 active:scale-[0.98] dark:border-white/15 dark:bg-zinc-800/80 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="flex-[1.15] rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:from-violet-500 hover:to-fuchsia-500 active:scale-[0.98]"
              >
                Добавить
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  )
}
