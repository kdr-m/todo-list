import { BriefcaseBusiness, Heart, ShoppingBag, GraduationCap, Folder } from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import { LIST_COLORS } from '../../constants/lists'

import type { ListIcon, ListCounts, TaskListDefinition } from '../../types/list'

import styles from './ListNavigation.module.css'

interface ListNavigationProps {
  lists: TaskListDefinition[]
  counts: ListCounts
  selectedListId: string | null
  onSelect: (id: string) => void
}

const listIcons: Record<ListIcon, LucideIcon> = {
  briefcase: BriefcaseBusiness,
  heart: Heart,
  shopping: ShoppingBag,
  education: GraduationCap,
  folder: Folder,
}

function ListNavigation({ lists, counts, selectedListId, onSelect }: ListNavigationProps) {
  return (
    <div className={styles.lists} role="group" aria-label="Мои списки">
      {lists.map((list) => {
        const Icon = listIcons[list.icon]
        const isActive = selectedListId === list.id

        return (
          <button
            key={list.id}
            type="button"
            className={`${styles.item} ${isActive ? styles.active : ''}`}
            aria-current={isActive ? 'page' : undefined}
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
        )
      })}
    </div>
  )
}

export default ListNavigation
