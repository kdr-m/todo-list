import { getLocalDate } from './date'

const monthFormatter = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' })
const dayFormatter = new Intl.DateTimeFormat('ru-RU', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

// The numeric Date constructor interprets years 0–99 as 1900–1999.
function makeDate(year: number, month: number, day: number): Date {
  const date = new Date(0)
  date.setFullYear(year, month, day)
  date.setHours(0, 0, 0, 0)
  return date
}

export interface CalendarDay {
  date: string
  day: number
  isCurrentMonth: boolean
}

export function getCalendarDays(selectedDate: string): CalendarDay[] {
  const selected = new Date(`${selectedDate}T00:00:00`)

  const year = selected.getFullYear()
  const month = selected.getMonth()

  const firstDay = makeDate(year, month, 1)

  const offset = (firstDay.getDay() + 6) % 7

  const daysInMonth = makeDate(year, month + 1, 0).getDate()
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7

  return Array.from({ length: cellCount }, (_, index) => {
    const date = makeDate(year, month, 1 - offset + index)

    return {
      date: getLocalDate(date),
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
    }
  })
}

export function shiftCalendarMonth(selectedDate: string, offset: number): string {
  const selected = new Date(`${selectedDate}T00:00:00`)

  const nextMonth = makeDate(selected.getFullYear(), selected.getMonth() + offset, 1)

  return getLocalDate(nextMonth)
}

export function formatCalendarMonth(value: string): string {
  const date = new Date(`${value}T00:00:00`)

  const formatted = monthFormatter.format(date)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}

export function formatCalendarDay(value: string): string {
  const date = new Date(`${value}T00:00:00`)

  const formatted = dayFormatter.format(date)

  return formatted.charAt(0).toUpperCase() + formatted.slice(1)
}
