import { useState } from 'react'

import type { Task, TaskDraft } from '../types/task'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])

  function addTask(draft: TaskDraft) {
    const now = new Date().toISOString()

    const newTask: Task = {
      id: crypto.randomUUID(),

      title: draft.title.trim(),
      description: draft.description.trim(),

      completed: false,

      dueDate: draft.dueDate,
      dueTime: draft.dueDate ? draft.dueTime : null,

      listId: null,
      tagIds: [],

      createdAt: now,
      updatedAt: now,
      completedAt: null,
    }

    setTasks((previousTasks) => [...previousTasks, newTask])
  }

  function toggleTask(id: string) {
    const now = new Date().toISOString()

    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== id) {
          return task
        }

        const completed = !task.completed

        return {
          ...task,
          completed,
          updatedAt: now,
          completedAt: completed ? now : null,
        }
      }),
    )
  }

  function updateTask(id: string, draft: TaskDraft) {
    const now = new Date().toISOString()

    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== id) {
          return task
        }

        return {
          ...task,

          title: draft.title.trim(),
          description: draft.description.trim(),

          dueDate: draft.dueDate,
          dueTime: draft.dueDate ? draft.dueTime : null,

          updatedAt: now,
        }
      }),
    )
  }

  function deleteTask(id: string) {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== id))
  }

  return {
    tasks,
    addTask,
    toggleTask,
    updateTask,
    deleteTask,
  }
}
