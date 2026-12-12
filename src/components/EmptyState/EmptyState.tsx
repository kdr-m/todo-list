import { Plus } from 'lucide-react'

import emptyStateImage from '../../assets/images/empty-state.svg'
import Button from '../Button/Button'

import styles from './EmptyState.module.css'

interface EmptyStateProps {
  title?: string
  description?: string
  onCreate?: () => void
}

function EmptyState({
  title = 'Пока нет задач',
  description = 'Добавь первую задачу, чтобы начать планировать день',
  onCreate,
}: EmptyStateProps) {
  return (
    <div className={styles.container}>
      <img className={styles.illustration} src={emptyStateImage} alt="" />

      <h2 className={styles.title}>{title}</h2>

      <p className={styles.description}>{description}</p>

      {onCreate && (
        <Button className={styles.button} onClick={onCreate}>
          <Plus size={20} aria-hidden="true" />
          Создать первую задачу
        </Button>
      )}
    </div>
  )
}

export default EmptyState
