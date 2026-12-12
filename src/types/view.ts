export type View = 'all' | 'today' | 'completed' | 'calendar'

export type TaskCounts = Record<Exclude<View, 'calendar'>, number>
