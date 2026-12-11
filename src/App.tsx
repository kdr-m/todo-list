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
import type { Task, TaskDraft } from './types/task'

import styles from './App.module.css'
import TaskActions from './components/TaskActions/TaskActions'
import Toast from './components/Toast/Toast'

import TaskGroup from './components/TaskGroup/TaskGroup'
import { groupTasksByDate, sortTasksByDate, sortCompletedTasks } from './utils/tasks'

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

  const activeTasks = tasks.filter((task) => !task.completed)
  const todayTasks = sortTasksByDate(activeTasks.filter((task) => task.dueDate === today))
  const completedTasks = sortCompletedTasks(tasks.filter((task) => task.completed))

  const taskGroups = groupTasksByDate(activeTasks, today)

  const visibleTasks = {
    all: activeTasks,
    today: todayTasks,
    completed: completedTasks,
    calendar: [],
  }[view]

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
      <Navigation view={view} onViewChange={setView} onCreate={openForm} />

      <main className={styles.main}>
        <header className={styles.header}>
          <img className={styles.logo} src={logo} alt="Todo" />

          <p className={styles.date}>Сегодня, {currentDate}</p>
        </header>

        {view !== 'calendar' && (
          <nav className={styles.filters} aria-label="Фильтры задач">
            {filters.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`${styles.filter} ${view === id ? styles.activeFilter : ''}`}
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
            <h1 className={styles.title}>{viewTitles[view]}</h1>

            {visibleTasks.length > 0 && view !== 'completed' && view !== 'calendar' && (
              <div className="desktop-only">
                <Button onClick={openForm}>
                  <Plus size={18} aria-hidden="true" />
                  Создать задачу
                </Button>
              </div>
            )}
          </div>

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

          {view === 'all' && visibleTasks.length === 0 && (
            <EmptyState
              title={tasks.length ? 'Нет активных задач' : 'Пока нет задач'}
              description="Добавь задачу, чтобы начать планировать день"
              onCreate={openForm}
            />
          )}

          {view === 'today' && visibleTasks.length === 0 && (
            <EmptyState
              title="На сегодня задач нет"
              description="Самое время запланировать что-нибудь полезное"
              onCreate={openForm}
            />
          )}

          {view === 'completed' && visibleTasks.length === 0 && (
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
