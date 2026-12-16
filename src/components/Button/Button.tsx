import type { ButtonHTMLAttributes, ReactNode } from 'react'
import boxCube from './assets/box-cube.svg'
import boxCubeDisabled from './assets/box-cube-disabled.svg'
import styles from './Button.module.css'

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** Texto do botão (Figma: `value`). */
  children?: ReactNode
  /** Exibe o ícone `box/cube` à esquerda do texto (Figma: `asChild`). */
  showIcon?: boolean
  /** Desabilita o botão (Figma: `isDisabled`). */
  disabled?: boolean
}

export function Button({
  children = 'Button',
  showIcon = false,
  disabled = false,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={[styles.button, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {showIcon && (
        <img
          className={styles.icon}
          src={disabled ? boxCubeDisabled : boxCube}
          width={20}
          height={20}
          alt=""
          aria-hidden="true"
        />
      )}
      <span className={styles.label}>{children}</span>
    </button>
  )
}
