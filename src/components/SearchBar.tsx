import { useRef } from 'react'
import { Search } from 'lucide-react'
import { playIconTap } from '../utils/uiSound'

interface SearchBarProps {
  value: string
  onChange: (v: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex w-full items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/50">
      <button
        type="button"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-zinc-500 transition hover:bg-zinc-100 hover:text-violet-600 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-violet-300"
        aria-label="Поиск по описанию"
        onClick={() => {
          playIconTap('soft')
          inputRef.current?.focus()
        }}
      >
        <Search className="h-5 w-5" strokeWidth={2} aria-hidden />
      </button>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Поиск по описанию…"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-base text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500"
      />
      {value ? (
        <button
          type="button"
          className="shrink-0 rounded-lg px-2 py-1 text-xs font-medium text-violet-600 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-white/10"
          onClick={() => {
            playIconTap('soft')
            onChange('')
          }}
        >
          Сбросить
        </button>
      ) : null}
    </div>
  )
}
