import { DEFAULT_LISTS, LIST_COLORS } from '../constants/lists'

import { LIST_ICONS } from '../constants/listIcons'

import type { TaskListDefinition } from '../types/list'

const STORAGE_KEY = 'todo-app:lists:v1'

interface LoadListsResult {
  lists: TaskListDefinition[]
  error: string | null
}

function isTaskList(value: unknown): value is TaskListDefinition {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const list = value as Record<string, unknown>

  return (
    typeof list.id === 'string' &&
    list.id.trim().length > 0 &&
    typeof list.name === 'string' &&
    list.name.trim().length > 0 &&
    list.name.length <= 40 &&
    typeof list.color === 'string' &&
    Object.hasOwn(LIST_COLORS, list.color) &&
    typeof list.icon === 'string' &&
    Object.hasOwn(LIST_ICONS, list.icon)
  )
}

export function loadLists(): LoadListsResult {
  try {
    const savedLists = localStorage.getItem(STORAGE_KEY)

    if (savedLists === null) {
      return {
        lists: DEFAULT_LISTS.map((list) => ({ ...list })),
        error: null,
      }
    }

    const parsed: unknown = JSON.parse(savedLists)

    if (!Array.isArray(parsed) || !parsed.every(isTaskList)) {
      throw new Error('Invalid lists data')
    }

    const ids = new Set(parsed.map((list) => list.id))

    if (ids.size !== parsed.length) {
      throw new Error('Duplicate list identifiers')
    }

    return {
      lists: parsed,
      error: null,
    }
  } catch {
    return {
      lists: [],
      error: 'Не удалось загрузить сохранённые списки',
    }
  }
}

export function saveLists(lists: TaskListDefinition[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lists))
}
