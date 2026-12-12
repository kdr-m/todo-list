import { useId, useState } from 'react'
import { CalendarDays, Check, ChevronDown, EllipsisVertical } from 'lucide-react'
import type { Task } from '../../types/task'
import styles from './TaskCard.module.css'
import { formatTaskDate, getLocalDate } from '../../utils/date'
import { LIST_COLORS } from '../../constants/lists'
import { LIST_ICONS } from '../../constants/listIcons'
import type { TaskListDefinition } from '../../types/list'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onMenu: (id: string) => void
  list?: TaskListDefinition
  showDate?: boolean
  compact?: boolean
}

function TaskCard({
  task,
  onToggle,
  onMenu,
  list,
  showDate = true,
  compact = false,
}: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const checkboxId = useId()
  const detailsId = useId()

  const formattedDate = showDate && task.dueDate ? formatTaskDate(task.dueDate) : null
  const shouldShowDate = formattedDate !== null

  const isOverdue =
    showDate && !task.completed && task.dueDate !== null && task.dueDate < getLocalDate()
  const ListIconComponent = list ? LIST_ICONS[list.icon] : null

  return (
    <article
      className={`${styles.card} ${task.completed ? styles.completed : ''} ${compact ? styles.compact : ''}`}
    >
      <label className={styles.taskContent}>
        <input
          id={checkboxId}
          name={`completed-${task.id}`}
          className={styles.input}
          type="checkbox"
          checked={task.completed}
          aria-label={`Задача: ${task.title}`}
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
      {(list || shouldShowDate) && (
        <div className={styles.metadata}>
          {list && ListIconComponent && (
            <span
              className={styles.listBadge}
              style={{
                backgroundColor: `${LIST_COLORS[list.color]}26`,
              }}
              title={list.name}
            >
              <ListIconComponent
                size={14}
                style={{
                  color: LIST_COLORS[list.color],
                }}
                aria-hidden="true"
              />

              <span>{list.name}</span>
            </span>
          )}
          {shouldShowDate && (
            <div className={`${styles.date} ${isOverdue ? styles.overdueDate : ''}`}>
              <CalendarDays size={15} aria-hidden="true" />

              <time dateTime={task.dueDate ?? undefined}>
                {formattedDate}
                {task.dueTime && `, ${task.dueTime}`}
              </time>
            </div>
          )}
        </div>
      )}

      <button
        className={styles.menuButton}
        type="button"
        aria-label={`Действия с задачей: ${task.title}`}
        onClick={() => onMenu(task.id)}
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
