import { useId } from 'react'
import { CalendarDays, Clock } from 'lucide-react'

import TaskCard from '../TaskCard/TaskCard'

import { LIST_COLORS } from '../../constants/lists'
import { sortTasksByDate } from '../../utils/tasks'

import type { Task } from '../../types/task'
import type { TaskListDefinition } from '../../types/list'

import styles from './DailySchedule.module.css'

interface DailyScheduleProps {
  tasks: Task[]
  lists: TaskListDefinition[]
  date: string
  onToggle: (id: string) => void
  onMenu: (id: string) => void
}

function DailySchedule({ tasks, lists, date, onToggle, onMenu }: DailyScheduleProps) {
  const titleId = useId()

  const scheduledTasks = sortTasksByDate(tasks.filter((task) => task.dueDate === date))

  const timedTasks = scheduledTasks.filter((task) => task.dueTime !== null)

  const untimedTasks = scheduledTasks.filter((task) => task.dueTime === null)

  const listsById = new Map(lists.map((list) => [list.id, list]))

  function renderScheduleItem(task: Task) {
    const list = task.listId ? listsById.get(task.listId) : undefined

    const color = list ? LIST_COLORS[list.color] : 'var(--color-accent)'

    return (
      <li
        key={task.id}
        className={`${styles.scheduleItem} ${task.completed ? styles.completed : ''}`}
      >
        <div className={styles.time}>
          {task.dueTime ? (
            <time dateTime={task.dueTime}>{task.dueTime}</time>
          ) : (
            <Clock size={17} aria-label="Без указанного времени" />
          )}
        </div>

        <div className={styles.taskContent} style={{ borderLeftColor: color }}>
          <TaskCard
            task={task}
            list={list}
            showDate={false}
            compact
            onToggle={onToggle}
            onMenu={onMenu}
          />
        </div>
      </li>
    )
  }

  return (
    <section className={styles.schedule} aria-labelledby={titleId}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <CalendarDays size={22} aria-hidden="true" />

          <h2 id={titleId} className={styles.title}>
            Расписание
          </h2>
        </div>

        <span className={styles.subtitle}>Сегодня</span>
      </div>

      {scheduledTasks.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <Clock size={28} aria-hidden="true" />
          </div>

          <p className={styles.emptyTitle}>На сегодня ничего не запланировано</p>

          <p className={styles.emptyDescription}>
            Задачи с сегодняшней датой появятся здесь автоматически
          </p>
        </div>
      ) : (
        <div className={styles.content}>
          {timedTasks.length > 0 && (
            <ul className={styles.timeline} aria-label="Задачи по времени">
              {timedTasks.map(renderScheduleItem)}
            </ul>
          )}

          {untimedTasks.length > 0 && (
            <div className={styles.untimedSection}>
              <h3 className={styles.sectionTitle}>
                Без времени
                <span className={styles.count}>{untimedTasks.length}</span>
              </h3>

              <ul className={styles.timeline} aria-label="Задачи без времени">
                {untimedTasks.map(renderScheduleItem)}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  )
}

export default DailySchedule
