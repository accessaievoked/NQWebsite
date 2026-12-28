import { useState } from 'react'
import { SERVICES_SHOWCASE_DATA } from '../../data/homepageSections'
import arrowUpRightDark from '../../assets/icons/arrow-up-right-dark.svg'
import arrowUpRightNavy from '../../assets/icons/arrow-up-right-navy.svg'

export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES_SHOWCASE_DATA.items[0].id)
  const activeService =
    SERVICES_SHOWCASE_DATA.items.find((item) => item.id === activeId) ||
    SERVICES_SHOWCASE_DATA.items[0]

  return (
    <section
      id="services"
      className="w-full scroll-mt-[84px] bg-white px-[20px] pt-[72px] pb-[64px] lg:scroll-mt-[100px] lg:px-[40px] lg:pt-[63px] lg:pb-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-[40px] lg:gap-[71px]">
        {/* Section Header (1:871 Desktop / 9:1741 Mobile) */}
        <div className="mx-auto flex max-w-[540px] flex-col items-center gap-[12px] text-center lg:gap-[18px]">
          <h2 className="font-sans text-[40px] font-medium leading-[42px] tracking-[-1.6px] text-[#060F30] lg:text-[76px] lg:leading-[80px] lg:tracking-[-3.04px]">
            <span>{SERVICES_SHOWCASE_DATA.headingPrimary} </span>
            <span className="font-serif text-[42px] font-medium italic leading-[42px] tracking-[-0.42px] text-navy-800 lg:text-[80px] lg:leading-[80px] lg:tracking-[-0.8px]">
              {SERVICES_SHOWCASE_DATA.headingAccent}
            </span>
          </h2>
          <p className="max-w-[280px] font-sans text-[13px] leading-[18px] text-grey-700 lg:max-w-[540px] lg:text-[16px] lg:leading-[26px]">
            {SERVICES_SHOWCASE_DATA.intro}
          </p>
        </div>

        {/* Mobile Service Accordion List (9:1538 — 350x394, 6 services) */}
        <div className="mx-auto flex w-full max-w-[350px] flex-col overflow-hidden rounded-[20px] bg-[#E8F5FE] p-[6px] md:hidden">
          {SERVICES_SHOWCASE_DATA.items.map((item) => {
            const isActive = item.id === activeId
            return (
              <div
                key={item.id}
                className={`transition-colors duration-300 ${
                  isActive
                    ? 'rounded-[16px] bg-[#071A5E] text-white shadow-[0_12px_26px_-12px_rgba(7,26,94,0.45)]'
                    : 'border-b border-[#D5E8FA] last:border-b-0'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-expanded={isActive}
                  className="flex w-full cursor-pointer items-center justify-between gap-[12px] px-[16px] py-[14px] text-left"
                >
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={`font-sans text-[16.5px] leading-[22px] tracking-[-0.33px] ${
                        isActive ? 'font-medium text-white' : 'font-normal text-[#0B1226]'
                      }`}
                    >
                      {item.mobileTitle}
                    </span>
                    <div
                      className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                        isActive
                          ? 'mt-[6px] grid-rows-[1fr] opacity-100'
                          : 'mt-0 grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <span className="overflow-hidden font-sans text-[13px] leading-[19px] text-white/75">
                        {item.description}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isActive
                        ? 'scale-100 bg-white'
                        : 'border border-[#C9DAEC] bg-white/45'
                    }`}
                    aria-hidden="true"
                  >
                    <img
                      src={isActive ? arrowUpRightNavy : arrowUpRightDark}
                      alt=""
                      className="h-[11px] w-[11px]"
                    />
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        {/* Desktop Showcase (NQ services v2 / Showcase — 206:11015 / 9:780, 1360x590) */}
        <div className="hidden overflow-hidden rounded-[24px] bg-[#E8F5FE] md:grid md:grid-cols-[minmax(360px,0.74fr)_1fr] md:items-stretch lg:h-[clamp(400px,41vw,590px)]">
          <div
            role="tablist"
            aria-label="Services showcase"
            className="flex flex-col justify-between"
          >
            {SERVICES_SHOWCASE_DATA.items.map((item) => {
              const isActive = item.id === activeId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-[16px] text-left transition-all duration-200 ${
                    isActive
                      ? 'z-10 flex-[1.55] rounded-[20px] bg-[#071A5E] px-[26px] py-[24px] text-white shadow-[0_18px_36px_-18px_rgba(7,26,94,0.5)] lg:px-[32px]'
                      : 'flex-1 border-b border-[#D5E8FA] px-[26px] py-[18px] text-[#0B1226] last:border-b-0 hover:bg-[#DEF0FE] lg:px-[32px]'
                  }`}
                >
                  <div className="flex items-baseline gap-[20px] lg:gap-[26px]">
                    <span
                      className={`font-inter text-[11px] font-medium tabular-nums transition-colors ${
                        isActive ? 'text-white/60' : 'text-[#6A7690]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div className="flex flex-col gap-[8px]">
                      <span
                        className={`font-sans tracking-[-0.02em] transition-colors ${
                          isActive
                            ? 'text-[23px] font-medium leading-[28px] text-white lg:text-[26px] lg:leading-[32px]'
                            : 'text-[19px] font-normal leading-[26px] text-[#0B1226] lg:text-[22px] lg:leading-[28px]'
                        }`}
                      >
                        {item.mobileTitle}
                      </span>
                      {isActive && (
                        <span className="max-w-[360px] font-sans text-[14px] leading-[20px] text-white/75 lg:text-[15px] lg:leading-[22px]">
                          {item.description}
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${
                      isActive
                        ? 'bg-white'
                        : 'border border-[#C8D9EB] bg-white/40 group-hover:bg-white/80'
                    }`}
                    aria-hidden="true"
                  >
                    <img
                      src={isActive ? arrowUpRightNavy : arrowUpRightDark}
                      alt=""
                      className="h-[11px] w-[11px]"
                    />
                  </span>
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeService.mobileTitle}
            className="flex items-stretch p-[0px] pl-[18px] lg:h-full lg:pl-[26px]"
          >
            <div
              key={activeService.id}
              className="animate-nq-fade-up relative flex h-full w-full items-stretch justify-center overflow-hidden rounded-[22px] bg-[#D6EFFF] p-[24px]"
            >
              <div className="relative w-full lg:h-full">
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className={`block h-auto w-full rounded-[14px] border border-[#081a5c0d] bg-white shadow-[0_12px_32px_-16px_rgba(7,26,94,0.18)] lg:size-full ${
                    activeService.id === 'test' ||
                    activeService.id === 'get-found'
                      ? 'object-contain p-[16px]'
                      : 'object-cover object-left-top'
                  }`}
                />
                <span className="absolute top-[20px] left-[20px] z-10 inline-flex h-[36px] items-center rounded-pill bg-[#AEDAF9] px-[17px] font-sans text-[11px] font-semibold tracking-[0.6px] uppercase text-[#081A5C] shadow-[0_4px_12px_rgba(8,26,92,0.08)]">
                  {activeService.badge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
