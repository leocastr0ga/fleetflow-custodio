import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SaveAction, SettingsFrame } from '../../components/settings/SettingsFrame'
import { Avatar } from '../../components/ui/Avatar'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { ChoiceCard } from '../../components/ui/ChoiceCard'
import { SegmentedControl } from '../../components/ui/Controls'
import { Switch } from '../../components/ui/Switch'
import { AI_CAPABILITIES, LEVELS, type Level } from '../../data'
import { cn } from '../../lib/cn'

const APPROVERS = [
  { key: 'dispatch', name: 'James Whitaker', backup: 'Sarah Bennett' },
  { key: 'customer', name: 'Priya Nair', backup: 'Olivia Grant' },
  { key: 'maintenance', name: "Kevin O'Brien", backup: 'Sarah Bennett' },
  { key: 'cost', name: 'Sarah Bennett', backup: null },
] as const

export function AiPage() {
  const { t } = useTranslation()
  const [defaultLevel, setDefaultLevel] = useState<Level>('approveFirst')
  const [capLevels, setCapLevels] = useState<Record<string, Level>>(() => Object.fromEntries(AI_CAPABILITIES.map((c) => [c.key, c.level])))

  return (
    <SettingsFrame
      section="ai"
      actions={
        <>
          <Button variant="secondary" icon="shield">{t('settings.actions.viewAuditLog')}</Button>
          <SaveAction variant="dark" />
        </>
      }
    >
      <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div>
            <h2 className="text-h2 text-primary">{t('settings.nav.ai')}</h2>
            <p className="mt-0.5 text-body-md text-secondary">{t('settings.ai.description')}</p>
          </div>

          <div>
            <h3 className="mb-3 text-body-md font-medium text-primary">{t('settings.ai.defaultLevel')}</h3>
            <div role="radiogroup" aria-label={t('settings.ai.defaultLevel')} className="grid grid-cols-2 gap-3 md:grid-cols-5">
              {LEVELS.map((lvl) => {
                const selected = defaultLevel === lvl
                return (
                  <ChoiceCard key={lvl} selected={selected} onSelect={() => setDefaultLevel(lvl)} className="min-h-40">
                    <LevelBars level={lvl} />
                    <span className="text-h3 text-primary">{t(`settings.ai.levels.${lvl}`)}</span>
                    <span className="text-caption text-secondary">{t(`settings.ai.levelDesc.${lvl}`)}</span>
                    {lvl === 'approveFirst' && <Badge className="mt-auto">{t('common.default')}</Badge>}
                  </ChoiceCard>
                )
              })}
            </div>
          </div>

          <Card tone="subtle" title={t('settings.ai.permissions')} description={t('settings.ai.permissionsHint')} action={<Button variant="ghost" size="sm" icon="refresh">{t('settings.ai.resetRecommended')}</Button>}>
            <ul className="flex flex-col gap-3">
              {AI_CAPABILITIES.map((cap) => (
                <li key={cap.key} className="rounded-card bg-surface p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-body-md font-medium text-primary">{t(`settings.ai.cap.${cap.key}`)}</div>
                      <div className="text-caption text-secondary">{cap.agent}</div>
                    </div>
                  </div>
                  <SegmentedControl
                    label={t(`settings.ai.cap.${cap.key}`)}
                    value={capLevels[cap.key]}
                    onValueChange={(lvl) => setCapLevels((prev) => ({ ...prev, [cap.key]: lvl }))}
                    options={LEVELS.map((lvl) => ({ value: lvl, label: t(`settings.ai.levels.${lvl}`), icon: lvl === 'approveFirst' ? 'lock' : undefined }))}
                    className="w-full"
                  />
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card tone="inverse" className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-h2">{t('settings.ai.running')}</div>
              <div className="text-caption text-inverse-muted">{t('settings.ai.runningHint')}</div>
              <p className="mt-2 text-body-sm text-inverse-muted">{t('settings.ai.runningBody')}</p>
            </div>
            <Switch defaultChecked label={t('settings.ai.running')} />
          </Card>

          <Card tone="subtle" title={t('settings.ai.whoApproves')} description={t('settings.ai.whoApprovesHint')}>
            <ul className="flex flex-col">
              {APPROVERS.map((a) => (
                <li key={a.key} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
                  <Avatar name={a.name} size={36} />
                  <div className="min-w-0">
                    <div className="text-caption text-secondary">{t(`settings.ai.approvers.${a.key}`)}</div>
                    <div className="truncate text-body-md font-medium text-primary">{a.name}</div>
                    <div className="text-caption text-tertiary">{a.backup ? t('settings.ai.backup', { name: a.backup }) : t('settings.ai.backupNone')}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </SettingsFrame>
  )
}

/** Five-step meter: how far the level reaches. */
function LevelBars({ level }: { level: Level }) {
  const n = LEVELS.indexOf(level) + 1
  return (
    <span aria-hidden="true" className="flex gap-1">
      {LEVELS.map((l, i) => (
        <span key={l} className={cn('h-1 w-4 rounded-full', i < n ? 'bg-ff-brand-500' : 'bg-strong')} />
      ))}
    </span>
  )
}
