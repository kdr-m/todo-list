import TaskCard from '../TaskCard/TaskCard'
import type { Task } from '../../types/task'
import styles from './TaskList.module.css'
import type { TaskListDefinition } from '../../types/list'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onMenu: (id: string) => void
  lists: TaskListDefinition[]
}

function TaskList({ tasks, onToggle, onMenu, lists }: TaskListProps) {
  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onMenu={onMenu}
          list={lists.find((list) => list.id === task.listId)}
        />
      ))}
    </div>
  )
}

export default TaskList
