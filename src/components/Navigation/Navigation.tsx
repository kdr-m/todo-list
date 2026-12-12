import { CalendarDays, CircleCheck, House, ListTodo, Plus } from 'lucide-react'
import logo from '../../assets/images/logo.svg'
import type { View, ActiveView, TaskCounts } from '../../types/view'
import styles from './Navigation.module.css'
import type { TaskListDefinition, ListCounts } from '../../types/list'
import ListNavigation from '../ListNavigation/ListNavigation'

interface NavigationProps {
  view: ActiveView
  counts: TaskCounts

  lists: TaskListDefinition[]
  listCounts: ListCounts
  selectedListId: string | null

  onViewChange: (view: View) => void
  onCreate: () => void
  onListSelect: (id: string) => void

  onCreateList: () => void
  onManageList: (id: string) => void
  canManageLists: boolean
}

const navigationItems = [
  {
    id: 'all',
    label: 'Все задачи',
    icon: ListTodo,
  },
  {
    id: 'today',
    label: 'Сегодня',
    icon: CalendarDays,
  },
  {
    id: 'completed',
    label: 'Выполненные',
    icon: CircleCheck,
  },
  {
    id: 'calendar',
    label: 'Календарь',
    icon: CalendarDays,
  },
] as const

function Navigation({
  view,
  counts,
  lists,
  listCounts,
  selectedListId,
  onViewChange,
  onCreate,
  onListSelect,
  onCreateList,
  onManageList,
  canManageLists,
}: NavigationProps) {
  return (
    <>
      <aside className={styles.sidebar}>
        <img className={styles.logo} src={logo} alt="Todo" />

        <nav className={styles.desktopNav} aria-label="Основная навигация">
          {navigationItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`${styles.navItem} ${view === id ? styles.active : ''}`}
              aria-current={view === id ? 'page' : undefined}
              onClick={() => onViewChange(id)}
            >
              <Icon size={20} aria-hidden="true" />

              <span className={styles.navLabel}>{label}</span>

              {id !== 'calendar' && <span className={styles.count}>{counts[id]}</span>}
            </button>
          ))}
        </nav>

        <div className={styles.divider} />

        <div className={styles.listsHeader}>
          <h2>Мои списки</h2>

          <button
            className={styles.addListButton}
            type="button"
            aria-label="Добавить список"
            disabled={!canManageLists}
            onClick={onCreateList}
          >
            <Plus size={18} />
          </button>
        </div>
        <ListNavigation
          lists={lists}
          counts={listCounts}
          selectedListId={selectedListId}
          onSelect={onListSelect}
          onManage={onManageList}
          canManageLists={canManageLists}
        />
      </aside>

      <nav className={styles.bottomNav} aria-label="Мобильная навигация">
        <button
          type="button"
          className={`${styles.bottomItem} ${view !== 'calendar' ? styles.active : ''}`}
          aria-current={view !== 'calendar' ? 'page' : undefined}
          onClick={() => onViewChange('all')}
        >
          <House size={23} aria-hidden="true" />
          <span>Главная</span>
        </button>

        <button className={styles.createItem} type="button" onClick={onCreate}>
          <span className={styles.createIcon}>
            <Plus size={26} aria-hidden="true" />
          </span>

          <span>Создать</span>
        </button>

        <button
          type="button"
          className={`${styles.bottomItem} ${view === 'calendar' ? styles.active : ''}`}
          aria-current={view === 'calendar' ? 'page' : undefined}
          onClick={() => onViewChange('calendar')}
        >
          <CalendarDays size={23} aria-hidden="true" />
          <span>Календарь</span>
        </button>
      </nav>
    </>
  )
}

export default Navigation
