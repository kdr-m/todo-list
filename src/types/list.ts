export type ListColor = 'blue' | 'pink' | 'green' | 'purple' | 'orange'

export type ListIcon = 'briefcase' | 'heart' | 'shopping' | 'education' | 'folder'

export interface TaskListDefinition {
  id: string
  name: string
  color: ListColor
  icon: ListIcon
}

export type ListCounts = Record<string, number>

export type ListDraft = Pick<TaskListDefinition, 'name' | 'color' | 'icon'>
