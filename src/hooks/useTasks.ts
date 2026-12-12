import { useEffect, useState } from 'react'

import type { Task, TaskDraft } from '../types/task'
import type { ToastMessage } from '../types/toast'

import { loadTasks, saveTasks } from '../utils/storage'

export function useTasks() {
  const [data, setData] = useState(loadTasks)

  const [saveNotice, setSaveNotice] = useState<ToastMessage | null>(null)

  const tasks = data.tasks

  const notice: ToastMessage | null = data.error
    ? {
        type: 'error',
        message: data.error,
      }
    : saveNotice

  useEffect(() => {
    if (saveNotice?.type !== 'success') return

    const timeoutId = window.setTimeout(() => {
      setSaveNotice(null)
    }, 2500)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [saveNotice])

  function commitTasks(nextTasks: Task[]) {
    setData({
      tasks: nextTasks,
      error: data.error,
    })

    if (data.error) return

    try {
      saveTasks(nextTasks)

      setSaveNotice({
        type: 'success',
        message: 'Изменения сохранены',
      })
    } catch {
      setSaveNotice({
        type: 'error',
        message: 'Не удалось сохранить изменения',
      })
    }
  }

  function dismissNotice() {
    setSaveNotice(null)
  }

  function addTask(draft: TaskDraft) {
    const now = new Date().toISOString()

    const newTask: Task = {
      id: crypto.randomUUID(),

      title: draft.title.trim(),
      description: draft.description.trim(),

      completed: false,

      dueDate: draft.dueDate,
      dueTime: draft.dueDate ? draft.dueTime : null,

      listId: draft.listId,
      tagIds: [],

      createdAt: now,
      updatedAt: now,
      completedAt: null,
    }

    commitTasks([...tasks, newTask])
  }

  function toggleTask(id: string) {
    const now = new Date().toISOString()

    const nextTasks = tasks.map((task) => {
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
    })

    commitTasks(nextTasks)
  }

  function updateTask(id: string, draft: TaskDraft) {
    const now = new Date().toISOString()

    const nextTasks = tasks.map((task) => {
      if (task.id !== id) {
        return task
      }

      return {
        ...task,
        title: draft.title.trim(),
        description: draft.description.trim(),
        dueDate: draft.dueDate,
        dueTime: draft.dueDate ? draft.dueTime : null,
        listId: draft.listId,
        updatedAt: now,
      }
    })

    commitTasks(nextTasks)
  }

  function deleteTask(id: string) {
    const nextTasks = tasks.filter((task) => task.id !== id)

    commitTasks(nextTasks)
  }

  function detachTasksFromList(listId: string): string | null {
    if (data.error) {
      return data.error
    }

    const hasRelatedTasks = tasks.some((task) => task.listId === listId)

    if (!hasRelatedTasks) {
      return null
    }

    const updatedAt = new Date().toISOString()

    const nextTasks = tasks.map((task) =>
      task.listId === listId
        ? {
            ...task,
            listId: null,
            updatedAt,
          }
        : task,
    )

    try {
      saveTasks(nextTasks)

      setData({
        tasks: nextTasks,
        error: null,
      })

      return null
    } catch {
      return 'Не удалось сохранить задачи удаляемого списка'
    }
  }

  return {
    tasks,
    addTask,
    toggleTask,
    updateTask,
    deleteTask,
    detachTasksFromList,
    notice,
    dismissNotice,
  }
}
