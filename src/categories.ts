import type { LucideIcon } from 'lucide-react'
import {
  Banknote,
  Briefcase,
  Car,
  CircleDot,
  Film,
  Gift,
  GraduationCap,
  HeartPulse,
  Home,
  ShoppingBag,
  TrendingUp,
  UtensilsCrossed,
  Zap,
} from 'lucide-react'
import type { CategoryId, Transaction } from './types'

export interface CategoryDef {
  id: CategoryId
  label: string
  icon: LucideIcon
  color: string
}

export const CATEGORIES: CategoryDef[] = [
  { id: 'salary', label: 'Зарплата', icon: Banknote, color: '#34d399' },
  { id: 'freelance', label: 'Фриланс', icon: Briefcase, color: '#2dd4bf' },
  { id: 'investment', label: 'Инвестиции', icon: TrendingUp, color: '#22d3ee' },
  { id: 'gift', label: 'Подарки', icon: Gift, color: '#a78bfa' },
  { id: 'food', label: 'Еда', icon: UtensilsCrossed, color: '#fb923c' },
  { id: 'transport', label: 'Транспорт', icon: Car, color: '#60a5fa' },
  { id: 'entertainment', label: 'Развлечения', icon: Film, color: '#e879f9' },
  { id: 'health', label: 'Здоровье', icon: HeartPulse, color: '#f472b6' },
  { id: 'housing', label: 'Жильё', icon: Home, color: '#818cf8' },
  { id: 'shopping', label: 'Покупки', icon: ShoppingBag, color: '#fbbf24' },
  { id: 'utilities', label: 'Коммунальные', icon: Zap, color: '#facc15' },
  { id: 'education', label: 'Образование', icon: GraduationCap, color: '#4ade80' },
  { id: 'other', label: 'Прочее', icon: CircleDot, color: '#94a3b8' },
]

const map = new Map<CategoryId, CategoryDef>(
  CATEGORIES.map((c) => [c.id, c]),
)

export function getCategory(id: CategoryId): CategoryDef {
  return map.get(id) ?? CATEGORIES[CATEGORIES.length - 1]!
}

/** Подпись категории в списке и на графиках (учитывает своё название для «Прочее») */
export function getCategoryDisplayLabel(t: Transaction): string {
  if (t.categoryId === 'other') {
    const c = t.customCategoryLabel?.trim()
    if (c) return c
  }
  return getCategory(t.categoryId).label
}
