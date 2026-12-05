import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Bar } from '../../components/ui/Bar'
import { KpiStrip } from '../../components/ui/Stats'
import { SegmentedControl } from '../../components/ui/Controls'
import { Icon } from '../../components/icons/Icon'
import { AnalystConversation } from '../../components/intelligence/AnalystConversation'
import { ScheduleReportFlow } from '../../components/intelligence/Modals'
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
      <SegmentedControl
        label={t('intelligence.analytics.range')}
        value={range}
        onValueChange={setRange}
        options={[{ value: '7d', label: t('intelligence.analytics.days7') }, { value: '30d', label: t('intelligence.analytics.days30') }, { value: 'quarter', label: t('intelligence.analytics.quarter') }]}
      />
      <Button variant="secondary" icon="download">{t('intelligence.analytics.exportReport')}</Button>
      <Button variant="primary" icon="calendar" onClick={() => modal.open('schedule-report')}>{t('intelligence.analytics.scheduleReport')}</Button>
    </>
  )

  return (
    <>
      <PageHeader breadcrumb={t('intelligence.analytics.crumb')} title={t('nav.analytics')} actions={actions} />

      <KpiStrip
        label={t('intelligence.analytics.kpis')}
        items={KPIS.map((k) => ({
          label: t(`intelligence.analytics.kpi.${k.key}`),
          value: k.value,
          delta: k.delta,
          deltaTone: k.tone === 'good' ? 'lime' : 'down',
          sub: t(`intelligence.analytics.kpiSub.${k.key}`),
        }))}
      />

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <Card
          tone="subtle"
          className="flex min-w-0 flex-col"
          title={t('intelligence.analytics.onTime')}
          description={t('intelligence.analytics.onTimeHint')}
          action={<span className="flex items-center gap-2 text-caption text-secondary"><span className="h-0.5 w-5 bg-ff-black" />{t('intelligence.analytics.thisPeriod')}</span>}
        >
          <div>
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
        </Card>

        <Card tone="subtle" className="flex min-w-0 flex-col" title={t('intelligence.analytics.revenue')} description={t('intelligence.analytics.revenueHint')}>
          <ul className="flex flex-col gap-4">
            {REVENUE_BY_CUSTOMER.map((c, i) => (
              <li key={c.name} className={cn('rounded-md p-2', i === 0 && 'bg-muted')}>
                <div className="flex items-center gap-2.5">
                  <span className={cn('inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-white', c.color)}><Icon name={c.icon} size={12} /></span>
                  <span className="min-w-0 flex-1 truncate text-body-md text-primary">{c.name}</span>
                  <span className="tabular text-body-md font-medium text-primary">{c.amount}</span>
                  <span className="tabular text-caption text-tertiary">{c.share}</span>
                </div>
                <Bar value={c.pct} tone="ink" className="mt-2" />
              </li>
            ))}
          </ul>
        </Card>

        <AnalystConversation className="lg:row-span-2" />

        <Card tone="subtle" className="flex min-w-0 flex-col" title={t('intelligence.analytics.volume')} description={t('intelligence.analytics.volumeHint')}>
          <div className="relative">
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
        </Card>

        <Card tone="subtle" className="flex min-w-0 flex-col" title={t('intelligence.analytics.exceptionMix')} description={t('intelligence.analytics.exceptionHint')}>
          <div className="flex flex-wrap items-center gap-6">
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
        </Card>
      </div>

      <ScheduleReportFlow open={modal.isOpen('schedule-report')} onClose={modal.close} />
    </>
  )
}
