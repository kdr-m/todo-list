import { CalendarDays, Check, EllipsisVertical } from 'lucide-react'

import type { Task } from '../../types/task'

import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onMenu?: (id: string) => void
}

function TaskCard({ task, onToggle, onMenu }: TaskCardProps) {
  const formattedDate = task.dueDate
    ? new Intl.DateTimeFormat('ru-RU', {
        day: 'numeric',
        month: 'short',
      }).format(new Date(`${task.dueDate}T00:00:00`))
    : null

  return (
    <article className={`${styles.card} ${task.completed ? styles.completed : ''}`}>
      <label className={styles.taskContent}>
        <input
          className={styles.input}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span className={styles.checkbox} aria-hidden="true">
          {task.completed && <Check size={16} />}
        </span>

        <span className={styles.title}>{task.title}</span>
      </label>

      {formattedDate && (
        <div className={styles.date}>
          <CalendarDays size={15} aria-hidden="true" />

          <time dateTime={task.dueDate ?? undefined}>
            {formattedDate}
            {task.dueTime && `, ${task.dueTime}`}
          </time>
        </div>
      )}

      <button
        className={styles.menuButton}
        type="button"
        aria-label={`Действия с задачей: ${task.title}`}
        onClick={() => onMenu?.(task.id)}
        disabled={!onMenu}
      >
        <EllipsisVertical size={20} aria-hidden="true" />
      </button>
    </article>
  )
}

export default TaskCard
