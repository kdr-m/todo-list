import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'

import Button from '../Button/Button'
import TaskList from '../TaskList/TaskList'

import { LIST_COLORS } from '../../constants/lists'

import {
  getCalendarDays,
  shiftCalendarMonth,
  formatCalendarMonth,
  formatCalendarDay,
} from '../../utils/calendar'

import { sortTasksByDate } from '../../utils/tasks'

import type { Task } from '../../types/task'
import type { TaskListDefinition } from '../../types/list'

import styles from './Calendar.module.css'

interface CalendarProps {
  tasks: Task[]
  lists: TaskListDefinition[]
  today: string
  selectedDate: string
  onDateChange: (date: string) => void
  onToggle: (id: string) => void
  onMenu: (id: string) => void
  onCreate: () => void
}

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

function Calendar({
  tasks,
  lists,
  today,
  selectedDate,
  onDateChange,
  onToggle,
  onMenu,
  onCreate,
}: CalendarProps) {
  const days = getCalendarDays(selectedDate)

  const tasksByDate = new Map<string, Task[]>()

  for (const task of tasks) {
    if (!task.dueDate) continue

    const dateTasks = tasksByDate.get(task.dueDate)

    if (dateTasks) {
      dateTasks.push(task)
    } else {
      tasksByDate.set(task.dueDate, [task])
    }
  }

  const listColors = new Map(lists.map((list) => [list.id, LIST_COLORS[list.color]]))

  const selectedTasks = sortTasksByDate(tasksByDate.get(selectedDate) ?? [])

  const activeTasks = selectedTasks.filter((task) => !task.completed)

  const completedTasks = selectedTasks.filter((task) => task.completed)

  function getTaskColor(task: Task): string {
    if (task.completed) {
      return 'var(--color-success)'
    }

    return listColors.get(task.listId ?? '') ?? 'var(--color-accent)'
  }

  function changeMonth(offset: number) {
    onDateChange(shiftCalendarMonth(selectedDate, offset))
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.monthCard}>
        <div className={styles.header}>
          <div className={styles.monthNavigation}>
            <button
              type="button"
              className={styles.arrowButton}
              aria-label="Предыдущий месяц"
              onClick={() => changeMonth(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <h2 className={styles.monthTitle} aria-live="polite">
              {formatCalendarMonth(selectedDate)}
            </h2>

            <button
              type="button"
              className={styles.arrowButton}
              aria-label="Следующий месяц"
              onClick={() => changeMonth(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>

          <Button
            variant="secondary"
            className={styles.todayButton}
            onClick={() => onDateChange(today)}
          >
            Сегодня
          </Button>
        </div>

        <div className={styles.weekdays}>
          {WEEKDAYS.map((day) => (
            <span key={day} className={styles.weekday}>
              {day}
            </span>
          ))}
        </div>

        <div className={styles.days} role="group" aria-label="Дни месяца">
          {days.map((day) => {
            const dayTasks = tasksByDate.get(day.date) ?? []

            const isToday = day.date === today

            const isSelected = day.date === selectedDate

            const activeCount = dayTasks.filter((task) => !task.completed).length

            const completedCount = dayTasks.length - activeCount

            const isOverdue = day.date < today && activeCount > 0

            const className = [
              styles.day,
              !day.isCurrentMonth ? styles.outsideMonth : '',
              isToday ? styles.today : '',
              isSelected ? styles.selected : '',
              isOverdue ? styles.overdue : '',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <button
                key={day.date}
                type="button"
                className={className}
                aria-pressed={isSelected}
                aria-current={isToday ? 'date' : undefined}
                aria-label={`${formatCalendarDay(day.date)}. Активных задач: ${activeCount}. Выполненных: ${completedCount}${isOverdue ? '. Есть просроченные задачи' : ''}`}
                onClick={() => onDateChange(day.date)}
              >
                <span className={styles.dayNumber}>{day.day}</span>

                <span className={styles.indicators} aria-hidden="true">
                  {dayTasks.slice(0, dayTasks.length > 3 ? 2 : 3).map((task) => (
                    <span
                      key={task.id}
                      className={styles.dot}
                      style={{
                        backgroundColor: getTaskColor(task),
                      }}
                    />
                  ))}
                  {dayTasks.length > 3 && <span className={styles.more}>+</span>}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <section className={styles.daySection} aria-labelledby="selected-day-title">
        <div className={styles.dayHeader}>
          <div className={styles.dayInfo}>
            <h2 id="selected-day-title" className={styles.dayTitle}>
              {formatCalendarDay(selectedDate)}
            </h2>

            <span className={styles.taskCount}>Задач: {selectedTasks.length}</span>
          </div>

          <Button variant="secondary" className={styles.createButton} onClick={onCreate}>
            <Plus size={18} aria-hidden="true" />
            Добавить задачу
          </Button>
        </div>

        {selectedTasks.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>На этот день задач нет</p>

            <p className={styles.emptyDescription}>Добавь задачу, чтобы запланировать этот день</p>
          </div>
        ) : (
          <div className={styles.taskSections}>
            {activeTasks.length > 0 && (
              <div className={styles.taskSection}>
                <h3 className={styles.sectionTitle}>Активные задачи · {activeTasks.length}</h3>

                <TaskList tasks={activeTasks} lists={lists} onToggle={onToggle} onMenu={onMenu} />
              </div>
            )}

            {completedTasks.length > 0 && (
              <div className={styles.taskSection}>
                <h3 className={styles.sectionTitle}>Выполненные · {completedTasks.length}</h3>

                <TaskList
                  tasks={completedTasks}
                  lists={lists}
                  onToggle={onToggle}
                  onMenu={onMenu}
                />
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

export default Calendar
