import { useId, type ReactElement, type ReactNode, cloneElement, isValidElement } from 'react'
import { cn } from '../../lib/cn'
import { Label } from './Label'

/**
 * The one form field: label, control, hint, error. Wraps TextField, Textarea or Select.
 * It wires id/aria-describedby/aria-invalid onto the control.
 */
export function Field({ label, hint, error, required, className, children }: {
  label: ReactNode
  hint?: ReactNode
  error?: ReactNode
  required?: boolean
  className?: string
  children: ReactElement<{ id?: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }>
}) {
  const autoId = useId()
  const id = isValidElement(children) && children.props.id ? children.props.id : autoId
  const hintId = `${id}-hint`
  const control = isValidElement(children)
    ? cloneElement(children, { id, 'aria-describedby': error || hint ? hintId : undefined, 'aria-invalid': error ? true : undefined })
    : children
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="ms-0.5 text-ff-danger-500" aria-hidden="true">*</span>}
      </Label>
      {control}
      {error ? <span id={hintId} className="text-caption text-ff-danger-700">{error}</span> : hint ? <span id={hintId} className="text-caption text-secondary">{hint}</span> : null}
    </div>
  )
}
