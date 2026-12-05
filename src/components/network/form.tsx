import { useState, type ReactNode } from 'react'
import { Field } from '../ui/Field'
import { TextField } from '../ui/TextField'
import { Select } from '../ui/Select'

/**
 * Create-screen helpers for the network area, composed only of kit parts (Field + TextField / Select).
 * The agent-filled / needs-check / read-only look is a className on the kit control, not a new tone system.
 */
export type FillTone = 'plain' | 'ai' | 'warn' | 'readonly'

const FILL: Record<FillTone, string | undefined> = {
  plain: undefined,
  ai: 'border-ff-brand-200! bg-ff-ai-50!',
  warn: 'border-ff-warning-500! bg-ff-warning-50!',
  readonly: 'border-line! bg-subtle! text-secondary!',
}

/** Field + TextField with an uncontrolled default value. */
export function TextEntry({ label, value, tone = 'plain', type = 'text', placeholder, hint }: { label: string; value?: string; tone?: FillTone; type?: string; placeholder?: string; hint?: ReactNode }) {
  return (
    <Field label={label} hint={hint} className="min-w-0">
      <TextField type={type} defaultValue={value} placeholder={placeholder} readOnly={tone === 'readonly'} className={FILL[tone]} />
    </Field>
  )
}

/** Field + Select that owns its own selection (the create screens are not wired to a form yet). */
export function ChoiceEntry({ label, value, options, tone = 'plain', hint }: { label: string; value: string; options: string[]; tone?: FillTone; hint?: ReactNode }) {
  const [v, setV] = useState(value)
  return (
    <Field label={label} hint={hint} className="min-w-0">
      <Select value={v} onValueChange={setV} label={label} options={options.map((o) => ({ value: o, label: o }))} className={['w-full min-w-0', FILL[tone]].filter(Boolean).join(' ')} />
    </Field>
  )
}

/** Numbered step heading used on the create screens (01, 02 ...). */
export function StepHeading({ n, title, description, aside }: { n: string; title: string; description?: string; aside?: ReactNode }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-sm bg-inverse px-1.5 text-caption font-medium text-inverse-text tabular">{n}</span>
        <div>
          <h2 className="text-h2 text-primary">{title}</h2>
          {description && <p className="mt-0.5 text-caption text-secondary">{description}</p>}
        </div>
      </div>
      {aside}
    </div>
  )
}
