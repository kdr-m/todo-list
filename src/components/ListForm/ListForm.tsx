import { useEffect, useRef, useState } from 'react'
import { Check, Trash2, X } from 'lucide-react'

import { LIST_COLORS, LIST_COLOR_LABELS } from '../../constants/lists'

import { LIST_ICONS, LIST_ICON_LABELS } from '../../constants/listIcons'

import type { ListColor, ListIcon, ListDraft, TaskListDefinition } from '../../types/list'

import styles from './ListForm.module.css'

interface ListFormProps {
  list?: TaskListDefinition
  taskCount: number
  onSave: (draft: ListDraft) => string | null
  onDelete: () => string | null
  onClose: () => void
}

function ListForm({ list, taskCount, onSave, onDelete, onClose }: ListFormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const [name, setName] = useState(list?.name ?? '')

  const [color, setColor] = useState<ListColor>(list?.color ?? 'blue')

  const [icon, setIcon] = useState<ListIcon>(list?.icon ?? 'folder')

  const [error, setError] = useState<string | null>(null)

  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

  const PreviewIcon = LIST_ICONS[icon]

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    dialog.showModal()

    return () => {
      dialog.close()
    }
  }, [])

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const saveError = onSave({
      name: name.trim(),
      color,
      icon,
    })

    if (saveError) {
      setError(saveError)
    }
  }

  function handleDelete() {
    const deleteError = onDelete()

    if (deleteError) {
      setError(deleteError)
    }
  }

  function openDeleteConfirmation() {
    setError(null)
    setIsConfirmingDelete(true)
  }

  function cancelDeleteConfirmation() {
    setError(null)
    setIsConfirmingDelete(false)
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="list-form-title"
      onCancel={(event) => {
        event.preventDefault()

        if (isConfirmingDelete) {
          cancelDeleteConfirmation()
        } else {
          onClose()
        }
      }}
    >
      <div className={styles.header}>
        <h2 id="list-form-title" className={styles.title}>
          {isConfirmingDelete ? 'Удалить список?' : list ? 'Редактировать список' : 'Новый список'}
        </h2>

        <button type="button" className={styles.closeButton} aria-label="Закрыть" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      {isConfirmingDelete ? (
        <div className={styles.confirmation}>
          <div className={styles.deleteIcon}>
            <Trash2 size={32} aria-hidden="true" />
          </div>

          <p>Список «{list?.name}» будет удалён.</p>

          <p className={styles.description}>
            Все связанные с ним задачи останутся в приложении, но больше не будут принадлежать этому
            списку.
          </p>

          <p className={styles.description}>Связанных задач: {taskCount}</p>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="button" className={styles.dangerButton} onClick={handleDelete}>
            Удалить список
          </button>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={cancelDeleteConfirmation}
          >
            Отмена
          </button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSave}>
          <label className={styles.field} htmlFor="list-name">
            Название списка
            <input
              id="list-name"
              name="name"
              className={styles.input}
              type="text"
              placeholder="Например, Pet-проекты"
              value={name}
              maxLength={40}
              required
              onChange={(event) => {
                setName(event.target.value)
                setError(null)
              }}
            />
          </label>

          <fieldset className={styles.fieldset}>
            <legend>Цвет списка</legend>

            <div className={styles.colors}>
              {(Object.keys(LIST_COLORS) as ListColor[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`${styles.colorButton} ${color === item ? styles.selected : ''}`}
                  style={{
                    backgroundColor: LIST_COLORS[item],
                  }}
                  aria-label={LIST_COLOR_LABELS[item]}
                  aria-pressed={color === item}
                  onClick={() => setColor(item)}
                >
                  {color === item && <Check size={20} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.fieldset}>
            <legend>Иконка списка</legend>

            <div className={styles.icons}>
              {(Object.keys(LIST_ICONS) as ListIcon[]).map((item) => {
                const Icon = LIST_ICONS[item]

                return (
                  <button
                    key={item}
                    type="button"
                    className={`${styles.iconButton} ${icon === item ? styles.selected : ''}`}
                    aria-label={LIST_ICON_LABELS[item]}
                    aria-pressed={icon === item}
                    onClick={() => setIcon(item)}
                    style={{
                      color: LIST_COLORS[color],
                    }}
                  >
                    <Icon size={24} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className={styles.preview}>
            <span className={styles.previewLabel}>Предпросмотр</span>

            <div className={styles.previewItem}>
              <span
                className={styles.previewIcon}
                style={{
                  backgroundColor: `${LIST_COLORS[color]}26`,
                  color: LIST_COLORS[color],
                }}
              >
                <PreviewIcon size={24} aria-hidden="true" />
              </span>

              <span className={styles.previewName}>{name.trim() || 'Название списка'}</span>
            </div>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <button type="submit" className={styles.primaryButton}>
              {list ? 'Сохранить изменения' : 'Создать список'}
            </button>

            <button type="button" className={styles.secondaryButton} onClick={onClose}>
              Отмена
            </button>
          </div>

          {list && (
            <button type="button" className={styles.deleteLink} onClick={openDeleteConfirmation}>
              <Trash2 size={18} aria-hidden="true" />
              Удалить список
            </button>
          )}
        </form>
      )}
    </dialog>
  )
}

export default ListForm
