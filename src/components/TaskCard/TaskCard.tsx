import { useId, useState } from 'react'

import { CalendarDays, Check, ChevronDown, EllipsisVertical } from 'lucide-react'

import type { Task } from '../../types/task'

import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onMenu?: (id: string) => void
}

function TaskCard({ task, onToggle, onMenu }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const checkboxId = useId()
  const detailsId = useId()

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
          id={checkboxId}
          name={`completed-${task.id}`}
          className={styles.input}
          type="checkbox"
          checked={task.completed}
          aria-label={`Отметить задачу: ${task.title}`}
          onChange={() => onToggle(task.id)}
        />

        <span className={styles.checkbox} aria-hidden="true">
          {task.completed && <Check size={16} />}
        </span>
      </label>

      <button
        className={styles.taskTitleButton}
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onClick={() => setIsExpanded((previous) => !previous)}
      >
        <span className={styles.title}>{task.title}</span>

        <ChevronDown
          size={17}
          className={`${styles.chevron} ${isExpanded ? styles.chevronExpanded : ''}`}
          aria-hidden="true"
        />
      </button>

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

      <div id={detailsId} className={styles.details} hidden={!isExpanded}>
        <h3 className={styles.detailsTitle}>Описание</h3>

        <p className={styles.description}>{task.description || 'Описание не добавлено'}</p>
      </div>
    </article>
  )
}

export default TaskCard
