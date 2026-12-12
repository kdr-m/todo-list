import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { X, Check } from 'lucide-react'
import Button from '../Button/Button'
import type { Task, TaskDraft } from '../../types/task'
import styles from './TaskForm.module.css'
import type { TaskListDefinition } from '../../types/list'

interface TaskFormProps {
  initialDate?: string
  task?: Task
  onSave: (draft: TaskDraft) => void
  onClose: () => void
  lists: TaskListDefinition[]
  initialListId?: string | null
  listsUnavailable?: boolean
}

function TaskForm({
  initialDate = '',
  task,
  onSave,
  onClose,
  lists,
  initialListId = null,
  listsUnavailable = false,
}: TaskFormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [dueDate, setDueDate] = useState(task ? (task.dueDate ?? '') : initialDate)
  const [dueTime, setDueTime] = useState(task?.dueTime ?? '')
  const [error, setError] = useState('')
  const isEditing = Boolean(task)
  const [listId, setListId] = useState(task ? (task.listId ?? '') : (initialListId ?? ''))

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (!dialog.open) {
      dialog.showModal()
    }

    return () => {
      dialog.close()
    }
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!title.trim()) {
      setError('Введите название задачи')
      return
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || null,
      dueTime: dueDate && dueTime ? dueTime : null,
      listId: listId || null,
    })
  }

  function handleDateChange(value: string) {
    setDueDate(value)

    if (!value) {
      setDueTime('')
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="task-form-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className={styles.header}>
        <h2 id="task-form-title" className={styles.title}>
          {isEditing ? 'Редактирование задачи' : 'Новая задача'}
        </h2>

        <button
          className={styles.closeButton}
          type="button"
          aria-label="Закрыть форму"
          onClick={onClose}
        >
          <X size={22} />
        </button>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.field}>
          <span>
            Название задачи
            <span className={styles.required}> *</span>
          </span>

          <input
            className={styles.input}
            type="text"
            value={title}
            placeholder="Что нужно сделать?"
            maxLength={150}
            required
            aria-invalid={Boolean(error)}
            onChange={(event) => {
              setTitle(event.target.value)
              setError('')
            }}
          />
        </label>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <label className={styles.field}>
          <span>Описание</span>

          <textarea
            className={styles.textarea}
            value={description}
            placeholder="Добавить подробности..."
            rows={4}
            maxLength={2000}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <label className={styles.listField} htmlFor="task-list">
          <span>Список</span>

          <select
            id="task-list"
            name="listId"
            className={styles.listSelect}
            value={listId}
            onChange={(event) => setListId(event.target.value)}
            disabled={listsUnavailable}
          >
            <option value="">Без списка</option>

            {lists.map((list) => (
              <option key={list.id} value={list.id}>
                {list.name}
              </option>
            ))}
            {listId && !lists.some((list) => list.id === listId) && (
              <option value={listId}>Недоступный список</option>
            )}
          </select>
        </label>

        <div className={styles.dateFields}>
          <label className={styles.field}>
            <span>Дата</span>

            <input
              className={styles.input}
              type="date"
              value={dueDate}
              onChange={(event) => handleDateChange(event.target.value)}
            />
          </label>

          <label className={styles.field}>
            <span>Время</span>

            <input
              className={styles.input}
              type="time"
              value={dueTime}
              disabled={!dueDate}
              onChange={(event) => setDueTime(event.target.value)}
            />
          </label>
        </div>

        <div className={styles.actions}>
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>

          <Button type="submit">
            <Check size={18} aria-hidden="true" />

            {isEditing ? 'Сохранить изменения' : 'Создать задачу'}
          </Button>
        </div>
      </form>
    </dialog>
  )
}

export default TaskForm
