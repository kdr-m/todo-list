import type { ListColor, TaskListDefinition } from '../types/list'

export const LIST_COLORS: Record<ListColor, string> = {
  blue: '#729BF5',
  pink: '#D98DB6',
  green: '#64AA8B',
  purple: '#A78BF5',
  orange: '#D9A36C',
}

export const DEFAULT_LISTS: TaskListDefinition[] = [
  {
    id: 'work',
    name: 'Работа',
    color: 'blue',
    icon: 'briefcase',
  },
  {
    id: 'personal',
    name: 'Личное',
    color: 'pink',
    icon: 'heart',
  },
  {
    id: 'shopping',
    name: 'Покупки',
    color: 'green',
    icon: 'shopping',
  },
  {
    id: 'education',
    name: 'Обучение',
    color: 'purple',
    icon: 'education',
  },
]

export const LIST_COLOR_LABELS: Record<ListColor, string> = {
  blue: 'Голубой',
  pink: 'Розовый',
  green: 'Зелёный',
  purple: 'Фиолетовый',
  orange: 'Оранжевый',
}
