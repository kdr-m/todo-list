import { useEffect, useState } from 'react'

import type { Task, TaskDraft } from '../types/task'
import type { ToastMessage } from '../types/toast'

import { loadTasks, saveTasks } from '../utils/storage'
import { isValidDate, isValidTime } from '../utils/date'

function validateDraft(draft: TaskDraft): string | null {
  if (!draft.title.trim()) return 'Введите название задачи'
  if (draft.title.trim().length > 150) return 'Название не должно превышать 150 символов'
  if (draft.description.trim().length > 2000) return 'Описание не должно превышать 2000 символов'
  if (draft.dueDate !== null && !isValidDate(draft.dueDate)) return 'Введите корректную дату'
  if (draft.dueTime !== null && (!draft.dueDate || !isValidTime(draft.dueTime))) {
    return 'Введите корректное время и дату'
  }
  return null
}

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

  function commitTasks(nextTasks: Task[], notify = true): string | null {
    if (data.error) return data.error

    try {
      saveTasks(nextTasks)
      setData({ tasks: nextTasks, error: null })

      if (notify) {
        setSaveNotice({ type: 'success', message: 'Изменения сохранены' })
      }

      return null
    } catch {
      const message = 'Не удалось сохранить изменения'
      setSaveNotice({ type: 'error', message })
      return message
    }
  }

  function dismissNotice() {
    setSaveNotice(null)
  }

  function addTask(draft: TaskDraft) {
    const error = validateDraft(draft)
    if (error) return error

    const now = new Date().toISOString()

    const newTask: Task = {
      id: crypto.randomUUID(),

      title: draft.title.trim(),
      description: draft.description.trim(),

      completed: false,

      dueDate: draft.dueDate,
      dueTime: draft.dueDate ? draft.dueTime : null,

      listId: draft.listId,

      createdAt: now,
      updatedAt: now,
      completedAt: null,
    }

    return commitTasks([...tasks, newTask])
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

    return commitTasks(nextTasks)
  }

  function updateTask(id: string, draft: TaskDraft) {
    const error = validateDraft(draft)
    if (error) return error
    if (!tasks.some((task) => task.id === id)) return 'Задача не найдена'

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

    return commitTasks(nextTasks)
  }

  function deleteTask(id: string) {
    if (!tasks.some((task) => task.id === id)) return 'Задача не найдена'

    const nextTasks = tasks.filter((task) => task.id !== id)

    return commitTasks(nextTasks)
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

    return commitTasks(nextTasks, false)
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
