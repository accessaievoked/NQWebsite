import { useState } from 'react'
import arrowUpRightDark from '../assets/icons/arrow-up-right-dark.svg'
import arrowUpRightWhite from '../assets/icons/arrow-up-right-white.svg'
import heroGlowDesktop from '../assets/illustrations/hero-glow-desktop.svg'
import { SiteLayout } from '../components/layout/SiteLayout'
import { SecondaryOutlineButton } from '../components/ui/ActionButtons'
import {
  SERVICES_PAGE_HERO,
  SERVICES_PAGE_SHOWCASE,
  SERVICES_WHERE_TO_START,
} from '../data/servicesPage'

export function ServicesPage() {
  const [activeServiceId, setActiveServiceId] = useState(
    SERVICES_PAGE_SHOWCASE[0].id
  )

  const activeService =
    SERVICES_PAGE_SHOWCASE.find((s) => s.id === activeServiceId) ||
    SERVICES_PAGE_SHOWCASE[0]

  const jumpToService = (serviceId) => {
    setActiveServiceId(serviceId)
    document
      .getElementById('services-showcase')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <SiteLayout>
      {/* 1. Section / Hero (12:1928 Desktop / 26:3130 Mobile) */}
      <section className="relative w-full overflow-hidden bg-white">
        {/* Mobile Ambient Glows matching Figma 26:3131 & 99:7230 */}
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute -top-[45px] -right-[185px] h-[430px] w-[470px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(181,220,255,0.78)_0%,rgba(181,220,255,0.4)_48%,rgba(181,220,255,0)_74%)] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute top-[456px] -left-[215px] h-[278px] w-[450px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(220,238,255,0.88)_0%,rgba(220,238,255,0.44)_48%,rgba(220,238,255,0)_74%)] lg:hidden"
        />

        <img
          src={heroGlowDesktop}
          alt=""
          aria-hidden="true"
          width={1440}
          height={980}
          className="pointer-events-none absolute top-0 left-1/2 hidden h-[669px] w-[1440px] max-w-none -translate-x-1/2 object-cover lg:block lg:h-[780px] lg:w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-b from-transparent to-white"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-[50px] px-[20px] pt-[142px] pb-[52px] lg:min-h-[703px] lg:flex-row lg:items-center lg:justify-between lg:gap-[48px] lg:px-[80px] lg:pt-[197px] lg:pb-[104px]">
          {/* Hero Text (12:1947 Desktop / 99:7233 Mobile) */}
          <div className="flex w-full max-w-[660px] flex-col items-center gap-[14px] text-center lg:items-start lg:gap-[28px] lg:text-left">
            <span className="hidden font-sans text-[11px] font-medium leading-[16px] tracking-[0.72px] uppercase text-[#68738D] lg:inline-block">
              {SERVICES_PAGE_HERO.eyebrow}
            </span>

            <h1 className="font-sans text-[38px] font-medium leading-[42px] tracking-[-1.52px] text-[#0B1226] lg:text-[72px] lg:leading-[78px] lg:tracking-[-2.88px]">
              <span className="block">{SERVICES_PAGE_HERO.headingPrimary}</span>
              <span className="font-serif text-[40px] font-medium italic leading-[44px] tracking-[-0.4px] text-navy-800 lg:text-[76px] lg:leading-[82px] lg:tracking-[-0.76px]">
                {SERVICES_PAGE_HERO.headingAccent}
              </span>
            </h1>

            <p className="max-w-[330px] font-sans text-[13.5px] leading-[20px] text-grey-700 lg:hidden">
              {SERVICES_PAGE_HERO.mobileSubheading}
            </p>
            <p className="hidden max-w-[460px] font-sans text-[16px] leading-[26px] text-grey-700 lg:block">
              {SERVICES_PAGE_HERO.desktopSubheading}
            </p>

            <div className="pt-[12px] lg:pt-0">
              <SecondaryOutlineButton
                size="desktop"
                href="/#our-work"
                className="px-[22px]! py-[12px]! text-[14px]! lg:px-[28px]! lg:py-[16px]! lg:text-[16px]!"
              >
                {SERVICES_PAGE_HERO.ctaLabel}
              </SecondaryOutlineButton>
            </div>
          </div>

          {/* Results Card (12:1955 Desktop 440w / 26:3141 Mobile 362x204) */}
          <div className="min-h-[204px] w-full rounded-[20px] bg-[#AEDAF9] px-[19px] py-[21px] lg:min-h-0 lg:w-[440px] lg:shrink-0 lg:rounded-[24px] lg:p-[29px]">
            <p className="border-b border-[#081a5c14] pb-[14px] font-sans text-[10px] font-semibold leading-[14px] tracking-[0.72px] uppercase text-[#14306B] lg:text-[11px]">
              {SERVICES_PAGE_HERO.resultsEyebrow}
            </p>

            {/* Mobile 2x2 Results */}
            <div className="mt-[16px] grid grid-cols-2 gap-x-[16px] gap-y-[18px] lg:hidden">
              {SERVICES_PAGE_HERO.mobileResults.map((item) => (
                <div key={item.id} className="flex flex-col gap-[3px]">
                  <span className="font-sans text-[28px] font-semibold leading-[34px] tracking-[-0.84px] text-[#081A5C]">
                    {item.value}
                  </span>
                  <span className="font-sans text-[11px] leading-[16px] text-[#14306B]/85">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Desktop 2x2 Results */}
            <div className="mt-[18px] hidden grid-cols-2 gap-x-[20px] gap-y-[20px] lg:grid">
              {SERVICES_PAGE_HERO.desktopResults.map((item) => (
                <div key={item.id} className="flex flex-col gap-[4px]">
                  <span className="font-sans text-[38px] font-semibold leading-[44px] tracking-[-1.14px] text-[#081A5C]">
                    {item.value}
                  </span>
                  <span className="font-sans text-[12px] leading-[18px] text-[#14306B]/85">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section / Services Showcase (12:1971 Desktop / 26:3158 Mobile) */}
      <section
        id="services-showcase"
        className="w-full scroll-mt-[84px] bg-white px-[20px] py-[64px] lg:scroll-mt-[100px] lg:px-[80px] lg:py-[104px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[28px] lg:gap-[48px]">
          {/* Section Header (12:1972 / 26:3159) */}
          <div className="mx-auto flex max-w-[715px] flex-col items-center gap-[12px] text-center lg:gap-[16px]">
            <h2 className="max-w-[320px] font-sans text-[38px] font-medium leading-[42px] tracking-[-1.52px] text-[#0B1226] lg:max-w-none lg:text-[64px] lg:leading-[72px] lg:tracking-[-2.56px]">
              <span>Five services. </span>
              <span className="font-serif text-[40px] font-medium italic leading-[42px] tracking-[-0.4px] text-navy-800 lg:text-[68px] lg:leading-[72px] lg:tracking-[-0.68px]">
                One team.
              </span>
            </h2>
            <p className="max-w-[340px] font-sans text-[13px] leading-[20px] text-grey-700 lg:max-w-[380px] lg:text-[15px] lg:leading-[24px]">
              Click a service to see what is included. Start with one, or let us handle all five.
            </p>
          </div>

          {/* Mobile Service Detail Accordion List (26:3162 — 350px, 5 services) */}
          <div className="mx-auto flex w-full max-w-[350px] flex-col gap-[10px] lg:hidden">
            {SERVICES_PAGE_SHOWCASE.map((service) => {
              const isOpen = service.id === activeServiceId
              const displayTitle = service.mobileTitle || service.title
              const displayDesc = service.mobileDescription || service.description
              const displayPills = service.mobileIncluded || service.included
              return (
                <div
                  key={service.id}
                  className={`overflow-hidden transition-[background-color,box-shadow,border-radius] duration-300 ease-out ${
                    isOpen
                      ? 'rounded-[20px] text-white shadow-[0_18px_36px_-18px_rgba(7,26,94,0.45)]'
                      : 'rounded-[16px] border border-[#E6EDF8] bg-white'
                  }`}
                  style={
                    isOpen
                      ? {
                          backgroundColor: '#06144E',
                          backgroundImage:
                            'radial-gradient(85% 65% at 85% 95%, rgba(28, 86, 208, 0.72) 0%, rgba(11, 41, 128, 0.35) 55%, rgba(6, 20, 78, 0) 85%), linear-gradient(165deg, #06144E 0%, #0A257B 100%)',
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveServiceId((prev) =>
                        prev === service.id ? null : service.id
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-[12px] px-[18px] py-[16px] text-left"
                  >
                    <span
                      className={`font-sans text-[17px] leading-[22px] tracking-[-0.34px] ${
                        isOpen ? 'font-medium text-white' : 'font-normal text-[#0B1226]'
                      }`}
                    >
                      {displayTitle}
                    </span>
                    <span
                      className={`flex size-[28px] shrink-0 items-center justify-center rounded-full text-[16px] font-medium leading-none transition-colors duration-200 ${
                        isOpen
                          ? 'bg-white text-[#071A5E]'
                          : 'border border-[#CBD7E6] bg-white text-[#0B1226]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-[14px] px-[18px] pb-[20px]">
                        <p className="font-sans text-[13px] leading-[20px] text-white/80">
                          {displayDesc}
                        </p>
                        <div className="w-full overflow-hidden rounded-[12px] border border-white/15 bg-white">
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="block h-auto w-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col gap-[10px] pt-[2px]">
                          <span className="font-sans text-[10px] font-medium tracking-[0.72px] uppercase text-white/60">
                            What is included
                          </span>
                          <div className="flex flex-wrap gap-[8px]">
                            {displayPills.map((pill) => (
                              <span
                                key={pill}
                                className="rounded-pill border border-white/15 bg-white/10 px-[12px] py-[6px] font-sans text-[12px] leading-[16px] text-white"
                              >
                                {pill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Desktop 5-Service Showcase (12:1976 / 142:9250 — 1280x600) */}
          <div className="hidden lg:grid lg:min-h-[600px] lg:grid-cols-[440px_1fr] lg:items-start lg:gap-[32px]">
            <div
              role="tablist"
              aria-label="Services page showcase"
              className="flex flex-col rounded-[20px] bg-[#F5F8FF]"
            >
              {SERVICES_PAGE_SHOWCASE.map((service) => {
                const isSelected = service.id === activeService.id
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveServiceId(service.id)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-[16px] text-left transition-all duration-200 ${
                      isSelected
                        ? 'rounded-[18px] bg-[#071A5E] px-[24px] py-[24px] text-white shadow-[0_18px_36px_-18px_rgba(7,26,94,0.45)]'
                        : 'border-b border-[#E3EAF8] px-[24px] py-[22px] text-[#0B1226] last:border-b-0 hover:bg-[#ECF2FF]'
                    }`}
                  >
                    <div className="flex items-baseline gap-[18px]">
                      <span
                        className={`font-inter text-[11px] font-medium tabular-nums ${
                          isSelected ? 'text-white/60' : 'text-[#6A7690]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div className="flex flex-col gap-[8px]">
                        <span
                          className={`font-sans tracking-[-0.02em] ${
                            isSelected
                              ? 'text-[22px] font-medium leading-[28px] text-white'
                              : 'text-[18px] font-normal leading-[24px] text-[#0B1226]'
                          }`}
                        >
                          {service.title}
                        </span>
                        {isSelected && (
                          <span className="max-w-[310px] font-sans text-[13px] leading-[20px] text-white/75">
                            {service.description}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`flex size-[32px] shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${
                        isSelected
                          ? 'bg-[#1D5EFF]'
                          : 'border border-[#D5E0EE] bg-white'
                      }`}
                      aria-hidden="true"
                    >
                      <img
                        src={isSelected ? arrowUpRightWhite : arrowUpRightDark}
                        alt=""
                        className="size-[11px]"
                      />
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              key={activeService.id}
              role="tabpanel"
              aria-label={activeService.title}
              className="animate-nq-fade-up flex min-h-[600px] flex-col justify-between gap-[20px] rounded-[22px] bg-[#EBF1FF] p-[24px]"
            >
              <div className="w-full overflow-hidden rounded-[14px] border border-[#081a5c0d] bg-white shadow-[0_8px_24px_-14px_rgba(8,26,92,0.14)]">
                <img
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-[12px]">
                <span className="font-sans text-[10px] font-semibold tracking-[0.72px] uppercase text-[#2F6BFF]">
                  What is included
                </span>
                <div className="flex flex-wrap gap-[10px]">
                  {activeService.included.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-[8px] rounded-pill bg-white px-[14px] py-[8px] font-sans text-[12px] font-medium leading-[16px] text-[#0B1226] shadow-[0_2px_8px_rgba(8,26,92,0.04)]"
                    >
                      <span
                        className="size-[5px] rounded-full bg-[#2F6BFF]"
                        aria-hidden="true"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section / Where to start (12:2001 Desktop / 26:3207 Mobile — Soft Sky Blue Band) */}
      <section className="w-full overflow-x-hidden bg-[#D6EEFF] py-[60px] lg:px-[80px] lg:py-[96px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[24px] lg:flex-row lg:items-center lg:justify-between lg:gap-[48px]">
          <div className="flex max-w-[360px] flex-col gap-[12px] px-[20px] lg:gap-[16px] lg:px-0">
            <span className="hidden font-sans text-[11px] font-medium tracking-[0.72px] uppercase text-[#2F6BFF] lg:inline-block">
              {SERVICES_WHERE_TO_START.eyebrow}
            </span>
            <h2 className="font-sans text-[34px] font-medium leading-[38px] tracking-[-1.36px] text-[#0B1226] lg:text-[42px] lg:leading-[46px] lg:tracking-[-1.68px]">
              <span>{SERVICES_WHERE_TO_START.headingPrimary} </span>
              <span className="font-serif text-[36px] font-medium italic leading-[38px] tracking-[-0.36px] text-navy-800 lg:text-[44px] lg:leading-[46px] lg:tracking-[-0.44px]">
                {SERVICES_WHERE_TO_START.headingAccent}
              </span>
            </h2>
            <p className="font-sans text-[13px] leading-[20px] text-[#283856] lg:hidden">
              {SERVICES_WHERE_TO_START.mobileIntro}
            </p>
            <p className="hidden font-sans text-[14px] leading-[22px] text-[#283856] lg:block">
              {SERVICES_WHERE_TO_START.desktopIntro}
            </p>
          </div>

          {/* Mobile Horizontal Scroll Path Cards (26:3211) / Desktop 3-Column Grid */}
          <div className="no-scrollbar flex w-full min-w-0 max-w-full snap-x snap-mandatory gap-[12px] overflow-x-auto px-[20px] pb-[6px] lg:grid lg:w-[872px] lg:shrink-0 lg:grid-cols-3 lg:gap-[16px] lg:overflow-visible lg:px-0 lg:pb-0">
            {SERVICES_WHERE_TO_START.cards.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => jumpToService(card.targetServiceId)}
                className="group flex h-[207px] w-[262px] shrink-0 cursor-pointer snap-start flex-col justify-between rounded-[20px] bg-white p-[22px] text-left transition-shadow duration-200 hover:shadow-[0_14px_30px_-14px_rgba(8,26,92,0.18)] lg:h-[260px] lg:w-auto lg:p-[29px]"
              >
                <div className="flex flex-col gap-[8px]">
                  <span className="font-sans text-[10px] font-medium tracking-[0.72px] uppercase text-[#6A7690]">
                    {card.eyebrow}
                  </span>
                  <h3 className="font-sans text-[18px] font-medium leading-[24px] tracking-[-0.36px] text-[#0B1226]">
                    {card.problem}
                  </h3>
                </div>

                <div className="flex items-end justify-between gap-[12px] border-t border-[#EDF2F8] pt-[14px] lg:pt-[16px]">
                  <div className="flex flex-col gap-[2px]">
                    <span className="font-sans text-[10px] font-medium tracking-[0.6px] uppercase text-[#6A7690]">
                      {card.answerLabel}
                    </span>
                    <span className="font-serif text-[19px] font-medium italic leading-[23px] text-navy-800">
                      {card.recommendation}
                    </span>
                  </div>
                  <span
                    className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#071A5E] transition-transform duration-200 group-hover:scale-105 lg:size-[36px]"
                    aria-hidden="true"
                  >
                    <img
                      src={arrowUpRightWhite}
                      alt=""
                      width={12}
                      height={12}
                      className="size-[12px]"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
