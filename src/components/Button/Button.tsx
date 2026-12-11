import type { ComponentPropsWithoutRef } from 'react'

import styles from './Button.module.css'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: 'primary' | 'secondary' | 'danger'
}

function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={`${styles.button} ${styles[variant]} ${className}`}>
      {children}
    </button>
  )
}

export default Button
