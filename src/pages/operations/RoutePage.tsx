import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, IconButton } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { Card } from '../../components/ui/Card'
import { AgentTag, AiOrb } from '../../components/ui/AgentCard'
import { Avatar } from '../../components/ui/Avatar'
import { Badge } from '../../components/ui/Badge'
import { SegmentedControl } from '../../components/ui/Controls'
import { DataTable } from '../../components/ui/DataTable'
import { NetworkMap, type MapRoute, type MapPin } from '../../components/ui/NetworkMap'
import { CustomerTile } from '../../components/operations/domain'
import { EditStopsFlow } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { CUSTOMERS, ROUTE_COMPARISON, ROUTE_STOPS } from '../../data/operations'
import { cn } from '../../lib/cn'

// Stop positions in the 1000 x 600 map space, numbered as in the optimized sequence.
const STOP_XY: [number, number][] = [
  [203, 349], [200, 323], [162, 266], [200, 233], [218, 214], [234, 135],
  [312, 178], [358, 204], [412, 233], [385, 285], [340, 298],
]

type RouteRow = (typeof ROUTE_COMPARISON)[number]

const PINS: MapPin[] = STOP_XY.map(([x, y], i) => ({ id: `s${i + 1}`, x, y, kind: 'stop', num: i + 1 }))

const PATHS: MapRoute[] = [
  { d: 'M203 349 L340 298 L385 285 L412 233 L358 204 L312 178 L234 135 L218 214 L200 233 L162 266 L200 323 Z', tone: 'current' },
  { d: 'M203 349 L200 323 L162 266 L200 233 L218 214 L234 135 L312 178 L358 204 L412 233 L385 285 L340 298 Z', tone: 'optimized' },
]

export function RoutePage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [day, setDay] = useState<'today' | 'tomorrow' | 'week'>('tomorrow')

  return (
    <>
      <PageHeader
        breadcrumb={t('operations.route.crumb')}
        title={t('operations.route.title')}
        actions={
          <>
            <SegmentedControl
              label={t('operations.route.day')}
              value={day}
              onValueChange={setDay}
              options={[
                { value: 'today', label: t('operations.route.days.today') },
                { value: 'tomorrow', label: t('operations.route.days.tomorrow') },
                { value: 'week', label: t('operations.route.days.week') },
              ]}
            />
            <Button variant="secondary" icon="download">{t('operations.route.export')}</Button>
            <Button variant="primary" icon="check">{t('operations.route.apply')}</Button>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[22.5rem_minmax(0,1fr)]">
        <Card className="flex min-w-0 flex-col p-4">
          <div className="flex items-start justify-between gap-3 px-1 pt-1">
            <div>
              <h2 className="text-h2 text-primary">{t('operations.route.panel.title')}</h2>
              <p className="text-caption text-secondary">{t('operations.route.panel.sub')}</p>
            </div>
            <IconButton icon="moreVertical" label={t('operations.common.more')} className="size-8 border-0 bg-transparent shadow-none" />
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-card bg-surface p-3">
            <Avatar name="Emily Rodriguez" size={36} tone="neutral" />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-primary">Emily Rodriguez</div>
              <div className="truncate text-caption text-secondary">{t('operations.route.panel.driver')}</div>
            </div>
          </div>
          <ol className="mt-3 flex max-h-140 flex-col overflow-y-auto">
            {ROUTE_STOPS.map((s) => {
              const c = CUSTOMERS[s.customer]
              return (
                <li key={s.num} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-inverse text-caption font-semibold text-white tabular">{s.num}</span>
                  <CustomerTile color={c.color} icon={c.icon} size={24} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-body-sm font-medium text-primary">{s.name} · {s.city}</div>
                    <div className={cn('truncate text-caption', s.note === 'movedUp' ? 'text-ff-brand-600' : s.note === 'late' ? 'text-ff-success-700' : 'text-secondary')}>
                      {t('operations.route.window', { window: s.window })}
                      {s.note === 'movedUp' && ` · ${t('operations.route.movedUp')}`}
                      {s.note === 'late' && ` · ${t('operations.route.wasLate')}`}
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="text-body-sm font-medium tabular text-primary">{s.eta}</div>
                    <div className="text-caption text-tertiary">{t('operations.route.eta')}</div>
                  </div>
                </li>
              )
            })}
          </ol>
        </Card>

        <section className="relative min-h-160 overflow-hidden rounded-card">
          <NetworkMap
            label={t('operations.route.map')}
            pins={PINS}
            routes={PATHS}
            height="h-full"
            legend={
              <>
                <span className="inline-flex items-center gap-2"><span className="w-5 border-t-2 border-dotted border-ff-neutral-500" />{t('operations.route.legend.current', { mi: '86.0' })}</span>
                <span className="inline-flex items-center gap-2"><span className="w-5 border-t-3 border-ff-brand-500" />{t('operations.route.legend.optimized', { mi: '79.8' })}</span>
              </>
            }
          />
          <div className="absolute end-[6%] bottom-[4%] w-[calc(100%-3rem)] max-w-110 rounded-card bg-surface p-5 shadow-drop-lg">
            <AgentTag>{t('operations.route.agent')}</AgentTag>
            <h2 className="mt-3 text-h2 text-primary">{t('operations.route.better.title')}</h2>
            <DataTable<RouteRow>
              className="mt-3"
              caption={t('operations.route.better.title')}
              rows={[...ROUTE_COMPARISON]}
              rowKey={(r) => r.key}
              columns={[
                { key: 'metric', header: t('operations.route.cols.metric'), cell: (r) => <span className="text-body-sm text-primary">{t(`operations.route.metrics.${r.key}`)}</span> },
                { key: 'current', header: t('operations.route.cols.current'), align: 'end', cell: (r) => <span className="text-body-sm tabular text-secondary">{r.current}</span> },
                { key: 'optimized', header: <span className="text-ff-brand-600">{t('operations.route.cols.optimized')}</span>, align: 'end', cell: (r) => <span className="text-body-sm font-medium tabular text-primary">{r.optimized}</span> },
                { key: 'change', header: t('operations.route.cols.change'), align: 'end', cell: (r) => <Badge tone={r.good ? 'lime' : 'danger'} className="tabular">{r.change}</Badge> },
              ]}
            />
            <p className="mt-3 flex items-start gap-2 rounded-md bg-ff-ai-50 p-3 text-caption text-ff-brand-700">
              <AiOrb size={14} className="mt-0.5" />
              {t('operations.route.better.note')}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button variant="dark" size="sm" icon="check">{t('operations.route.better.apply')}</Button>
              <Button variant="secondary" size="sm" onClick={() => modal.open('edit-stops')}>{t('operations.route.better.edit')}</Button>
              <Button variant="ghost" size="sm">{t('operations.route.better.keep')}</Button>
            </div>
          </div>
        </section>
      </div>

      <EditStopsFlow open={modal.isOpen('edit-stops')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}
