import { useCallback, useEffect, useState } from 'react'
import type { Transaction } from '../types'

const STORAGE_KEY = 'moneyflow-2026'

function load(): Transaction[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed as Transaction[]
  } catch {
    return []
  }
}

function save(list: Transaction[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(load)

  useEffect(() => {
    save(transactions)
  }, [transactions])

  const add = useCallback((t: Omit<Transaction, 'id' | 'createdAt'>) => {
    const item: Transaction = {
      ...t,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setTransactions((prev) => [item, ...prev])
  }, [])

  const remove = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((x) => x.id !== id))
  }, [])

  return { transactions, add, remove }
}
