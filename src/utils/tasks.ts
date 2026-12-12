import type { Task } from '../types/task'

interface TaskGroup {
  id: string
  title: string
  tasks: Task[]
}

export function sortTasksByDate(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if (!a.dueDate && !b.dueDate) return 0
    if (!a.dueDate) return 1
    if (!b.dueDate) return -1

    const dateComparison = a.dueDate.localeCompare(b.dueDate)

    if (dateComparison !== 0) {
      return dateComparison
    }

    const timeA = a.dueTime ?? '24:00'
    const timeB = b.dueTime ?? '24:00'

    return timeA.localeCompare(timeB)
  })
}

export function groupTasksByDate(tasks: Task[], today: string): TaskGroup[] {
  const groups: TaskGroup[] = [
    {
      id: 'overdue',
      title: 'Просроченные',
      tasks: [],
    },
    {
      id: 'today',
      title: 'Сегодня',
      tasks: [],
    },
    {
      id: 'upcoming',
      title: 'Предстоящие',
      tasks: [],
    },
    {
      id: 'no-date',
      title: 'Без даты',
      tasks: [],
    },
  ]

  for (const task of sortTasksByDate(tasks)) {
    if (!task.dueDate) {
      groups[3].tasks.push(task)
    } else if (task.dueDate < today) {
      groups[0].tasks.push(task)
    } else if (task.dueDate === today) {
      groups[1].tasks.push(task)
    } else {
      groups[2].tasks.push(task)
    }
  }

  return groups.filter((group) => group.tasks.length > 0)
}

export function sortCompletedTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''))
}

export function filterTasksByQuery(tasks: Task[], query: string): Task[] {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return tasks
  }

  return tasks.filter((task) => {
    const title = task.title.toLowerCase()
    const description = task.description.toLowerCase()

    return title.includes(normalizedQuery) || description.includes(normalizedQuery)
  })
}
