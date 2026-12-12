import type { Task } from '../types/task'

export interface DailyProgressStats {
  total: number
  completed: number
  remaining: number
  percentage: number
}

export function getDailyProgress(tasks: Task[], date: string): DailyProgressStats {
  let total = 0
  let completed = 0

  for (const task of tasks) {
    if (task.dueDate !== date) {
      continue
    }

    total += 1

    if (task.completed) {
      completed += 1
    }
  }

  const remaining = total - completed

  const percentage = total === 0 ? 0 : Math.floor((completed / total) * 100)

  return {
    total,
    completed,
    remaining,
    percentage,
  }
}

export function getProgressMessage(stats: DailyProgressStats): string {
  const { total, completed, percentage } = stats

  if (total === 0) {
    return 'Запланируй что-нибудь на сегодня'
  }

  if (completed === total) {
    return 'Все задачи на сегодня выполнены!'
  }

  if (completed === 0) {
    return 'Самое время начать!'
  }

  if (percentage >= 75) {
    return 'Осталось совсем немного!'
  }

  if (completed * 2 > total) {
    return 'Больше половины уже позади!'
  }

  if (completed * 2 === total) {
    return 'Половина задач уже выполнена!'
  }

  return 'Каждый маленький шаг имеет значение!'
}
