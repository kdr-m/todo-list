import TaskCard from '../TaskCard/TaskCard'

import type { Task } from '../../types/task'

import styles from './TaskList.module.css'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onMenu: (id: string) => void
}

function TaskList({ tasks, onToggle, onMenu }: TaskListProps) {
  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={onToggle} onMenu={onMenu} />
      ))}
    </div>
  )
}

export default TaskList
