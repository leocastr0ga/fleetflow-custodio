import { useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../icons/Icon'
import type { IconName } from '../icons/icon-map'
import { IconButton } from '../ui/Button'
import { Separator } from '../ui/Separator'
import { Field } from '../ui/Field'
import { TextField } from '../ui/TextField'
import { cn } from '../../lib/cn'

/** Kit TextField with a leading glyph and an optional trailing control. Field wires id and aria onto it. */
function IconTextField({ icon, trailing, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { icon?: IconName; trailing?: ReactNode }) {
  return (
    <span className={cn('relative flex items-center', rest.disabled && 'opacity-60')}>
      {icon && <Icon name={icon} size={16} className="pointer-events-none absolute start-3 text-tertiary" />}
      <TextField {...rest} className={cn(icon && 'ps-10', trailing ? 'pe-10' : undefined, className)} />
      {trailing && <span className="absolute end-1 flex">{trailing}</span>}
    </span>
  )
}

/** Labelled auth input: kit Field + TextField, with a leading glyph. */
export function AuthField({ label, icon, trailing, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: IconName; trailing?: ReactNode }) {
  return (
    <Field label={label} className={className}>
      <IconTextField icon={icon} trailing={trailing} {...rest} />
    </Field>
  )
}

/** Password input with the show/hide toggle. */
export function PasswordField({ label, value, onChange, defaultValue, autoFocus }: { label: string; value?: string; onChange?: (v: string) => void; defaultValue?: string; autoFocus?: boolean }) {
  const { t } = useTranslation()
  const [show, setShow] = useState(false)
  return (
    <AuthField
      label={label}
      icon="password"
      type={show ? 'text' : 'password'}
      autoComplete="current-password"
      autoFocus={autoFocus}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onChange={(e) => onChange?.(e.target.value)}
      trailing={
        <IconButton
          icon={show ? 'viewOff' : 'view'}
          label={show ? t('intelligence.auth.hidePassword') : t('intelligence.auth.showPassword')}
          onClick={() => setShow((s) => !s)}
          className="size-8 border-0 bg-transparent"
        />
      }
    />
  )
}

/** Four-segment strength meter and the rule checklist beneath it. */
export function PasswordStrength({ value }: { value: string }) {
  const { t } = useTranslation()
  const rules = [
    { key: 'length', ok: value.length >= 12 },
    { key: 'symbol', ok: /[^A-Za-z]/.test(value) },
    { key: 'history', ok: false },
  ]
  const score = Math.min(4, [value.length >= 8, value.length >= 12, /[0-9]/.test(value) && /[^A-Za-z0-9]/.test(value), value.length >= 16].filter(Boolean).length)
  const colors = ['bg-ff-danger-500', 'bg-ff-warning-500', 'bg-ff-lime-400', 'bg-ff-success-500']
  return (
    <div className="mt-2">
      <div className="grid grid-cols-4 gap-1" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <span key={i} className={cn('h-1 rounded-full', i < score ? colors[score - 1] : 'bg-muted')} />)}
      </div>
      <div className="mt-1.5 text-caption text-secondary">{t('intelligence.auth.strength')}</div>
      <ul className="mt-2 flex flex-col gap-1.5">
        {rules.map((r) => (
          <li key={r.key} className="flex items-center gap-2 text-caption text-secondary">
            <span className={cn('inline-flex size-3.5 items-center justify-center rounded-full border', r.ok ? 'border-ff-success-500 bg-ff-success-500 text-white' : 'border-strong')}>
              {r.ok && <Icon name="check" size={9} />}
            </span>
            {t(`intelligence.auth.rule.${r.key}`)}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Six one-time-code boxes with a dash after the third. Advances focus as digits are typed. */
export function OtpInput({ label }: { label: string }) {
  const baseId = useId()
  const focusBox = (i: number) => document.getElementById(`${baseId}-${i}`)?.focus()
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const setAt = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1)
    setDigits((prev) => prev.map((x, j) => (j === i ? d : x)))
    if (d && i < 5) focusBox(i + 1)
  }
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-2">
      {digits.map((d, i) => (
        <span key={i} className="contents">
          {i === 3 && <span className="text-strong" aria-hidden="true">–</span>}
          <TextField
            id={`${baseId}-${i}`}
            value={d}
            onChange={(e) => setAt(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) focusBox(i - 1) }}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            aria-label={`${label} ${i + 1}`}
            autoFocus={i === 0}
            className="h-14 min-w-0 max-w-18 text-center text-h2 tabular focus:border-ff-brand-500"
          />
        </span>
      ))}
    </div>
  )
}

export function AuthDivider({ label }: { label: string }) {
  return (
    <div className="my-5 flex items-center gap-3 text-caption text-tertiary">
      <Separator className="flex-1" />
      {label}
      <Separator className="flex-1" />
    </div>
  )
}

export function AuthNotice({ tone, icon, title, children }: { tone: 'danger' | 'ai'; icon: IconName; title: ReactNode; children?: ReactNode }) {
  return (
    <div role={tone === 'danger' ? 'alert' : 'note'} className={cn('mb-6 flex gap-3 rounded-card p-4', tone === 'danger' ? 'bg-ff-danger-50' : 'bg-ff-ai-50')}>
      <Icon name={icon} size={16} className={cn('mt-0.5', tone === 'danger' ? 'text-ff-danger-500' : 'text-ff-brand-500')} />
      <div className="min-w-0">
        <div className={cn('text-body-md font-medium', tone === 'danger' ? 'text-ff-danger-700' : 'text-ff-brand-600')}>{title}</div>
        {children && <div className="mt-1 text-body-sm text-primary">{children}</div>}
      </div>
    </div>
  )
}
