import { useRef } from 'react'
import { Search, X } from 'lucide-react'

import styles from './SearchBar.module.css'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className={styles.search} role="search" aria-label="Поиск задач">
      <Search className={styles.icon} size={20} aria-hidden="true" />

      <input
        ref={inputRef}
        id="task-search"
        name="search"
        className={styles.input}
        type="search"
        placeholder="Поиск задач..."
        aria-label="Поиск задач"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      {value.length > 0 && (
        <button
          className={styles.clearButton}
          type="button"
          aria-label="Очистить поиск"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default SearchBar
