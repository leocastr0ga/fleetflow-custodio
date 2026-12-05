import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/shell/PageHeader'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/icons/Icon'
import { Segmented } from '../../components/intelligence/Segmented'
import { AnalystPanel } from '../../components/intelligence/AnalystPanel'
import { ScheduleReportDialog } from '../../components/intelligence/Modals'
import { BarChart, ChartLegendDot, Donut, LineChart } from '../../components/intelligence/Charts'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import {
  EXCEPTION_MIX, KPIS, ON_TIME_SERIES, ON_TIME_TARGET, REVENUE_BY_CUSTOMER, SHIPMENT_VOLUME,
} from '../../data/intelligence'
import { cn } from '../../lib/cn'

const ON_TIME_LABELS = [
  { index: 0, text: 'Sep 4' }, { index: 7, text: 'Sep 11' }, { index: 14, text: 'Sep 18' }, { index: 21, text: 'Sep 25' }, { index: 29, text: 'Oct 3' },
]

export function AnalyticsPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [range, setRange] = useState<'7d' | '30d' | 'quarter'>('30d')
  const exceptionTotal = EXCEPTION_MIX.reduce((a, s) => a + s.count, 0)

  const actions = (
    <>
      <Segmented
        label={t('intelligence.analytics.range')}
        value={range}
        onChange={setRange}
        options={[{ value: '7d', label: t('intelligence.analytics.days7') }, { value: '30d', label: t('intelligence.analytics.days30') }, { value: 'quarter', label: t('intelligence.analytics.quarter') }]}
      />
      <Button variant="secondary" icon="download">{t('intelligence.analytics.exportReport')}</Button>
      <Button variant="primary" icon="calendar" onClick={() => modal.open('schedule-report')}>{t('intelligence.analytics.scheduleReport')}</Button>
    </>
  )

  return (
    <>
      <PageHeader breadcrumb={t('intelligence.analytics.crumb')} title={t('nav.analytics')} actions={actions} />

      <section aria-label={t('intelligence.analytics.kpis')} className="mb-6 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3 xl:grid-cols-6">
        {KPIS.map((k) => (
          <div key={k.key} className="min-w-0 border-line xl:border-s xl:ps-6 first:xl:border-s-0 first:xl:ps-0">
            <div className="text-overline uppercase text-tertiary">{t(`intelligence.analytics.kpi.${k.key}`)}</div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-metric-lg tabular text-primary">{k.value}</span>
              <span className={cn('rounded-full px-2 py-0.5 text-caption font-medium tabular', k.tone === 'good' ? 'bg-ff-lime-400 text-ff-black' : 'bg-ff-danger-50 text-ff-danger-700')}>{k.delta}</span>
            </div>
            <div className="text-caption text-secondary">{t(`intelligence.analytics.kpiSub.${k.key}`)}</div>
          </div>
        ))}
      </section>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <section className="flex min-w-0 flex-col rounded-card bg-subtle p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-h2 text-primary">{t('intelligence.analytics.onTime')}</h2>
              <p className="mt-0.5 text-body-sm text-secondary">{t('intelligence.analytics.onTimeHint')}</p>
            </div>
            <span className="flex items-center gap-2 text-caption text-secondary"><span className="h-0.5 w-5 bg-ff-black" />{t('intelligence.analytics.thisPeriod')}</span>
          </div>
          <div className="mt-4">
            <LineChart
              values={ON_TIME_SERIES}
              labels={ON_TIME_LABELS}
              min={92}
              max={98}
              ticks={[98, 96, 94, 92]}
              target={ON_TIME_TARGET}
              targetLabel={t('intelligence.analytics.target', { value: '95%' })}
              initialIndex={24}
              ariaLabel={t('intelligence.analytics.onTime')}
              tooltip={(i) => (
                <div className="min-w-44 rounded-md bg-inverse px-3 py-2.5 text-caption text-inverse-text shadow-drop-lg">
                  <div className="mb-1.5 font-medium">{t('intelligence.analytics.dayLabel', { day: 'Sep 28' })}</div>
                  <div className="flex justify-between gap-4"><span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-white" />{t('intelligence.analytics.onTimeLabel')}</span><span className="tabular">{ON_TIME_SERIES[i]}%</span></div>
                  <div className="flex justify-between gap-4"><span className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-ff-danger-500" />{t('intelligence.analytics.lateLoads')}</span><span className="tabular">{Math.round((100 - ON_TIME_SERIES[i]) * 6.4)}</span></div>
                </div>
              )}
            />
          </div>
        </section>

        <section className="flex min-w-0 flex-col rounded-card bg-subtle p-5">
          <h2 className="text-h2 text-primary">{t('intelligence.analytics.revenue')}</h2>
          <p className="mt-0.5 text-body-sm text-secondary">{t('intelligence.analytics.revenueHint')}</p>
          <ul className="mt-5 flex flex-col gap-4">
            {REVENUE_BY_CUSTOMER.map((c, i) => (
              <li key={c.name} className={cn('rounded-md p-2', i === 0 && 'bg-muted')}>
                <div className="flex items-center gap-2.5">
                  <span className={cn('inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-white', c.color)}><Icon name={c.icon} size={12} /></span>
                  <span className="min-w-0 flex-1 truncate text-body-md text-primary">{c.name}</span>
                  <span className="tabular text-body-md font-medium text-primary">{c.amount}</span>
                  <span className="tabular text-caption text-tertiary">{c.share}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-ff-black" style={{ width: `${c.pct}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>

        <AnalystPanel className="lg:row-span-2" />

        <section className="flex min-w-0 flex-col rounded-card bg-subtle p-5">
          <h2 className="text-h2 text-primary">{t('intelligence.analytics.volume')}</h2>
          <p className="mt-0.5 text-body-sm text-secondary">{t('intelligence.analytics.volumeHint')}</p>
          <div className="relative mt-4">
            <BarChart
              data={SHIPMENT_VOLUME.map((d) => ({ label: d.day, total: d.total, delayed: d.delayed }))}
              ticks={[{ value: 0, text: '0' }, { value: 700, text: '700' }, { value: 1100, text: '1.1k' }, { value: 1400, text: '1.4k' }]}
              max={1400}
              ariaLabel={t('intelligence.analytics.volume')}
            />
            <div className="pointer-events-none absolute end-0 top-0 min-w-44 rounded-md bg-inverse px-3 py-2.5 text-caption text-inverse-text shadow-drop-lg">
              <div className="mb-1.5 font-medium">{t('intelligence.analytics.todayShipments', { count: '1,284' })}</div>
              <div className="flex justify-between gap-4"><span>{t('intelligence.analytics.delivered')}</span><span className="tabular">612</span></div>
              <div className="flex justify-between gap-4"><span>{t('intelligence.analytics.delayed')}</span><span className="tabular">37 · 2.9%</span></div>
            </div>
          </div>
        </section>

        <section className="flex min-w-0 flex-col rounded-card bg-subtle p-5">
          <h2 className="text-h2 text-primary">{t('intelligence.analytics.exceptionMix')}</h2>
          <p className="mt-0.5 text-body-sm text-secondary">{t('intelligence.analytics.exceptionHint')}</p>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <Donut segments={EXCEPTION_MIX.map((s) => ({ count: s.count, color: s.color }))} size={150} stroke={20}>
              <span className="text-metric-md tabular text-primary">{Math.round((EXCEPTION_MIX[0].count / exceptionTotal) * 100)}%</span>
              <span className="text-caption text-secondary">{t('intelligence.analytics.trafficShare')}</span>
            </Donut>
            <ul className="flex min-w-40 flex-1 flex-col gap-2">
              {EXCEPTION_MIX.map((s) => (
                <li key={s.key} className="flex items-center gap-2 text-body-sm">
                  <ChartLegendDot color={s.color} />
                  <span className="flex-1 text-primary">{t(`intelligence.analytics.cause.${s.key}`)}</span>
                  <span className="tabular text-secondary">{s.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <ScheduleReportDialog open={modal.isOpen('schedule-report')} onClose={modal.close} />
    </>
  )
}
