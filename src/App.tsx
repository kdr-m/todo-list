import { useState } from 'react'

import { Plus } from 'lucide-react'

import logo from './assets/images/logo.svg'

import Navigation from './components/Navigation/Navigation'
import EmptyState from './components/EmptyState/EmptyState'
import Button from './components/Button/Button'
import TaskForm from './components/TaskForm/TaskForm'
import TaskList from './components/TaskList/TaskList'
import TaskActions from './components/TaskActions/TaskActions'
import TaskGroup from './components/TaskGroup/TaskGroup'
import Toast from './components/Toast/Toast'
import SearchBar from './components/SearchBar/SearchBar'

import { useTasks } from './hooks/useTasks'
import { getLocalDate } from './utils/date'

import {
  groupTasksByDate,
  sortTasksByDate,
  sortCompletedTasks,
  filterTasksByQuery,
} from './utils/tasks'

import type { View, TaskCounts } from './types/view'
import type { Task, TaskDraft } from './types/task'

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
  { id: 'completed', label: 'Готово' },
] as const

function App() {
  const [view, setView] = useState<View>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [actionTaskId, setActionTaskId] = useState<string | null>(null)

  const { tasks, addTask, toggleTask, updateTask, deleteTask, notice, dismissNotice } = useTasks()

  const actionTask = tasks.find((task) => task.id === actionTaskId)

  const today = getLocalDate()

  const currentDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  // Task filtering

  const activeTasks = tasks.filter((task) => !task.completed)

  const todayTasks = sortTasksByDate(activeTasks.filter((task) => task.dueDate === today))

  const completedTasks = sortCompletedTasks(tasks.filter((task) => task.completed))

  // Navigation counters

  const counts: TaskCounts = {
    all: activeTasks.length,
    today: todayTasks.length,
    completed: completedTasks.length,
  }

  // Search

  const sectionTasks = {
    all: activeTasks,
    today: todayTasks,
    completed: completedTasks,
    calendar: [],
  }[view]

  const visibleTasks = filterTasksByQuery(sectionTasks, searchQuery)

  const isSearching = searchQuery.trim().length > 0

  const taskGroups = view === 'all' ? groupTasksByDate(visibleTasks, today) : []

  // Navigation

  function handleViewChange(nextView: View) {
    if (nextView !== view) {
      setSearchQuery('')
    }

    setView(nextView)
  }

  // Task form

  function openForm() {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingTask(null)
  }

  function handleSaveTask(draft: TaskDraft) {
    if (editingTask) {
      updateTask(editingTask.id, draft)
      closeForm()
      return
    }

    addTask(draft)
    closeForm()
    setSearchQuery('')

    if (
      view === 'completed' ||
      view === 'calendar' ||
      (view === 'today' && draft.dueDate !== today)
    ) {
      setView('all')
    }
  }

  function handleEditTask(task: Task) {
    setActionTaskId(null)
    setEditingTask(task)
    setIsFormOpen(true)
  }

  function handleDeleteTask(id: string) {
    deleteTask(id)
    setActionTaskId(null)
  }

  return (
    <div className={styles.app}>
      <Navigation view={view} counts={counts} onViewChange={handleViewChange} onCreate={openForm} />

      <main className={styles.main}>
        <header className={styles.header}>
          <img className={styles.logo} src={logo} alt="Todo" />

          <p className={styles.date}>Сегодня, {currentDate}</p>

          {view !== 'calendar' && (
            <div className={styles.searchArea}>
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
          )}
        </header>

        {view !== 'calendar' && (
          <nav className={styles.filters} aria-label="Фильтры задач">
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`${styles.filter} ${view === id ? styles.activeFilter : ''}`}
                aria-pressed={view === id}
                onClick={() => handleViewChange(id)}
              >
                <span>{label}</span>

                <span className={styles.filterCount}>{counts[id]}</span>
              </button>
            ))}
          </nav>
        )}

        <section className={styles.workspace}>
          <div className={styles.workspaceHeader}>
            <h1 className={styles.title}>{viewTitles[view]}</h1>

            {sectionTasks.length > 0 && view !== 'completed' && view !== 'calendar' && (
              <div className="desktop-only">
                <Button onClick={openForm}>
                  <Plus size={18} aria-hidden="true" />
                  Создать задачу
                </Button>
              </div>
            )}
          </div>

          {isSearching && view !== 'calendar' && (
            <p className={styles.searchResult} role="status">
              Найдено: {visibleTasks.length}
            </p>
          )}

          {view === 'all' && taskGroups.length > 0 && (
            <div className={styles.taskGroups}>
              {taskGroups.map((group) => (
                <TaskGroup
                  key={group.id}
                  title={group.title}
                  tasks={group.tasks}
                  isOverdue={group.id === 'overdue'}
                  onToggle={toggleTask}
                  onMenu={setActionTaskId}
                />
              ))}
            </div>
          )}

          {(view === 'today' || view === 'completed') && visibleTasks.length > 0 && (
            <TaskList tasks={visibleTasks} onToggle={toggleTask} onMenu={setActionTaskId} />
          )}

          {isSearching && visibleTasks.length === 0 && view !== 'calendar' && (
            <div className={styles.searchEmpty}>
              <EmptyState
                title="Ничего не найдено"
                description="Попробуй изменить поисковый запрос"
              />

              <Button variant="secondary" onClick={() => setSearchQuery('')}>
                Очистить поиск
              </Button>
            </div>
          )}

          {!isSearching && view === 'all' && visibleTasks.length === 0 && (
            <EmptyState
              title={tasks.length ? 'Нет активных задач' : 'Пока нет задач'}
              description="Добавь задачу, чтобы начать планировать день"
              onCreate={openForm}
            />
          )}

          {!isSearching && view === 'today' && visibleTasks.length === 0 && (
            <EmptyState
              title="На сегодня задач нет"
              description="Самое время запланировать что-нибудь полезное"
              onCreate={openForm}
            />
          )}

          {!isSearching && view === 'completed' && visibleTasks.length === 0 && (
            <EmptyState
              title="Пока нет выполненных задач"
              description="Здесь будут отображаться твои завершённые задачи"
            />
          )}
        </section>
      </main>

      {isFormOpen && (
        <TaskForm
          key={editingTask?.id ?? 'new'}
          task={editingTask ?? undefined}
          initialDate={view === 'today' ? today : ''}
          onSave={handleSaveTask}
          onClose={closeForm}
        />
      )}

      {actionTask && (
        <TaskActions
          key={actionTask.id}
          task={actionTask}
          onEdit={() => handleEditTask(actionTask)}
          onDelete={() => handleDeleteTask(actionTask.id)}
          onClose={() => setActionTaskId(null)}
        />
      )}

      {notice && <Toast notice={notice} onClose={dismissNotice} />}
    </div>
  )
}

export default App
