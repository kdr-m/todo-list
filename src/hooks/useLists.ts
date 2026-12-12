import { useState } from 'react'

import { loadLists, saveLists } from '../utils/listStorage'

import type { ListDraft, TaskListDefinition } from '../types/list'

function useLists() {
  const [data, setData] = useState(loadLists)

  const lists = data.lists

  function validateDraft(draft: ListDraft, excludedId?: string): string | null {
    const name = draft.name.trim()

    if (!name) {
      return 'Введите название списка'
    }

    if (name.length > 40) {
      return 'Название не должно превышать 40 символов'
    }

    const isDuplicate = lists.some(
      (list) => list.id !== excludedId && list.name.trim().toLowerCase() === name.toLowerCase(),
    )

    if (isDuplicate) {
      return 'Список с таким названием уже существует'
    }

    return null
  }

  function commitLists(nextLists: TaskListDefinition[]): string | null {
    if (data.error) {
      return data.error
    }

    try {
      saveLists(nextLists)

      setData({
        lists: nextLists,
        error: null,
      })

      return null
    } catch {
      return 'Не удалось сохранить изменения'
    }
  }

  function addList(draft: ListDraft): string | null {
    const error = validateDraft(draft)

    if (error) {
      return error
    }

    const newList: TaskListDefinition = {
      id: crypto.randomUUID(),
      name: draft.name.trim(),
      color: draft.color,
      icon: draft.icon,
    }

    return commitLists([...lists, newList])
  }

  function updateList(id: string, draft: ListDraft): string | null {
    if (!lists.some((list) => list.id === id)) {
      return 'Список не найден'
    }

    const error = validateDraft(draft, id)

    if (error) {
      return error
    }

    const nextLists = lists.map((list) =>
      list.id === id
        ? {
            ...list,
            name: draft.name.trim(),
            color: draft.color,
            icon: draft.icon,
          }
        : list,
    )

    return commitLists(nextLists)
  }

  function deleteList(id: string): string | null {
    if (!lists.some((list) => list.id === id)) {
      return 'Список не найден'
    }

    const nextLists = lists.filter((list) => list.id !== id)

    return commitLists(nextLists)
  }

  return {
    lists,
    loadError: data.error,
    addList,
    updateList,
    deleteList,
  }
}

export { useLists }
