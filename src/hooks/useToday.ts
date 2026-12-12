import { useEffect, useState } from 'react'
import { getLocalDate } from '../utils/date'

// Keep relative dates and daily counters current without requiring a page reload.
export function useToday(): string {
  const [today, setToday] = useState(getLocalDate)

  useEffect(() => {
    const refresh = () => setToday(getLocalDate())
    const intervalId = window.setInterval(refresh, 60_000)

    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)

    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  return today
}
