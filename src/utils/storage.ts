import type { Task } from '../types/task'
import { isValidDate, isValidTime } from './date'

const STORAGE_KEY = 'todo-app:tasks:v1'

interface LoadTasksResult {
  tasks: Task[]
  error: string | null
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
    (task.dueTime === null || isValidTime(task.dueTime)) &&
    (task.listId === null || typeof task.listId === 'string') &&
    typeof task.createdAt === 'string' &&
    typeof task.updatedAt === 'string' &&
    (task.completedAt === null || typeof task.completedAt === 'string')
  )
}

// Select only supported fields from storage; older v1 records may contain tagIds.
function toTask(task: Task): Task {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    completed: task.completed,
    dueDate: task.dueDate,
    dueTime: task.dueDate ? task.dueTime : null,
    listId: task.listId,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    completedAt: task.completedAt,
  }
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
      tasks: parsed.map(toTask),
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
  // Keep the v1 wire format readable by previous releases. Tags were never editable.
  const storedTasks = tasks.map((task) => ({ ...task, tagIds: [] }))
  localStorage.setItem(STORAGE_KEY, JSON.stringify(storedTasks))
}
