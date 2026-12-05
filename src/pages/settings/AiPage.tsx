import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Switch } from '../../components/ui/Switch'
import { Icon } from '../../components/icons/Icon'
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
          <Button variant="dark" icon="check">{t('settings.actions.saveChanges')}</Button>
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
                  <button
                    key={lvl}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDefaultLevel(lvl)}
                    className={cn('focus-ring flex min-h-40 flex-col items-start gap-2 rounded-card border p-4 text-start transition-colors', selected ? 'border-ff-brand-500 bg-ff-ai-50 shadow-brand' : 'border-line bg-subtle hover:bg-muted')}
                  >
                    <LevelBars level={lvl} />
                    <span className="text-h3 text-primary">{t(`settings.ai.levels.${lvl}`)}</span>
                    <span className="text-caption text-secondary">{t(`settings.ai.levelDesc.${lvl}`)}</span>
                    {lvl === 'approveFirst' && <span className="mt-auto rounded-full bg-surface px-2 py-0.5 text-caption font-medium text-primary">{t('common.default')}</span>}
                  </button>
                )
              })}
            </div>
          </div>

          <Card tone="subtle">
            <CardHeader title={t('settings.ai.permissions')} description={t('settings.ai.permissionsHint')} action={<Button variant="ghost" size="sm" icon="refresh">{t('settings.ai.resetRecommended')}</Button>} />
            <ul className="flex flex-col gap-3">
              {AI_CAPABILITIES.map((cap) => (
                <li key={cap.key} className="rounded-card bg-surface p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-body-md font-medium text-primary">{t(`settings.ai.cap.${cap.key}`)}</div>
                      <div className="text-caption text-secondary">{cap.agent}</div>
                    </div>
                  </div>
                  <div role="radiogroup" aria-label={t(`settings.ai.cap.${cap.key}`)} className="flex flex-wrap gap-1 rounded-full bg-subtle p-1">
                    {LEVELS.map((lvl) => {
                      const selected = capLevels[cap.key] === lvl
                      return (
                        <button
                          key={lvl}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setCapLevels((prev) => ({ ...prev, [cap.key]: lvl }))}
                          className={cn('focus-ring inline-flex h-8 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full px-3 text-body-sm transition-colors', selected ? 'bg-surface font-medium text-primary shadow' : 'text-secondary hover:text-primary')}
                        >
                          {lvl === 'approveFirst' && <Icon name="lock" size={12} />}
                          {t(`settings.ai.levels.${lvl}`)}
                        </button>
                      )
                    })}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 rounded-card bg-inverse p-5 text-inverse-text">
            <div className="min-w-0">
              <div className="text-h2">{t('settings.ai.running')}</div>
              <div className="text-caption text-inverse-muted">{t('settings.ai.runningHint')}</div>
              <p className="mt-2 text-body-sm text-inverse-muted">{t('settings.ai.runningBody')}</p>
            </div>
            <Switch defaultChecked label={t('settings.ai.running')} />
          </div>

          <Card tone="subtle">
            <CardHeader title={t('settings.ai.whoApproves')} description={t('settings.ai.whoApprovesHint')} />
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
