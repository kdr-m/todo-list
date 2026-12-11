export function getLocalDate(date = new Date()): string {
  const year = date.getFullYear()

  const month = String(date.getMonth() + 1).padStart(2, '0')

  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatTaskDate(value: string): string {
  const now = new Date()

  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)

  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (value === getLocalDate(now)) {
    return 'Сегодня'
  }

  if (value === getLocalDate(tomorrow)) {
    return 'Завтра'
  }

  if (value === getLocalDate(yesterday)) {
    return 'Вчера'
  }

  const date = new Date(`${value}T00:00:00`)

  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  }).format(date)
}
