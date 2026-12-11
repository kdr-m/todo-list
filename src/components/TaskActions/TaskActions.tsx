import { useEffect, useRef, useState } from 'react'

import { Pencil, Trash2, X } from 'lucide-react'

import Button from '../Button/Button'

import type { Task } from '../../types/task'

import styles from './TaskActions.module.css'

interface TaskActionsProps {
  task: Task
  onEdit: () => void
  onDelete: () => void
  onClose: () => void
}

function TaskActions({ task, onEdit, onDelete, onClose }: TaskActionsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const [isConfirming, setIsConfirming] = useState(false)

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

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="task-actions-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className={styles.header}>
        <h2 id="task-actions-title">{isConfirming ? 'Удалить задачу?' : 'Действия с задачей'}</h2>

        <button className={styles.closeButton} type="button" aria-label="Закрыть" onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {isConfirming ? (
        <div className={styles.confirmation}>
          <div className={styles.deleteIcon}>
            <Trash2 size={28} aria-hidden="true" />
          </div>

          <p className={styles.description}>
            Задача «{task.title}» будет удалена без возможности восстановления.
          </p>

          <div className={styles.actions}>
            <Button variant="secondary" onClick={onClose}>
              Отмена
            </Button>

            <Button variant="danger" onClick={onDelete}>
              <Trash2 size={18} aria-hidden="true" />
              Удалить
            </Button>
          </div>
        </div>
      ) : (
        <>
          <p className={styles.taskTitle}>{task.title}</p>

          <div className={styles.menu}>
            <button className={styles.menuItem} type="button" onClick={onEdit}>
              <Pencil size={20} aria-hidden="true" />
              Редактировать
            </button>

            <button
              className={`${styles.menuItem} ${styles.danger}`}
              type="button"
              onClick={() => setIsConfirming(true)}
            >
              <Trash2 size={20} aria-hidden="true" />
              Удалить задачу
            </button>
          </div>
        </>
      )}
    </dialog>
  )
}

export default TaskActions
