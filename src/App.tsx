import { useState } from 'react'

import { Plus } from 'lucide-react'

import logo from './assets/images/logo.svg'

import Navigation from './components/Navigation/Navigation'
import EmptyState from './components/EmptyState/EmptyState'
import Button from './components/Button/Button'
import TaskForm from './components/TaskForm/TaskForm'
import TaskList from './components/TaskList/TaskList'

import { useTasks } from './hooks/useTasks'
import { getLocalDate } from './utils/date'

import type { View } from './types/view'
import type { TaskDraft } from './types/task'

import styles from './App.module.css'

const viewTitles: Record<View, string> = {
  all: 'Все задачи',
  today: 'Сегодняшние задачи',
  completed: 'Выполненные задачи',
  calendar: 'Календарь',
}

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'today', label: 'Сегодня' },
  { id: 'completed', label: 'Выполненные' },
] as const

function App() {
  const [view, setView] = useState<View>('all')
  const [isFormOpen, setIsFormOpen] = useState(false)

  const { tasks, addTask, toggleTask } = useTasks()

  const today = getLocalDate()

  const currentDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  const activeTasks = tasks.filter(
    (task) => !task.completed,
  )

  const todayTasks = activeTasks.filter(
    (task) => task.dueDate === today,
  )

  const completedTasks = tasks.filter(
    (task) => task.completed,
  )

  const visibleTasks = {
    all: activeTasks,
    today: todayTasks,
    completed: completedTasks,
    calendar: [],
  }[view]

  function openForm() {
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
  }

  function handleCreateTask(draft: TaskDraft) {
    addTask(draft)
    closeForm()

    if (
      view === 'completed' ||
      view === 'calendar' ||
      (view === 'today' && draft.dueDate !== today)
    ) {
      setView('all')
    }
  }

  return (
    <div className={styles.app}>
      <Navigation
        view={view}
        onViewChange={setView}
        onCreate={openForm}
      />

      <main className={styles.main}>
        <header className={styles.header}>
          <img
            className={styles.logo}
            src={logo}
            alt="Todo"
          />

          <p className={styles.date}>
            Сегодня, {currentDate}
          </p>
        </header>

        {view !== 'calendar' && (
          <nav
            className={styles.filters}
            aria-label="Фильтры задач"
          >
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`${styles.filter} ${
                  view === id ? styles.activeFilter : ''
                }`}
                aria-pressed={view === id}
                onClick={() => setView(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        )}

        <section className={styles.workspace}>
          <div className={styles.workspaceHeader}>
            <h1 className={styles.title}>
              {viewTitles[view]}
            </h1>

            {visibleTasks.length > 0 &&
              view !== 'completed' &&
              view !== 'calendar' && (
                <Button
                  className={styles.createButton}
                  onClick={openForm}
                >
                  <Plus size={18} aria-hidden="true" />
                  Создать задачу
                </Button>
              )}
          </div>

          {view !== 'calendar' &&
            visibleTasks.length > 0 && (
              <TaskList
                tasks={visibleTasks}
                onToggle={toggleTask}
              />
            )}

          {view === 'all' &&
            visibleTasks.length === 0 && (
              <EmptyState
                title={
                  tasks.length
                    ? 'Нет активных задач'
                    : 'Пока нет задач'
                }
                description="Добавь задачу, бы начать планировать день"
                onCreate={openForm}
              />
            )}

          {view === 'today' &&
            visibleTasks.length === 0 && (
              <EmptyState
                title="На сегодня задач нет"
                description="Самое время запланировать что-нибудь полезное"
                onCreate={openForm}
              />
            )}

          {view === 'completed' &&
            visibleTasks.length === 0 && (
              <EmptyState
                title="Пока нет выполненных задач"
                description="Здесь будут отображаться твои завершённые задачи"
              />
            )}
        </section>
      </main>

      {isFormOpen && (
        <TaskForm
          initialDate={view === 'today' ? today : ''}
          onSave={handleCreateTask}
          onClose={closeForm}
        />
      )}
    </div>
  )
}

export default App