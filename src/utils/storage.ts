import type { Task } from '../types/task'

const STORAGE_KEY = 'todo-app:tasks:v1'

interface LoadTasksResult {
  tasks: Task[]
  error: string | null
}

function isValidDate(value: unknown): boolean {
  if (typeof value !== 'string') return false

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }

  const date = new Date(`${value}T00:00:00Z`)

  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const task = value as Record<string, unknown>

  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.description === 'string' &&
    typeof task.completed === 'boolean' &&
    (task.dueDate === null || isValidDate(task.dueDate)) &&
    (task.dueTime === null ||
      (typeof task.dueTime === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(task.dueTime))) &&
    (task.listId === null || typeof task.listId === 'string') &&
    Array.isArray(task.tagIds) &&
    task.tagIds.every((id) => typeof id === 'string') &&
    typeof task.createdAt === 'string' &&
    typeof task.updatedAt === 'string' &&
    (task.completedAt === null || typeof task.completedAt === 'string')
  )
}

export function loadTasks(): LoadTasksResult {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)

    if (storedTasks === null) {
      return {
        tasks: [],
        error: null,
      }
    }

    const parsed: unknown = JSON.parse(storedTasks)

    if (!Array.isArray(parsed) || !parsed.every(isTask)) {
      throw new Error('Invalid tasks data')
    }

    if (new Set(parsed.map((task) => task.id)).size !== parsed.length) {
      throw new Error('Duplicate task identifiers')
    }

    return {
      tasks: parsed,
      error: null,
    }
  } catch {
    return {
      tasks: [],
      error: 'Не удалось загрузить задачи. Автосохранение отключено.',
    }
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}
