export type TransactionType = 'income' | 'expense'

export type CategoryId =
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'gift'
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'health'
  | 'housing'
  | 'shopping'
  | 'utilities'
  | 'education'
  | 'other'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  categoryId: CategoryId
  /** Своя подпись, если выбрана категория «Прочее» */
  customCategoryLabel?: string
  date: string
  description: string
  createdAt: string
}

export type TypeFilter = 'all' | TransactionType

export type MonthFilter = string | 'all'
