export function isValidDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false

  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

export function isValidTime(value: unknown): value is string {
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
}

const shortDateFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })
const fullDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export function formatFullDate(date: Date): string {
  return fullDateFormatter.format(date)
}

export function getLocalDate(date = new Date()): string {
  const year = String(date.getFullYear()).padStart(4, '0')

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

  return (date.getFullYear() === now.getFullYear() ? shortDateFormatter : fullDateFormatter).format(
    date,
  )
}
