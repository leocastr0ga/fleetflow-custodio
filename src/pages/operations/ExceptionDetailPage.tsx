import type { ReactNode } from 'react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { OpsHeader } from '../../components/operations/OpsHeader'
import { AgentTag, Chip, CustomerTile, Initials, Panel, AiPanel } from '../../components/operations/primitives'
import { ResolveExceptionModal } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { CUSTOMERS } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

const TONES = ['professional', 'concise', 'reassuring'] as const

export function ExceptionDetailPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [tone, setTone] = useState<(typeof TONES)[number]>('professional')
  const atlas = CUSTOMERS.atlas

  return (
    <>
      <OpsHeader
        back={{ to: '/exceptions', label: t('operations.common.back') }}
        breadcrumb={t('operations.exceptionDetail.crumb')}
        title={t('operations.exceptionDetail.title')}
        actions={
          <>
            <Button variant="secondary" icon="users">{t('operations.exceptionDetail.assign')}</Button>
            <Button variant="secondary" icon="tracking">{t('operations.exceptionDetail.openShipment')}</Button>
            <Button variant="dark" icon="check" onClick={() => modal.open('resolve')}>{t('operations.exceptionDetail.resolve')}</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="flex min-w-0 flex-col gap-6">
          <section className="grid gap-x-8 gap-y-5 rounded-card bg-subtle p-6 md:grid-cols-4">
            <Fact label={t('operations.exceptionDetail.facts.severity')}>
              <span className="inline-flex h-6 items-center gap-2 rounded-full bg-ff-danger-50 px-2.5 text-caption font-semibold uppercase text-ff-danger-700"><span className="size-1.5 rounded-full bg-ff-danger-500" />{t('operations.severity.critical')}</span>
            </Fact>
            <Fact label={t('operations.exceptionDetail.facts.status')}>
              <Chip tone="danger" icon="close">{t('operations.exceptionDetail.facts.failed')}</Chip>
            </Fact>
            <Fact label={t('operations.exceptionDetail.facts.customer')}>
              <span className="flex items-center gap-2 text-body-md text-primary"><CustomerTile color={atlas.color} icon={atlas.icon} size={24} />Atlas Home Goods</span>
            </Fact>
            <Fact label={t('operations.exceptionDetail.facts.driver')}>
              <span className="flex items-center gap-2 text-body-md text-primary"><Initials name="Darnell Price" size={24} />Darnell Price</span>
            </Fact>
            <Fact label={t('operations.exceptionDetail.facts.opened')} className="md:col-span-2">
              <span className="text-body-md text-primary">11:48 AM · {t('operations.exceptionDetail.facts.byAgent')}</span>
            </Fact>
            <Fact label={t('operations.exceptionDetail.facts.owner')} className="md:col-span-2">
              <span className="flex items-center gap-2 text-body-md text-primary"><Initials name="Priya Nair" size={24} />Priya Nair</span>
            </Fact>
          </section>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {(['delay', 'cost', 'sla', 'similar'] as const).map((k) => (
              <Panel key={k} className="flex flex-col gap-1">
                <div className="text-overline uppercase text-tertiary">{t(`operations.exceptionDetail.metrics.${k}.label`)}</div>
                <div className="text-metric-lg tabular text-primary">{t(`operations.exceptionDetail.metrics.${k}.value`)}</div>
                <div className={cn('text-caption', k === 'delay' ? 'text-ff-danger-700' : k === 'sla' ? 'text-ff-warning-700' : 'text-secondary')}>{t(`operations.exceptionDetail.metrics.${k}.sub`)}</div>
              </Panel>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Panel tone="surface" className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-h2 text-primary">{t('operations.exceptionDetail.timeline.title')}</h2>
                <span className="text-caption text-tertiary">{t('operations.exceptionDetail.timeline.zone')}</span>
              </div>
              <ol className="flex flex-col">
                {(['arrived', 'noReceiver', 'opened'] as const).map((k, i, arr) => (
                  <li key={k} className="relative grid grid-cols-[4.5rem_1fr] gap-3 pb-5 last:pb-0">
                    <span className="pt-0.5 text-caption tabular text-tertiary">{t(`operations.exceptionDetail.timeline.${k}.time`)}</span>
                    <span className="relative ps-9">
                      <span className={cn('absolute start-0 top-0 inline-flex size-6 items-center justify-center rounded-full text-white', k === 'arrived' ? 'bg-ff-success-500' : k === 'noReceiver' ? 'bg-ff-danger-500' : 'bg-inverse')}>
                        <Icon name={k === 'arrived' ? 'check' : k === 'noReceiver' ? 'alert' : 'ai'} size={12} />
                      </span>
                      {i < arr.length - 1 && <span className="absolute start-[11px] top-6 -bottom-1 w-px bg-line" />}
                      <span className="block text-body-md font-medium text-primary">{t(`operations.exceptionDetail.timeline.${k}.title`)}</span>
                      <span className="block text-caption text-secondary">{t(`operations.exceptionDetail.timeline.${k}.sub`)}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex gap-2 border-t border-line pt-4">
                <input
                  aria-label={t('operations.exceptionDetail.timeline.note')}
                  placeholder={t('operations.exceptionDetail.timeline.note')}
                  className="focus-ring h-9 min-w-0 flex-1 rounded-full border border-strong bg-surface px-4 text-body-sm text-primary placeholder:text-tertiary"
                />
                <Button size="sm" variant="secondary">{t('operations.exceptionDetail.timeline.add')}</Button>
              </div>
            </Panel>

            <Panel tone="surface" className="flex flex-col gap-4 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-h2 text-primary">{t('operations.exceptionDetail.evidence.title')}</h2>
                <span className="text-caption text-tertiary">{t('operations.exceptionDetail.evidence.caption')}</span>
              </div>
              <div className="relative flex aspect-[4/3] items-end overflow-hidden rounded-card bg-[linear-gradient(180deg,#d9dbe0,#b9bdc6)]">
                <div className="absolute inset-x-6 top-6 bottom-16 grid grid-cols-6 gap-1.5 opacity-60" aria-hidden>
                  {Array.from({ length: 18 }).map((_, i) => (
                    <span key={i} className="rounded-sm bg-[#8a7b60]/60" />
                  ))}
                </div>
                <div className="relative w-full bg-surface/90 p-3 text-caption text-secondary">
                  <span className="font-medium text-primary">{t('operations.exceptionDetail.evidence.photo')}</span> · 11:02 AM
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-md bg-subtle p-3">
                <Initials name="Darnell Price" size={28} />
                <div className="min-w-0">
                  <div className="text-caption font-medium text-primary">Darnell Price · {t('operations.exceptionDetail.evidence.driverNote')}</div>
                  <p className="text-body-sm text-secondary">{t('operations.exceptionDetail.evidence.note')}</p>
                </div>
              </div>
              <Button variant="secondary" size="sm" icon="download" className="self-start">BOL-48612.pdf</Button>
            </Panel>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-6">
          <AiPanel className="p-0">
            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <AgentTag>{t('operations.agents.exception')}</AgentTag>
                <span className="text-caption text-secondary">{t('operations.exceptionDetail.rec.meta')}</span>
              </div>
              <h2 className="mt-4 text-h2 text-primary">{t('operations.exceptionDetail.rec.title')}</h2>
              <dl className="mt-4 flex flex-col gap-4 text-body-sm">
                {(['what', 'why', 'rec'] as const).map((k) => (
                  <div key={k}>
                    <dt className="text-overline uppercase text-tertiary">{t(`operations.exceptionDetail.rec.${k}Label`)}</dt>
                    <dd className="mt-1 text-primary">{t(`operations.exceptionDetail.rec.${k}Text`)}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-md bg-surface p-4">
                <Fig value="8:00 AM" label={t('operations.exceptionDetail.rec.slot')} />
                <Fig value="$180" label={t('operations.exceptionDetail.rec.cost')} />
                <Fig value={t('operations.exceptionDetail.rec.noMiss')} label={t('operations.exceptionDetail.rec.sla')} tone="success" />
              </div>
            </div>
            <div className="border-t border-ff-brand-100 px-5 py-4">
              <p className="flex items-start gap-2 text-body-sm text-primary">
                <Icon name="lock" size={14} className="mt-0.5 text-ff-brand-500" />
                {t('operations.exceptionDetail.rec.needs')}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button variant="dark" icon="check">{t('operations.exceptionDetail.rec.approve')}</Button>
                <Button variant="secondary" icon="view">{t('operations.exceptionDetail.rec.other')}</Button>
                <Button variant="ghost">{t('operations.common.dismiss')}</Button>
              </div>
            </div>
          </AiPanel>

          <Panel tone="surface" className="flex flex-col gap-4 p-5">
            <div className="flex items-center justify-between gap-3">
              <Chip tone="ai">{t('operations.exceptionDetail.draft.agent')}</Chip>
              <span className="inline-flex items-center gap-2 text-body-sm text-secondary">{t('operations.exceptionDetail.draft.to')} <Initials name="Thomas Reed" size={24} /><span className="text-primary">Thomas Reed</span></span>
            </div>
            <p className="rounded-md bg-subtle p-4 text-body-md text-primary">{t('operations.exceptionDetail.draft.body')}</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-caption text-tertiary">{t('operations.exceptionDetail.draft.tone')}</span>
              <div role="radiogroup" aria-label={t('operations.exceptionDetail.draft.tone')} className="flex gap-2">
                {TONES.map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={tone === k}
                    onClick={() => setTone(k)}
                    className={cn('focus-ring h-7 rounded-full px-3 text-caption font-medium', tone === k ? 'bg-inverse text-white' : 'bg-subtle text-primary')}
                  >
                    {t(`operations.exceptionDetail.draft.tones.${k}`)}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button size="sm" variant="secondary">{t('operations.common.edit')}</Button>
              <Button size="sm" variant="ghost">{t('operations.exceptionDetail.draft.dontSend')}</Button>
              <Button size="sm" variant="primary" icon="send">{t('operations.common.send')}</Button>
            </div>
          </Panel>
        </aside>
      </div>

      <ResolveExceptionModal open={modal.isOpen('resolve')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}

function Fact({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-2">{children}</div>
    </div>
  )
}

function Fig({ value, label, tone }: { value: string; label: string; tone?: 'success' }) {
  return (
    <div className="min-w-0">
      <div className={cn('text-body-md font-medium tabular', tone === 'success' ? 'text-ff-success-700' : 'text-primary')}>{value}</div>
      <div className="text-caption text-secondary">{label}</div>
    </div>
  )
}
