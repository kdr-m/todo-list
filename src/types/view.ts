export type View = 'all' | 'today' | 'completed' | 'calendar'

export type ListView = `list:${string}`

export type ActiveView = View | ListView

export type TaskCounts = Record<Exclude<View, 'calendar'>, number>

export function isListView(view: ActiveView): view is ListView {
  return view.startsWith('list:')
}
