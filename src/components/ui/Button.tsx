import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon, type IconProps } from '../icons/Icon'
import { Tooltip } from './Tooltip'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark' | 'danger'
export type ButtonSize = 'sm' | 'md'

const VARIANT: Record<ButtonVariant, string> = {
  primary: 'bg-ff-brand-500 text-white hover:bg-ff-brand-600 active:bg-ff-brand-700 shadow-brand',
  secondary: 'bg-surface text-primary border border-strong hover:bg-subtle',
  ghost: 'text-secondary hover:bg-muted hover:text-primary',
  dark: 'bg-inverse text-inverse-text hover:bg-inverse-2',
  danger: 'bg-ff-danger-500 text-white hover:bg-ff-danger-700',
}
const SIZE: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-body-sm gap-1.5',
  md: 'h-10 px-4 text-body-md gap-2',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: IconProps['name']
  iconEnd?: boolean
  children?: ReactNode
}

export function Button({ variant = 'secondary', size = 'md', icon, iconEnd, className, children, type = 'button', ...rest }: ButtonProps) {
  const iconEl = icon ? <Icon name={icon} size={size === 'sm' ? 14 : 16} /> : null
  return (
    <button
      type={type}
      className={cn(
        'focus-ring inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors disabled:opacity-50',
        VARIANT[variant],
        SIZE[size],
        className,
      )}
      {...rest}
    >
      {!iconEnd && iconEl}
      {children}
      {iconEnd && iconEl}
    </button>
  )
}

/** Round icon-only button (header help, bell, row actions). The label is shown as a tooltip and read by screen readers. */
export function IconButton({ icon, label, size = 'md', className, type = 'button', ...rest }: Omit<ButtonProps, 'children' | 'icon'> & { icon: IconProps['name']; label: string }) {
  return (
    <Tooltip content={label}>
      <button
        type={type}
        aria-label={label}
        className={cn('focus-ring inline-flex items-center justify-center rounded-full border border-line bg-surface text-secondary transition-colors hover:bg-subtle hover:text-primary disabled:opacity-50', size === 'sm' ? 'size-8' : 'size-10', className)}
        {...rest}
      >
        <Icon name={icon} size={size === 'sm' ? 14 : 18} />
      </button>
    </Tooltip>
  )
}
