import TaskList from '../TaskList/TaskList'
import type { Task } from '../../types/task'
import styles from './TaskGroup.module.css'
import type { TaskListDefinition } from '../../types/list'

interface TaskGroupProps {
  title: string
  tasks: Task[]
  isOverdue?: boolean
  onToggle: (id: string) => void
  onMenu: (id: string) => void
  lists: TaskListDefinition[]
}

function TaskGroup({ title, tasks, isOverdue = false, onToggle, onMenu, lists }: TaskGroupProps) {
  return (
    <section className={styles.group}>
      <div className={styles.header}>
        <h2 className={`${styles.title} ${isOverdue ? styles.overdue : ''}`}>{title}</h2>

        <span className={styles.count}>{tasks.length}</span>
      </div>

      <TaskList tasks={tasks} lists={lists} onToggle={onToggle} onMenu={onMenu} />
    </section>
  )
}

export default TaskGroup
