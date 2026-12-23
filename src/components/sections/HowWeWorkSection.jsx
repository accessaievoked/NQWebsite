import { HOW_WE_WORK_DATA } from '../../data/homepageSections'
import { ToolLogosStrip } from '../ui/ToolLogos'

export function HowWeWorkSection() {
  return (
    <section
      id="how-we-work"
      className="w-full scroll-mt-[84px] bg-white px-[20px] py-[32px] lg:scroll-mt-[100px] lg:px-[40px] lg:py-[32px]"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-[32px] lg:gap-[56px]">
        {/* Section Header (1:879 Desktop / 9:1805 Mobile) */}
        <div className="flex items-end justify-between gap-[20px]">
          <h2 className="max-w-[190px] font-sans text-[38px] font-medium leading-[41px] tracking-[-1.52px] text-grey-900 lg:max-w-[820px] lg:text-[78px] lg:leading-[88px] lg:tracking-[-3.12px]">
            <span>{HOW_WE_WORK_DATA.headingPrimary} </span>
            <span className="font-serif text-[40px] font-medium italic leading-[41px] tracking-[-0.4px] text-navy-800 lg:text-[82px] lg:leading-[88px] lg:tracking-[-0.82px]">
              {HOW_WE_WORK_DATA.headingAccent}
            </span>
          </h2>

          {/* Mobile Pilot Length Badge (9:1807) */}
          <div className="flex shrink-0 flex-col items-end text-right lg:hidden">
            <span className="font-serif text-[26px] font-medium italic leading-[34px] text-navy-800">
              {HOW_WE_WORK_DATA.mobilePilotValue}
            </span>
            <span className="font-sans text-[11px] font-medium leading-[16px] text-grey-700">
              {HOW_WE_WORK_DATA.mobilePilotLabel}
            </span>
          </div>

          {/* Desktop Intro (1:883) */}
          <p className="hidden max-w-[380px] font-sans text-[16px] leading-[26px] text-grey-700 lg:block">
            {HOW_WE_WORK_DATA.intro}
          </p>
        </div>

        {/* Mobile Pilot Path Vertical Rail Timeline (9:1810) */}
        <div className="flex flex-col lg:hidden">
          {HOW_WE_WORK_DATA.steps.map((step, idx) => {
            const isLast = idx === HOW_WE_WORK_DATA.steps.length - 1
            return (
              <div
                key={step.number}
                className={
                  step.isHighlighted
                    ? 'flex items-start gap-[14px] px-[14px] py-[16px]'
                    : 'flex items-stretch gap-[14px]'
                }
              >
                <div className="flex w-[44px] shrink-0 flex-col items-center">
                  <div
                    className={`flex size-[44px] shrink-0 items-center justify-center rounded-full border font-serif text-[17px] font-medium italic ${
                      step.isHighlighted
                        ? 'border-navy-800 bg-navy-800 text-white'
                        : 'border-[#081a5c1f] bg-white text-navy-800'
                    }`}
                  >
                    {step.number}
                  </div>
                  {!isLast && (
                    <div className="min-h-[52px] w-[1px] flex-1 bg-[#081a5c26]" />
                  )}
                </div>

                <div
                  className={
                    step.isHighlighted
                      ? 'flex flex-1 flex-col gap-[4px]'
                      : 'flex flex-1 flex-col gap-[4px] pt-[6px] pb-[22px]'
                  }
                >
                  <h3 className="font-sans text-[20px] font-semibold leading-[24px] tracking-[-0.4px] text-grey-900">
                    {step.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[22px] text-grey-700">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Desktop 4-Column Step Cards (1:884 — 1278x469) */}
        <div className="hidden grid-cols-4 gap-[16px] lg:grid lg:min-h-[469px] lg:items-start">
          {HOW_WE_WORK_DATA.steps.map((step) => (
            <article
              key={step.number}
              className={`flex flex-col px-[24px] pt-[12px] pb-[40px] ${
                step.isHighlighted
                  ? 'min-h-[469px] rounded-[24px] bg-[#D9EFFF]'
                  : 'min-h-[457px] bg-transparent'
              }`}
            >
              <div className="flex flex-col gap-[12px]">
                <span className="font-serif text-[42px] font-medium italic leading-[52px] tracking-[-0.84px] text-navy-800">
                  {step.number}
                </span>
                {/* Intentionally blank Figma container (1:888, 1:895, 1:903, 1:911) */}
                <div
                  className="h-[190px] w-full rounded-[14px] bg-[#DCE4F5]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-[24px] flex flex-col gap-[12px]">
                <h3 className="font-sans text-[32px] font-medium leading-[40px] tracking-[-0.96px] text-grey-900">
                  {step.title}
                </h3>
                <p className="font-sans text-[14px] leading-[22px] text-grey-700">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Desktop Tools Strip (1:915 — 1283x52) */}
        <div className="hidden min-h-[52px] items-center gap-[74px] lg:flex">
          <span className="w-[100px] shrink-0 font-sans text-[11px] font-medium tracking-[0.72px] uppercase text-grey-700">
            {HOW_WE_WORK_DATA.toolsLabel}
          </span>
          <ToolLogosStrip />
        </div>
      </div>
    </section>
  )
}
