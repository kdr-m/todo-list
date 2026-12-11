import { useState } from 'react'
import logo from './assets/images/logo.svg'
import Navigation from './components/Navigation/Navigation'
import type { View } from './types/view'
import styles from './App.module.css'
import EmptyState from './components/EmptyState/EmptyState'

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

  const currentDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <div className={styles.app}>
      <Navigation view={view} onViewChange={setView} />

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
          <h1 className={styles.title}>{viewTitles[view]}</h1>

          {view === 'all' && <EmptyState onCreate={() => setView('all')} createDisabled />}

          {view === 'today' && (
            <EmptyState
              title="На сегодня задач нет"
              description="Самое время запланировать что-нибудь полезное"
            />
          )}

          {view === 'completed' && (
            <EmptyState
              title="Пока нет выполненных задач"
              description="Здесь будут отображаться твои завершённые задачи"
            />
          )}
        </section>
      </main>
    </div>
  )
}

export default App
