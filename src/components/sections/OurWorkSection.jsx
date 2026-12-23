import { Link } from 'react-router-dom'
import { OUR_WORK_DATA } from '../../data/homepage'
import { ResultPill } from '../ui/ResultPill'

function MetricStrip() {
  return (
    <>
      {/* Mobile 2x2 Metric Grid */}
      <div className="bg-nq-metric-strip mx-auto grid w-full max-w-[362px] grid-cols-2 aspect-[1.72] overflow-hidden rounded-[28px] md:hidden">
        {OUR_WORK_DATA.metrics.map((metric, idx) => (
          <div
            key={metric.id}
            className={`flex flex-col items-center justify-center px-[10px] text-center ${
              idx % 2 === 1 ? '' : 'border-r-[0.7px] border-navy-800/20'
            } ${idx >= 2 ? 'border-t-[0.7px] border-navy-800/20' : ''}`}
          >
            <div className="flex flex-col items-center gap-[2px] text-navy-800">
              <p className="font-inter text-[28px] font-medium leading-[33px] tracking-[-0.84px] whitespace-nowrap">
                {metric.value}
              </p>
              <p className="font-sans text-[12px] font-normal leading-[17px]">
                {metric.label}
              </p>
            </div>
            <p className="mt-[4px] font-sans text-[10px] font-normal leading-[15px] tracking-[0.4px] text-navy-800/80">
              {metric.brand}
            </p>
          </div>
        ))}
      </div>

      {/* Desktop 4-Column Metric Strip */}
      <div className="bg-nq-metric-strip mx-auto hidden w-full max-w-[1114px] grid-cols-4 overflow-hidden rounded-[24.369px] md:grid">
        {OUR_WORK_DATA.metrics.map((metric, idx) => (
          <div
            key={metric.id}
            className={`flex h-[152.305px] flex-col gap-[5.222px] px-[27.85px] py-[24.369px] ${
              idx > 0 ? 'border-l-[0.87px] border-white/25' : ''
            }`}
          >
            <div className="flex flex-col gap-[3.481px] text-navy-800">
              <p className="font-inter text-[42px] font-medium leading-[46px] tracking-[-1.2px] whitespace-nowrap lg:text-[55.7px] lg:leading-[59.181px] lg:tracking-[-1.671px]">
                {metric.value}
              </p>
              <p className="font-inter text-[13.925px] font-normal leading-[20.888px]">
                {metric.label}
              </p>
            </div>
            <div className="pt-[12.184px]">
              <p className="font-sans text-[10.444px] font-normal leading-[13.925px] tracking-[0.6266px] whitespace-nowrap text-navy-800">
                {metric.brand}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function CaseThumbnail({ item, className }) {
  return (
    <div className={`relative shrink-0 overflow-hidden bg-[#e6edff] ${className}`}>
      <img
        src={item.image}
        alt={item.brand}
        loading="lazy"
        decoding="async"
        className={`pointer-events-none absolute max-w-none ${item.imageWrapClass}`}
      />
    </div>
  )
}

export function OurWorkSection() {
  return (
    <section
      id="our-work"
      className="w-full scroll-mt-[84px] bg-white px-[20px] py-[28px] md:px-[28px] lg:scroll-mt-[100px] lg:px-[40px] lg:py-[32px]"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-[40px] md:gap-[48px]">
        {/* Section Header + Metrics wrapper */}
        <div className="flex flex-col gap-[44px] md:gap-[56px]">
          <div className="flex flex-col items-center gap-[10px] text-center md:gap-[28px]">
            <h2 className="font-sans text-[40px] font-medium leading-[42px] tracking-[-1.6px] text-grey-900 md:text-[89px] md:leading-[100px] md:tracking-[-3.56px]">
              <span>{OUR_WORK_DATA.headingPrimary} </span>
              <span className="font-serif text-[42px] font-medium italic leading-[42px] tracking-[-0.42px] text-navy-800 md:text-[89px] md:leading-[100px] md:tracking-[-0.89px]">
                {OUR_WORK_DATA.headingAccent}
              </span>
            </h2>
            <p className="max-w-[362px] font-sans text-[13px] font-normal leading-[20px] text-grey-700 md:max-w-[543px] md:text-[18px] md:leading-[28px]">
              {OUR_WORK_DATA.subheading}
            </p>
          </div>

          {/* Metrics Summary */}
          <MetricStrip />
        </div>

        {/* Mobile Horizontal Scroll Case Cards */}
        <div className="no-scrollbar -mx-[20px] flex snap-x snap-mandatory gap-[10.5px] overflow-x-auto px-[20px] pb-[4px] md:hidden">
          {OUR_WORK_DATA.cases.map((item) => {
            const cardBody = (
              <>
                <CaseThumbnail
                  item={item}
                  className="h-[147.8px] w-full rounded-[14px]"
                />
                <div className="flex flex-1 flex-col justify-between gap-[10px] px-[7px] pt-[10px] pb-[6px]">
                  <div className="flex flex-col gap-[7px]">
                    <div className="flex flex-wrap items-center gap-[6px]">
                      <span className="font-sans text-[10px] font-normal leading-[14px] tracking-[0.5px] uppercase text-grey-700">
                        {item.category}
                      </span>
                      {item.pilotTag && (
                        <ResultPill variant="pilot" size="xs">
                          {item.pilotTag}
                        </ResultPill>
                      )}
                    </div>
                    <h3 className="font-sans text-[20px] font-medium leading-[25px] tracking-[-0.6px] text-grey-900">
                      {item.brand}
                    </h3>
                    <p className="font-inter text-[12px] font-normal leading-[17px] text-grey-700">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-[5px] pt-[2px]">
                    {item.results.map((result) => (
                      <ResultPill
                        key={result.label}
                        variant={result.variant}
                        size="xs"
                      >
                        {result.label}
                      </ResultPill>
                    ))}
                  </div>
                </div>
              </>
            )

            return item.slug ? (
              <Link
                key={item.id}
                to={`/case-studies/${item.slug}`}
                aria-label={`${item.brand} case study`}
                className="flex w-[252px] shrink-0 snap-start flex-col rounded-[20px] border border-navy-800/10 bg-white p-[7.8px] transition-colors hover:border-navy-800/30"
              >
                {cardBody}
              </Link>
            ) : (
              <article
                key={item.id}
                className="flex w-[252px] shrink-0 snap-start flex-col rounded-[20px] border border-navy-800/10 bg-white p-[7.8px]"
              >
                {cardBody}
              </article>
            )
          })}
        </div>

        {/* Desktop Case Study Rows */}
        <div className="hidden w-full flex-col md:flex">
          {OUR_WORK_DATA.cases.map((item) => {
            const rowBody = (
              <>
                <CaseThumbnail
                  item={item}
                  className={`h-[163px] w-[259px] ${item.imageRadius}`}
                />

                <div className="flex min-w-0 flex-1 flex-col gap-[14px]">
                  <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[8px]">
                    <span className="font-sans text-[12px] font-normal leading-[16px] tracking-[0.72px] uppercase text-grey-700">
                      {item.index}
                    </span>
                    <span className="font-sans text-[12px] font-normal leading-[16px] tracking-[0.72px] uppercase text-grey-700">
                      {item.category}
                    </span>
                    {item.pilotTag && (
                      <ResultPill variant="pilot" size="sm">
                        {item.pilotTag}
                      </ResultPill>
                    )}
                  </div>

                  <h3 className="font-sans text-[30px] font-medium leading-[36px] tracking-[-0.9px] text-grey-900 transition-colors group-hover:text-navy-800">
                    {item.brand}
                  </h3>

                  <p className="font-inter text-[16px] font-normal leading-[26px] text-grey-700">
                    {item.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-[8px]">
                  {item.results.map((result) => (
                    <ResultPill
                      key={result.label}
                      variant={result.variant}
                      size={result.variant === 'soft' ? 'md-soft' : 'md'}
                    >
                      {result.label}
                    </ResultPill>
                  ))}
                </div>
              </>
            )

            return item.slug ? (
              <Link
                key={item.id}
                to={`/case-studies/${item.slug}`}
                aria-label={`${item.brand} case study`}
                className="group flex w-full items-center gap-[32px] border-t border-[#081a5c1f] py-[28px] transition-colors hover:bg-blue-50/35 lg:gap-[48px]"
              >
                {rowBody}
              </Link>
            ) : (
              <article
                key={item.id}
                className="flex w-full items-center gap-[32px] border-t border-[#081a5c1f] py-[28px] lg:gap-[48px]"
              >
                {rowBody}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
