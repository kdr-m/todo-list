import { getLocalDate } from './date'

export interface CalendarDay {
  date: string
  day: number
  isCurrentMonth: boolean
}

export function getCalendarDays(selectedDate: string): CalendarDay[] {
  const selected = new Date(`${selectedDate}T00:00:00`)

  const year = selected.getFullYear()
  const month = selected.getMonth()

  const firstDay = new Date(year, month, 1)

  const offset = (firstDay.getDay() + 6) % 7

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(year, month, 1 - offset + index)

    return {
      date: getLocalDate(date),
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
    }
  })
}

export function shiftCalendarMonth(selectedDate: string, offset: number): string {
  const selected = new Date(`${selectedDate}T00:00:00`)

  const nextMonth = new Date(selected.getFullYear(), selected.getMonth() + offset, 1)

  return getLocalDate(nextMonth)
}

export function formatCalendarMonth(value: string): string {
  const date = new Date(`${value}T00:00:00`)

  const formatted = new Intl.DateTimeFormat('ru-RU', {
    month: 'long',
    year: 'numeric',
  }).format(date)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

export function formatCalendarDay(value: string): string {
  const date = new Date(`${value}T00:00:00`)

  const formatted = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}
