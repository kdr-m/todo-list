import { CircleCheck, CircleAlert, X } from 'lucide-react'

import type { ToastMessage } from '../../types/toast'

import styles from './Toast.module.css'

interface ToastProps {
  notice: ToastMessage
  onClose: () => void
}

function Toast({ notice, onClose }: ToastProps) {
  const isSuccess = notice.type === 'success'

  const Icon = isSuccess ? CircleCheck : CircleAlert

  return (
    <div className={`${styles.toast} ${styles[notice.type]}`} role={isSuccess ? 'status' : 'alert'}>
      <Icon className={styles.icon} size={22} aria-hidden="true" />

      <span className={styles.message}>{notice.message}</span>

      {isSuccess && (
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Закрыть уведомление"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default Toast
