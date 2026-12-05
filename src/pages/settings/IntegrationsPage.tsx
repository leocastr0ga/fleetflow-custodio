import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Badge, type Tone } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Dialog } from '../../components/ui/Dialog'
import { Select } from '../../components/ui/Select'
import { TextField } from '../../components/ui/TextField'
import { Icon, type IconProps } from '../../components/icons/Icon'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { INTEGRATIONS } from '../../data'
import { cn } from '../../lib/cn'

const CATEGORY_ICON: Record<(typeof INTEGRATIONS)[number]['category'], IconProps['name']> = {
  eld: 'steering', routing: 'route', road: 'road', crm: 'building', email: 'mail', sms: 'phone', accounting: 'bank', fleet: 'creditCard', chat: 'messages',
}

const STATUS: Record<(typeof INTEGRATIONS)[number]['status'], { tone: Tone; icon: IconProps['name']; label: string; action: string }> = {
  connected: { tone: 'success', icon: 'checkCircle', label: 'statusConnected', action: 'common.manage' },
  attention: { tone: 'warning', icon: 'warningCircle', label: 'statusAttention', action: 'common.reconnect' },
  available: { tone: 'neutral', icon: 'plus', label: 'statusAvailable', action: 'common.connect' },
}

const CATEGORY_FILTERS = ['all', 'eld', 'accounting', 'loadBoards', 'messaging', 'visibility'] as const

/** Filter chip -> integration category. Load boards and visibility have no connector in the seed data yet. */
const FILTER_TO_CATEGORY: Partial<Record<(typeof CATEGORY_FILTERS)[number], (typeof INTEGRATIONS)[number]['category']>> = {
  eld: 'eld',
  accounting: 'accounting',
  messaging: 'chat',
}

const API_KEYS = [
  { id: 'k1', name: 'Dispatch sync · production', created: 'Sep 12, 2026' },
  { id: 'k2', name: 'Warehouse import', created: 'Oct 3, 2026' },
]

export function IntegrationsPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [category, setCategory] = useState<(typeof CATEGORY_FILTERS)[number]>('all')
  const connected = INTEGRATIONS.filter((i) => i.status === 'connected').length
  const attention = INTEGRATIONS.filter((i) => i.status === 'attention').length

  return (
    <SettingsFrame
      section="integrations"
      actions={
        <>
          <Button variant="secondary" icon="file">{t('settings.actions.apiDocs')}</Button>
          <Button variant="primary" icon="plus" onClick={() => modal.open('add')}>{t('settings.actions.addIntegration')}</Button>
        </>
      }
    >
      <section>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-h2 text-primary">{t('settings.nav.integrations')}</h2>
            <p className="mt-0.5 text-body-md text-secondary">{t('settings.integrations.description')}</p>
          </div>
          <div className="flex gap-2">
            <Badge tone="success" icon="checkCircle">{t('settings.integrations.connected', { count: connected })}</Badge>
            <Badge tone="warning" icon="warningCircle">{t('settings.integrations.attention', { count: attention })}</Badge>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {INTEGRATIONS.map((item) => {
            const s = STATUS[item.status]
            return (
              <Card key={item.key} tone="subtle" className="flex flex-col gap-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-rail bg-inverse text-white">
                    <Icon name={CATEGORY_ICON[item.category]} size={20} />
                  </span>
                  <Badge tone={s.tone} icon={s.icon}>{t(`settings.integrations.${s.label}`)}</Badge>
                </div>
                <div>
                  <div className="text-h3 text-primary">{item.name}</div>
                  <div className="text-caption text-secondary">{t(`settings.integrations.cat.${item.category}`)}</div>
                </div>
                <p className="flex-1 text-body-sm text-secondary">{t(`settings.integrations.desc.${item.key}`)}</p>
                <div className="flex justify-end border-t border-line pt-3">
                  <Button variant={item.status === 'available' ? 'primary' : 'ghost'} size="sm">{t(s.action)}</Button>
                </div>
              </Card>
            )
          })}
        </div>

        <Card tone="surface" className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-h3 text-primary">{t('settings.integrations.apiTitle')}</div>
            <div className="text-body-sm text-secondary">{t('settings.integrations.apiHint')}</div>
          </div>
          <Button variant="secondary" icon="key" onClick={() => modal.open('api-keys')}>{t('settings.integrations.manageKeys')}</Button>
        </Card>
      </section>

      <Dialog
        open={modal.isOpen('add')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.integrations.addTitle')}
        description={t('settings.integrations.addDescription')}
        size="lg"
        footer={<Button variant="ghost" onClick={modal.close}>{t('common.close')}</Button>}
      >
        <div role="group" aria-label={t('settings.integrations.addTitle')} className="mb-4 flex flex-wrap gap-2">
          {CATEGORY_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn('focus-ring h-8 rounded-full border px-3 text-body-sm', category === c ? 'border-ff-brand-500 bg-ff-brand-50 text-ff-brand-600' : 'border-strong bg-surface text-secondary hover:text-primary')}
            >
              {t(`settings.integrations.categories.${c}`)}
            </button>
          ))}
        </div>
        <ul className="flex flex-col">
          {INTEGRATIONS.filter((i) => category === 'all' || FILTER_TO_CATEGORY[category] === i.category).map((item) => (
            <li key={item.key} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
              <div className="min-w-0">
                <div className="text-body-md font-medium text-primary">{item.name}</div>
                <div className="truncate text-caption text-secondary">{t(`settings.integrations.desc.${item.key}`)}</div>
              </div>
              <Button variant="secondary" size="sm">{t('common.connect')}</Button>
            </li>
          ))}
        </ul>
      </Dialog>

      <Dialog
        open={modal.isOpen('api-keys')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.integrations.keysTitle')}
        description={t('settings.integrations.keysDescription')}
        footer={<Button variant="ghost" onClick={modal.close}>{t('common.close')}</Button>}
      >
        <ul className="mb-5 flex flex-col">
          {API_KEYS.map((k) => (
            <li key={k.id} className="flex items-center justify-between gap-3 border-b border-line py-3">
              <div className="min-w-0">
                <div className="truncate text-body-md font-medium text-primary">{k.name}</div>
                <div className="text-caption text-secondary">{k.created}</div>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" icon="refresh">{t('settings.integrations.rotate')}</Button>
                <Button variant="ghost" size="sm">{t('settings.integrations.revoke')}</Button>
              </div>
            </li>
          ))}
        </ul>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={t('settings.integrations.keyName')} placeholder="Dispatch sync · staging" />
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-medium text-primary">{t('settings.integrations.expiry')}</span>
            <Select value="90" onValueChange={() => undefined} label={t('settings.integrations.expiry')} className="w-full" options={[{ value: '90', label: t('settings.integrations.expiry90') }]} />
          </div>
        </div>
      </Dialog>
    </SettingsFrame>
  )
}
