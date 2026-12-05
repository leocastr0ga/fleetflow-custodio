import { useState, type InputHTMLAttributes, type ReactNode, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '../icons/Icon'
import type { IconName } from '../icons/icon-map'
import { cn } from '../../lib/cn'

/** Labelled input with a leading glyph. Focus turns the border brand purple, as in the original. */
export function AuthField({ label, icon, trailing, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; icon?: IconName; trailing?: ReactNode }) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-body-sm text-secondary">{label}</span>
      <span className={cn('group relative flex h-11 items-center rounded-md border border-line bg-subtle transition-colors focus-within:border-ff-brand-500 focus-within:bg-surface', rest.disabled && 'opacity-60')}>
        {icon && <Icon name={icon} size={16} className="pointer-events-none absolute start-3 text-tertiary" />}
        <input
          {...rest}
          aria-label={label}
          className={cn('h-full w-full min-w-0 bg-transparent text-body-md text-primary outline-none placeholder:text-tertiary disabled:cursor-not-allowed', icon ? 'ps-10' : 'ps-3', trailing ? 'pe-10' : 'pe-3')}
        />
        {trailing && <span className="absolute end-2 flex">{trailing}</span>}
      </span>
    </label>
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
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? t('intelligence.auth.hidePassword') : t('intelligence.auth.showPassword')} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted">
          <Icon name={show ? 'viewOff' : 'view'} size={16} />
        </button>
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
  const refs = useRef<Array<HTMLInputElement | null>>([])
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const setAt = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1)
    setDigits((prev) => prev.map((x, j) => (j === i ? d : x)))
    if (d && i < 5) refs.current[i + 1]?.focus()
  }
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-2">
      {digits.map((d, i) => (
        <span key={i} className="contents">
          {i === 3 && <span className="text-strong" aria-hidden="true">–</span>}
          <input
            ref={(el) => { refs.current[i] = el }}
            value={d}
            onChange={(e) => setAt(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) refs.current[i - 1]?.focus() }}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            aria-label={`${label} ${i + 1}`}
            autoFocus={i === 0}
            className={cn('focus-ring h-14 w-full min-w-0 max-w-[72px] rounded-md border bg-subtle text-center text-h2 tabular text-primary outline-none focus:border-ff-brand-500 focus:bg-surface', i === 0 ? 'border-ff-brand-500 bg-surface' : 'border-line')}
          />
        </span>
      ))}
    </div>
  )
}

/** Full-width outline button for SSO and magic-link options. */
export function AuthOutlineButton({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <button type="button" className="focus-ring inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-strong bg-surface text-body-md font-medium text-primary hover:bg-subtle">
      <Icon name={icon} size={16} />
      {children}
    </button>
  )
}

export function AuthDivider({ label }: { label: string }) {
  return (
    <div className="my-5 flex items-center gap-3 text-caption text-tertiary">
      <span className="h-px flex-1 bg-line" />
      {label}
      <span className="h-px flex-1 bg-line" />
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
