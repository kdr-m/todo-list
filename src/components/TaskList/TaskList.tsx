import TaskCard from '../TaskCard/TaskCard'
import type { Task } from '../../types/task'
import styles from './TaskList.module.css'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
}

function TaskList({ tasks, onToggle }: TaskListProps) {
  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={onToggle} />
      ))}
    </div>
  )
}

export default TaskList
