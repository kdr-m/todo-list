import { BriefcaseBusiness, Heart, ShoppingBag, GraduationCap, Folder } from 'lucide-react'

import type { LucideIcon } from 'lucide-react'
import type { ListIcon } from '../types/list'

export const LIST_ICONS: Record<ListIcon, LucideIcon> = {
  briefcase: BriefcaseBusiness,
  heart: Heart,
  shopping: ShoppingBag,
  education: GraduationCap,
  folder: Folder,
}

export const LIST_ICON_LABELS: Record<ListIcon, string> = {
  briefcase: 'Работа',
  heart: 'Сердце',
  shopping: 'Покупки',
  education: 'Обучение',
  folder: 'Папка',
}

export const LIST_COLOR_LABELS: Record<ListColor, string> = {
  blue: 'Голубой',
  pink: 'Розовый',
  green: 'Зелёный',
  purple: 'Фиолетовый',
  orange: 'Оранжевый',
}
