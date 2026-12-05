import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, IconButton } from '../../components/ui/Button'
import { OpsHeader } from '../../components/operations/OpsHeader'
import { OpsMap, type OpsPath, type OpsPin } from '../../components/operations/OpsMap'
import { AgentTag, AiOrb, CustomerTile, Initials, Segmented } from '../../components/operations/primitives'
import { EditStopsModal } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { CUSTOMERS, ROUTE_COMPARISON, ROUTE_STOPS } from '../../data/operations'
import { cn } from '../../lib/cn'

// Stop positions in the 1000 x 600 map space, numbered as in the optimized sequence.
const STOP_XY: [number, number][] = [
  [203, 349], [200, 323], [162, 266], [200, 233], [218, 214], [234, 135],
  [312, 178], [358, 204], [412, 233], [385, 285], [340, 298],
]

const PINS: OpsPin[] = STOP_XY.map(([x, y], i) => ({ id: `s${i + 1}`, x, y, kind: 'stop', num: i + 1 }))

const PATHS: OpsPath[] = [
  { d: 'M203 349 L340 298 L385 285 L412 233 L358 204 L312 178 L234 135 L218 214 L200 233 L162 266 L200 323 Z', tone: 'current' },
  { d: 'M203 349 L200 323 L162 266 L200 233 L218 214 L234 135 L312 178 L358 204 L412 233 L385 285 L340 298 Z', tone: 'optimized' },
]

export function RoutePage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [day, setDay] = useState<'today' | 'tomorrow' | 'week'>('tomorrow')

  return (
    <>
      <OpsHeader
        breadcrumb={t('operations.route.crumb')}
        title={t('operations.route.title')}
        actions={
          <>
            <Segmented
              label={t('operations.route.day')}
              value={day}
              onChange={setDay}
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

      <div className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
        <section className="flex min-w-0 flex-col rounded-card bg-subtle p-4">
          <div className="flex items-start justify-between gap-3 px-1 pt-1">
            <div>
              <h2 className="text-h2 text-primary">{t('operations.route.panel.title')}</h2>
              <p className="text-caption text-secondary">{t('operations.route.panel.sub')}</p>
            </div>
            <IconButton icon="moreVertical" label={t('operations.common.more')} className="size-8 border-0 bg-transparent shadow-none" />
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-card bg-surface p-3">
            <Initials name="Emily Rodriguez" size={36} />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-primary">Emily Rodriguez</div>
              <div className="truncate text-caption text-secondary">{t('operations.route.panel.driver')}</div>
            </div>
          </div>
          <ol className="mt-3 flex max-h-[560px] flex-col overflow-y-auto">
            {ROUTE_STOPS.map((s) => {
              const c = CUSTOMERS[s.customer]
              return (
                <li key={s.num} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-inverse text-caption font-semibold text-white tabular">{s.num}</span>
                  <CustomerTile color={c.color} icon={c.icon} size={24} dark={c.dark} />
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
        </section>

        <section className="relative min-h-[640px] overflow-hidden rounded-card">
          <OpsMap
            label={t('operations.route.map')}
            pins={PINS}
            paths={PATHS}
            height="h-full"
            legend={
              <>
                <span className="inline-flex items-center gap-2"><span className="w-5 border-t-2 border-dotted border-ff-neutral-500" />{t('operations.route.legend.current', { mi: '86.0' })}</span>
                <span className="inline-flex items-center gap-2"><span className="w-5 border-t-[3px] border-ff-brand-500" />{t('operations.route.legend.optimized', { mi: '79.8' })}</span>
              </>
            }
          />
          <div className="absolute end-[6%] bottom-[4%] w-[min(440px,calc(100%-3rem))] rounded-card bg-surface p-5 shadow-drop-lg">
            <AgentTag>{t('operations.route.agent')}</AgentTag>
            <h2 className="mt-3 text-h2 text-primary">{t('operations.route.better.title')}</h2>
            <table className="mt-3 w-full text-body-sm">
              <thead>
                <tr className="text-overline uppercase text-tertiary">
                  <th scope="col" className="py-1.5 text-start font-medium">{t('operations.route.cols.metric')}</th>
                  <th scope="col" className="py-1.5 text-end font-medium">{t('operations.route.cols.current')}</th>
                  <th scope="col" className="py-1.5 text-end font-medium text-ff-brand-600">{t('operations.route.cols.optimized')}</th>
                  <th scope="col" className="py-1.5 text-end font-medium">{t('operations.route.cols.change')}</th>
                </tr>
              </thead>
              <tbody>
                {ROUTE_COMPARISON.map((r) => (
                  <tr key={r.key} className="border-t border-line">
                    <td className="py-2 text-primary">{t(`operations.route.metrics.${r.key}`)}</td>
                    <td className="py-2 text-end tabular text-secondary">{r.current}</td>
                    <td className="py-2 text-end tabular font-medium text-primary">{r.optimized}</td>
                    <td className="py-2 text-end"><span className={cn('rounded-full px-2 py-0.5 text-caption font-medium tabular', r.good ? 'bg-ff-lime-50 text-ff-lime-700' : 'bg-ff-danger-50 text-ff-danger-700')}>{r.change}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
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

      <EditStopsModal open={modal.isOpen('edit-stops')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}
