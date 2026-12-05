import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/shell/PageHeader'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Switch } from '../../components/ui/Switch'
import { Avatar } from '../../components/ui/Avatar'
import { StatusChip } from '../../components/ui/Badge'
import { Icon } from '../../components/icons/Icon'
import { Segmented } from '../../components/intelligence/Segmented'
import { SandboxDialog } from '../../components/intelligence/Modals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import {
  AUTONOMY_LEVELS, DISPATCH_CAPABILITIES, DISPATCH_DECISIONS, DISPATCH_GUARDRAILS, type AutonomyLevel,
} from '../../data/intelligence'
import { cn } from '../../lib/cn'

const LEVEL_ICON: Partial<Record<AutonomyLevel, 'lock'>> = { approveFirst: 'lock' }

export function DispatchAgentPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [active, setActive] = useState(true)
  const [levels, setLevels] = useState<Record<string, AutonomyLevel>>(() => Object.fromEntries(DISPATCH_CAPABILITIES.map((c) => [c.key, c.level])))
  const [guards, setGuards] = useState<Record<string, boolean>>(() => Object.fromEntries(DISPATCH_GUARDRAILS.map((g) => [g.key, g.on])))

  const actions = (
    <>
      <label className={cn('inline-flex h-10 items-center gap-2 rounded-full px-3 text-body-sm font-medium', active ? 'bg-ff-success-50 text-ff-success-700' : 'bg-muted text-secondary')}>
        <Switch checked={active} onCheckedChange={setActive} label={t('intelligence.dispatch.agentActive')} />
        {t('intelligence.dispatch.agentActive')}
      </label>
      <Button variant="secondary" icon="flash" onClick={() => modal.open('sandbox')}>{t('intelligence.dispatch.testSandbox')}</Button>
      <Button variant="dark" icon="check">{t('intelligence.dispatch.save')}</Button>
    </>
  )

  return (
    <>
      <PageHeader
        breadcrumb={t('intelligence.dispatch.crumb')}
        back={{ to: '/agents', label: t('intelligence.dispatch.back') }}
        title={t('intelligence.dispatch.title')}
        actions={actions}
      />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-6">
          <section className="flex flex-col gap-6 rounded-card bg-inverse p-6 text-inverse-text sm:flex-row sm:items-center sm:p-8">
            <span className="inline-flex size-20 shrink-0 items-center justify-center rounded-md bg-ff-brand-500"><Icon name="send" size={36} className="text-white" /></span>
            <div className="min-w-0">
              <p className="text-overline uppercase text-inverse-muted">{t('intelligence.dispatch.meta')}</p>
              <p className="mt-2 text-statement text-inverse-text md:text-h1">{t('intelligence.dispatch.purpose')}</p>
            </div>
          </section>

          <Card tone="subtle" className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              <div><div className="text-caption text-secondary">{t('intelligence.dispatch.recommendations')}</div><div className="text-metric-lg tabular text-primary">42</div><div className="text-caption text-tertiary">{t('intelligence.dispatch.monitoring', { count: '1,284' })}</div></div>
              <div><div className="text-caption text-secondary">{t('intelligence.dispatch.approved')}</div><div className="text-metric-lg tabular text-ff-success-700">31</div><div className="text-caption text-tertiary">{t('intelligence.dispatch.ofToday', { pct: 74 })}</div></div>
              <div><div className="text-caption text-secondary">{t('intelligence.dispatch.dismissed')}</div><div className="text-metric-lg tabular text-primary">8</div><div className="text-caption text-tertiary">{t('intelligence.dispatch.withReasons')}</div></div>
              <div><div className="text-caption text-secondary">{t('intelligence.dispatch.pending')}</div><div className="text-metric-lg tabular text-ff-warning-700">3</div><div className="text-caption text-tertiary">{t('intelligence.dispatch.oldest', { time: '38 min' })}</div></div>
            </div>
            <div className="flex h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <span className="h-full bg-ff-success-500" style={{ width: '74%' }} />
              <span className="h-full bg-ff-warning-500" style={{ width: '8%' }} />
            </div>
          </Card>

          <Card tone="subtle">
            <CardHeader
              title={t('intelligence.dispatch.canDo')}
              description={t('intelligence.dispatch.canDoHint')}
              action={<Button variant="ghost" size="sm" icon="refresh">{t('intelligence.dispatch.resetPolicy')}</Button>}
            />
            <ul className="flex flex-col gap-2">
              {DISPATCH_CAPABILITIES.map((c) => (
                <li key={c.key} className="flex flex-col gap-3 rounded-md bg-surface p-4 shadow-drop-sm xl:flex-row xl:items-center xl:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <Icon name={c.icon} size={18} className="mt-0.5 text-secondary" />
                    <div className="min-w-0">
                      <div className="text-body-md font-medium text-primary">{t(`intelligence.dispatch.cap.${c.key}`)}</div>
                      <div className="text-caption text-secondary">{t(`intelligence.dispatch.capSub.${c.key}`)}</div>
                    </div>
                  </div>
                  <Segmented
                    label={t(`intelligence.dispatch.cap.${c.key}`)}
                    value={levels[c.key]}
                    onChange={(v) => setLevels((s) => ({ ...s, [c.key]: v }))}
                    options={AUTONOMY_LEVELS.map((l) => ({
                      value: l,
                      label: t(`intelligence.dispatch.level.${l}`),
                      disabled: c.disabled.includes(l),
                      icon: LEVEL_ICON[l] ? <Icon name={LEVEL_ICON[l]!} size={12} /> : undefined,
                    }))}
                  />
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <Card tone="subtle">
            <CardHeader title={t('intelligence.dispatch.guardrails')} description={t('intelligence.dispatch.guardrailsHint')} />
            <ul className="divide-y divide-line">
              {DISPATCH_GUARDRAILS.map((g) => (
                <li key={g.key} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <div className="text-body-md font-medium text-primary">{t(`intelligence.dispatch.guard.${g.key}`)}</div>
                    <div className="text-caption text-secondary">{t(`intelligence.dispatch.guardSub.${g.key}`)}</div>
                  </div>
                  <Switch checked={guards[g.key]} onCheckedChange={(v) => setGuards((s) => ({ ...s, [g.key]: v }))} label={t(`intelligence.dispatch.guard.${g.key}`)} />
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="subtle">
            <CardHeader title={t('intelligence.dispatch.recent')} action={<button type="button" className="focus-ring rounded-sm text-body-sm font-medium text-ff-brand-500">{t('intelligence.dispatch.all')}</button>} />
            <ul className="flex flex-col gap-3">
              {DISPATCH_DECISIONS.map((d) => (
                <li key={d.shipment} className="flex items-start gap-3 rounded-md bg-surface p-4 shadow-drop-sm">
                  <Avatar name={d.who} size={36} />
                  <div className="min-w-0 flex-1">
                    <div className="text-body-md text-primary">{d.text}</div>
                    <div className="text-caption text-secondary">{d.wait}</div>
                    <StatusChip tone={d.status === 'pending' ? 'warning' : 'success'} className="mt-2">{t(`intelligence.dispatch.status.${d.status}`)}</StatusChip>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <SandboxDialog open={modal.isOpen('sandbox')} onClose={modal.close} />
    </>
  )
}
