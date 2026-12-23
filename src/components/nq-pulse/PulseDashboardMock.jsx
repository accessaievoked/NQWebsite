import {
  PULSE_DASHBOARD_META,
  PULSE_INSIGHTS_ROWS,
  PULSE_KPI_CARDS,
  PULSE_RECENT_CHANGES,
} from '../../data/nqPulse'

export function PulseDot({ size = 'md', variant = 'navy', className = '' }) {
  const outer = size === 'sm' ? 'size-[14px]' : 'size-[18px]'
  const inner = size === 'sm' ? 'size-[6px]' : 'size-[8px]'
  const outerTone = variant === 'light' ? 'bg-[#60A5FA]/30' : 'bg-[#60A5FA]/35'
  const innerTone = variant === 'light' ? 'bg-[#60A5FA]' : 'bg-[#2563EB]'

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${outerTone} ${outer} ${className}`}
    >
      <span className={`rounded-full ${innerTone} ${inner}`} />
    </span>
  )
}

export function PulseStatusBadge({ label, tone = 'neutral' }) {
  const toneClass =
    tone === 'leak'
      ? 'border-[#E9C4DF] bg-[#F5DCEB] text-[#7E2268]'
      : tone === 'healthy'
        ? 'border-[#BADBF8] bg-[#D7ECFE] text-[#083B8A]'
        : tone === 'positive'
          ? 'border-[#C7DCFA] bg-[#DCEAFE] text-[#143D99]'
          : 'border-[#CBDDF8] bg-[#E3EEFD] text-[#143D99]'

  return (
    <span
      className={`inline-flex h-[20px] items-center rounded-pill border px-[9px] font-sans text-[10px] font-medium leading-[14px] whitespace-nowrap ${toneClass}`}
    >
      {label}
    </span>
  )
}

export function PulseInsightsTable({
  rows = PULSE_INSIGHTS_ROWS,
  showFilter = false,
  activeFilter = 'All',
  onFilterChange,
  compact = false,
}) {
  const filteredRows =
    activeFilter === 'All'
      ? rows
      : rows.filter((row) => row.status === activeFilter)

  return (
    <div className="w-full rounded-[16px] border border-[#081a5c0f] bg-white p-[14px] sm:p-[16px]">
      <div className="mb-[6px] flex flex-wrap items-center justify-between gap-[8px] border-b border-[#081a5c0a] pb-[8px]">
        <h3 className="font-sans text-[12px] font-semibold leading-[18px] text-[#0B1226]">
          Landing page insights
        </h3>

        <div className="flex flex-wrap items-center gap-[8px]">
          {showFilter && onFilterChange && (
            <div className="flex items-center gap-[4px]">
              {['All', 'Leak', 'Healthy'].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  className={`cursor-pointer rounded-pill px-[8px] py-[2px] font-sans text-[10px] font-medium transition-colors ${
                    activeFilter === filter
                      ? 'bg-navy-800 text-white'
                      : 'border border-[#081a5c14] bg-blue-50/70 text-grey-700 hover:bg-blue-100/70'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          )}
          <span className="font-sans text-[10px] text-[#6A7690]">
            {PULSE_DASHBOARD_META.dateRange}
          </span>
        </div>
      </div>

      {/* Desktop / Tablet Row Layout */}
      <div className="hidden divide-y divide-[#081a5c0a] sm:block">
        {filteredRows.map((row) => (
          <div
            key={row.id}
            className={`grid grid-cols-[minmax(0,1fr)_58px_46px_68px] items-center gap-[8px] ${
              compact ? 'h-[36px]' : 'h-[40px]'
            }`}
          >
            <span className="truncate font-sans text-[12px] font-medium text-[#0B1226]">
              {row.pageName}
            </span>
            <span className="text-right font-inter text-[11px] tabular-nums text-[#6A7690]">
              {row.visitors}
            </span>
            <span className="text-right font-inter text-[11px] tabular-nums text-[#6A7690]">
              {row.conversionRate}
            </span>
            <div className="flex justify-end">
              <PulseStatusBadge label={row.status} tone={row.statusTone} />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Stacked Row Layout */}
      <div className="divide-y divide-[#081a5c0a] sm:hidden">
        {filteredRows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-[10px] py-[10px]"
          >
            <div className="min-w-0">
              <p className="truncate font-sans text-[13px] font-medium text-[#0B1226]">
                {row.pageName}
              </p>
              <p className="mt-[2px] font-inter text-[11px] text-[#6A7690]">
                {row.visitors} · {row.conversionRate}
              </p>
            </div>
            <PulseStatusBadge label={row.status} tone={row.statusTone} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function PulseRecentChangesFeed() {
  return (
    <div className="flex h-full flex-col justify-between rounded-[16px] border border-[#081a5c0f] bg-white p-[14px] sm:p-[16px]">
      <h3 className="font-sans text-[12px] font-semibold leading-[18px] text-[#0B1226]">
        Latest changes
      </h3>

      <div className="mt-[10px] flex flex-col gap-[10px]">
        {PULSE_RECENT_CHANGES.map((item) => (
          <div key={item.id} className="flex items-start gap-[8px]">
            <span
              aria-hidden="true"
              className="mt-[6px] size-[6px] shrink-0 rounded-full bg-navy-800"
            />
            <div className="min-w-0">
              <p className="font-sans text-[11px] font-medium leading-[15px] text-[#0B1226]">
                {item.change}
              </p>
              <p className="font-sans text-[10px] leading-[14px] text-[#6A7690]">
                {item.when}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PulseDashboardMock() {
  return (
    <div className="w-full max-w-[780px] overflow-hidden rounded-[22px] border border-[#081a5c14] bg-[#F7FAFF] shadow-[0_24px_60px_-20px_rgba(8,26,92,0.14)]">
      {/* Top Bar (206:11101) */}
      <div className="flex items-center justify-between border-b border-[#081a5c0f] bg-white px-[16px] py-[12px] sm:h-[44px] sm:px-[20px] sm:py-0">
        <div className="flex items-center gap-[8px]">
          <PulseDot size="sm" />
          <span className="font-sans text-[13px] font-semibold leading-[18px] text-[#0B1226]">
            {PULSE_DASHBOARD_META.name}
          </span>
        </div>
        <span className="font-sans text-[11px] leading-[16px] text-[#6A7690]">
          {PULSE_DASHBOARD_META.dateRange}
        </span>
      </div>

      {/* Dashboard Body (206:11107) */}
      <div className="flex flex-col gap-[12px] p-[14px] sm:p-[18px]">
        {/* KPI Row (206:11108) */}
        <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
          {PULSE_KPI_CARDS.map((kpi) => (
            <div
              key={kpi.id}
              className="flex flex-col justify-between gap-[6px] rounded-[14px] border border-[#081a5c0f] bg-white p-[14px]"
            >
              <span className="font-sans text-[11px] font-medium leading-[15px] text-[#6A7690]">
                {kpi.label}
              </span>
              <span className="font-sans text-[24px] font-semibold leading-[30px] tracking-[-0.72px] text-[#0B1226]">
                {kpi.value}
              </span>
              <div className="pt-[2px]">
                <PulseStatusBadge label={kpi.delta} tone={kpi.deltaTone} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row: Insights Table + Latest Changes */}
        <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-[minmax(0,1fr)_210px]">
          <PulseInsightsTable compact />
          <PulseRecentChangesFeed />
        </div>
      </div>
    </div>
  )
}
