import { EllipsisVertical } from 'lucide-react'

import { LIST_COLORS } from '../../constants/lists'
import { LIST_ICONS } from '../../constants/listIcons'

import type { ListCounts, TaskListDefinition } from '../../types/list'

import styles from './ListNavigation.module.css'

interface ListNavigationProps {
  lists: TaskListDefinition[]
  counts: ListCounts
  selectedListId: string | null
  onSelect: (id: string) => void
  onManage: (id: string) => void
  canManageLists: boolean
}

function ListNavigation({
  lists,
  counts,
  selectedListId,
  onSelect,
  onManage,
  canManageLists,
}: ListNavigationProps) {
  return (
    <div className={styles.lists} role="group" aria-label="Мои списки">
      {lists.map((list) => {
        const Icon = LIST_ICONS[list.icon]
        const isActive = selectedListId === list.id

        return (
          <div key={list.id} className={styles.listRow}>
            <button
              type="button"
              className={`${styles.item} ${isActive ? styles.active : ''}`}
              aria-current={isActive ? 'page' : undefined}
              title={list.name}
              onClick={() => onSelect(list.id)}
            >
              <Icon
                size={20}
                style={{
                  color: LIST_COLORS[list.color],
                }}
                aria-hidden="true"
              />

              <span className={styles.name}>{list.name}</span>

              <span className={styles.count}>{counts[list.id] ?? 0}</span>
            </button>

            <button
              type="button"
              className={styles.manageButton}
              aria-label={`Управление списком ${list.name}`}
              disabled={!canManageLists}
              onClick={() => onManage(list.id)}
            >
              <EllipsisVertical size={18} aria-hidden="true" />
            </button>
          </div>
        )
      })}

      {lists.length === 0 && <p className={styles.empty}>Пока нет списков</p>}
    </div>
  )
}

export default ListNavigation
