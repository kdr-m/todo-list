export interface Task {
  id: string
  title: string
  description: string
  completed: boolean

  dueDate: string | null
  dueTime: string | null

  listId: string | null
  tagIds: string[]

  createdAt: string
  updatedAt: string
  completedAt: string | null
}

export type TaskDraft = Pick<Task, 'title' | 'description' | 'dueDate' | 'dueTime' | 'listId'>
