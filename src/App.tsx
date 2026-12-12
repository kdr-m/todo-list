import { useRef, useState } from 'react'

import { ChevronDown, Folder, Plus } from 'lucide-react'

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
import ListNavigation from './components/ListNavigation/ListNavigation'
import ListForm from './components/ListForm/ListForm'
import Calendar from './components/Calendar/Calendar'
import DailyProgress from './components/DailyProgress/DailyProgress'
import DailySchedule from './components/DailySchedule/DailySchedule'

import { getDailyProgress } from './utils/progress'
import { useTasks } from './hooks/useTasks'
import { useLists } from './hooks/useLists'
import { useToday } from './hooks/useToday'
import { formatFullDate, getLocalDate } from './utils/date'

import {
  groupTasksByDate,
  sortTasksByDate,
  sortCompletedTasks,
  filterTasksByQuery,
} from './utils/tasks'

import { isListView } from './types/view'
import type { View, ActiveView, TaskCounts } from './types/view'
import type { Task, TaskDraft } from './types/task'

import type { ListCounts, ListDraft } from './types/list'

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
  const [view, setView] = useState<ActiveView>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => getLocalDate())

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [actionTaskId, setActionTaskId] = useState<string | null>(null)

  const [isListFormOpen, setIsListFormOpen] = useState(false)
  const [editingListId, setEditingListId] = useState<string | null>(null)
  const mobileListsRef = useRef<HTMLDetailsElement>(null)

  const {
    tasks,
    addTask,
    toggleTask,
    updateTask,
    deleteTask,
    notice,
    dismissNotice,
    detachTasksFromList,
  } = useTasks()

  const actionTask = tasks.find((task) => task.id === actionTaskId)

  const today = useToday()
  const dailyProgress = getDailyProgress(tasks, today)
  const initialTaskDate = view === 'calendar' ? selectedCalendarDate : view === 'today' ? today : ''

  const currentDate = formatFullDate(new Date(`${today}T00:00:00`))

  // Task filtering

  const activeTasks = tasks.filter((task) => !task.completed)
  const todayTasks = activeTasks.filter((task) => task.dueDate === today)
  const completedTasks = tasks.filter((task) => task.completed)

  const { lists, loadError: listsLoadError, addList, updateList, deleteList } = useLists()

  const canManageLists = !listsLoadError

  const editingList = lists.find((list) => list.id === editingListId)
  const selectedListId = isListView(view) ? view.slice('list:'.length) : null
  const selectedList = lists.find((list) => list.id === selectedListId)
  const currentTitle = isListView(view) ? (selectedList?.name ?? 'Список') : viewTitles[view]

  // Navigation counters

  const counts: TaskCounts = {
    all: activeTasks.length,
    today: todayTasks.length,
    completed: completedTasks.length,
  }

  const listCounts: ListCounts = Object.fromEntries(lists.map((list) => [list.id, 0]))

  for (const task of activeTasks) {
    if (task.listId !== null && Object.hasOwn(listCounts, task.listId)) {
      listCounts[task.listId] += 1
    }
  }

  // Search

  function getSectionTasks(): Task[] {
    if (isListView(view)) return activeTasks.filter((task) => task.listId === selectedListId)

    switch (view) {
      case 'all':
        return activeTasks
      case 'today':
        return sortTasksByDate(todayTasks)
      case 'completed':
        return sortCompletedTasks(completedTasks)
      case 'calendar':
        return []
    }
  }

  const sectionTasks = getSectionTasks()

  const visibleTasks = filterTasksByQuery(sectionTasks, searchQuery)
  const isSearching = searchQuery.trim().length > 0
  const showDailySummary = (view === 'all' || view === 'today') && !isSearching
  const taskGroups = view === 'all' || isListView(view) ? groupTasksByDate(visibleTasks, today) : []

  // Navigation

  function handleViewChange(nextView: ActiveView) {
    if (nextView !== view) {
      setSearchQuery('')
    }

    setView(nextView)
  }

  function handleListSelect(listId: string) {
    handleViewChange(`list:${listId}`)
  }

  function openListForm() {
    if (!canManageLists) return

    setEditingListId(null)
    setIsListFormOpen(true)
  }

  function openListEditor(id: string) {
    if (!canManageLists) return

    setEditingListId(id)
    setIsListFormOpen(true)
  }

  function closeListForm() {
    setIsListFormOpen(false)
    setEditingListId(null)
  }

  function handleSaveList(draft: ListDraft): string | null {
    const error = editingListId ? updateList(editingListId, draft) : addList(draft)

    if (!error) {
      closeListForm()
    }

    return error
  }

  function handleDeleteList(): string | null {
    if (!editingListId || !canManageLists) {
      return 'Не удалось удалить список'
    }

    const detachError = detachTasksFromList(editingListId)

    if (detachError) {
      return detachError
    }

    const deleteError = deleteList(editingListId)

    if (deleteError) {
      return `${deleteError}. Задачи сохранены без списка. Попробуйте удалить список повторно.`
    }

    if (selectedListId === editingListId) {
      handleViewChange('all')
    }

    closeListForm()

    return null
  }

  function handleMobileListSelect(id: string) {
    handleListSelect(id)

    const details = mobileListsRef.current

    if (details) {
      details.open = false
      details.querySelector('summary')?.focus()
    }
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

  function handleSaveTask(draft: TaskDraft): string | null {
    if (editingTask) {
      const error = updateTask(editingTask.id, draft)
      if (!error) closeForm()
      return error
    }

    const error = addTask(draft)
    if (error) return error
    closeForm()
    setSearchQuery('')

    if (view === 'calendar') {
      if (draft.dueDate) {
        setSelectedCalendarDate(draft.dueDate)
      } else {
        handleViewChange('all')
      }

      return null
    }

    if (isListView(view)) {
      if (draft.listId !== selectedListId) {
        handleViewChange(draft.listId ? `list:${draft.listId}` : 'all')
      }

      return null
    }

    if (view === 'completed' || (view === 'today' && draft.dueDate !== today)) {
      setView('all')
    }

    return null
  }

  function handleEditTask(task: Task) {
    setActionTaskId(null)
    setEditingTask(task)
    setIsFormOpen(true)
  }

  function handleDeleteTask(id: string): string | null {
    const error = deleteTask(id)
    if (!error) setActionTaskId(null)
    return error
  }

  return (
    <div className={styles.app}>
      <Navigation
        view={view}
        counts={counts}
        lists={lists}
        listCounts={listCounts}
        selectedListId={selectedListId}
        onViewChange={handleViewChange}
        onCreate={openForm}
        onListSelect={handleListSelect}
        onCreateList={openListForm}
        onManageList={openListEditor}
        canManageLists={canManageLists}
      />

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

        {listsLoadError && (
          <p className={styles.listsError} role="alert">
            {listsLoadError}. Изменение списков временно недоступно.
          </p>
        )}

        <section className={styles.workspace}>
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
          {view !== 'calendar' && (
            <details ref={mobileListsRef} className={styles.mobileLists}>
              <summary className={styles.mobileListsSummary}>
                <Folder size={18} aria-hidden="true" className={styles.mobileListsIcon} />
                <span>{selectedList ? `Список: ${selectedList.name}` : 'Мои списки'}</span>
                <ChevronDown size={18} aria-hidden="true" className={styles.mobileListsChevron} />
              </summary>

              <ListNavigation
                lists={lists}
                counts={listCounts}
                selectedListId={selectedListId}
                onSelect={handleMobileListSelect}
                onManage={openListEditor}
                canManageLists={canManageLists}
              />

              <button
                type="button"
                className={styles.mobileCreateList}
                disabled={!canManageLists}
                onClick={openListForm}
              >
                <Plus size={18} aria-hidden="true" />
                Создать список
              </button>
            </details>
          )}
          <div className={styles.workspaceHeader}>
            <h1 className={styles.title}>{currentTitle}</h1>

            {sectionTasks.length > 0 && view !== 'completed' && view !== 'calendar' && (
              <div className="desktop-only">
                <Button onClick={openForm}>
                  <Plus size={18} aria-hidden="true" />
                  Создать задачу
                </Button>
              </div>
            )}
          </div>

          <div
            className={`${styles.dashboard} ${showDailySummary ? styles.dashboardWithSummary : ''}`}
          >
            <div className={styles.taskArea}>
              {view === 'calendar' && (
                <Calendar
                  tasks={tasks}
                  lists={lists}
                  today={today}
                  selectedDate={selectedCalendarDate}
                  onDateChange={setSelectedCalendarDate}
                  onToggle={toggleTask}
                  onMenu={setActionTaskId}
                  onCreate={openForm}
                />
              )}

              {isSearching && view !== 'calendar' && (
                <p className={styles.searchResult} role="status">
                  Найдено: {visibleTasks.length}
                </p>
              )}

              {(view === 'all' || isListView(view)) && taskGroups.length > 0 && (
                <div className={styles.taskGroups}>
                  {taskGroups.map((group) => (
                    <TaskGroup
                      key={group.id}
                      title={group.title}
                      tasks={group.tasks}
                      lists={lists}
                      isOverdue={group.id === 'overdue'}
                      onToggle={toggleTask}
                      onMenu={setActionTaskId}
                    />
                  ))}
                </div>
              )}

              {(view === 'today' || view === 'completed') && visibleTasks.length > 0 && (
                <TaskList
                  tasks={visibleTasks}
                  lists={lists}
                  onToggle={toggleTask}
                  onMenu={setActionTaskId}
                />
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

              {!isSearching && isListView(view) && visibleTasks.length === 0 && (
                <EmptyState
                  title="В списке пока нет задач"
                  description="Добавь первую задачу в этот список"
                  onCreate={openForm}
                />
              )}
            </div>

            {showDailySummary && (
              <div className={styles.dashboardAside}>
                <div className={styles.progressArea}>
                  <DailyProgress stats={dailyProgress} />
                </div>

                <div className={styles.scheduleArea}>
                  <DailySchedule
                    tasks={tasks}
                    lists={lists}
                    date={today}
                    onToggle={toggleTask}
                    onMenu={setActionTaskId}
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {isFormOpen && (
        <TaskForm
          key={editingTask?.id ?? 'new'}
          task={editingTask ?? undefined}
          initialDate={initialTaskDate}
          lists={lists}
          initialListId={selectedListId}
          onSave={handleSaveTask}
          onClose={closeForm}
          listsUnavailable={Boolean(listsLoadError)}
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

      {isListFormOpen && (
        <ListForm
          key={editingListId ?? 'new'}
          list={editingList}
          taskCount={
            editingListId ? tasks.filter((task) => task.listId === editingListId).length : 0
          }
          onSave={handleSaveList}
          onDelete={handleDeleteList}
          onClose={closeListForm}
        />
      )}
    </div>
  )
}

export default App
