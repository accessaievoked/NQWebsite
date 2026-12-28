import { useState } from 'react'
import heroGlowDesktop from '../assets/illustrations/hero-glow-desktop.svg'
import { SiteLayout } from '../components/layout/SiteLayout'
import {
  PulseDashboardMock,
  PulseDot,
  PulseInsightsTable,
} from '../components/nq-pulse/PulseDashboardMock'
import { PrimaryPillButton } from '../components/ui/ActionButtons'
import { NQ_PULSE_HERO, PULSE_TRACKS_SECTION } from '../data/nqPulse'

export function NQPulsePage() {
  const [insightsFilter, setInsightsFilter] = useState('All')

  return (
    <SiteLayout>
      {/* 1. Section / Hero (206:11067 Desktop 868px) */}
      <section className="relative w-full overflow-hidden bg-white">
        <img
          src={heroGlowDesktop}
          alt=""
          aria-hidden="true"
          width={1440}
          height={980}
          className="pointer-events-none absolute top-0 left-1/2 h-[660px] w-[1440px] max-w-none -translate-x-1/2 object-cover lg:h-[868px] lg:w-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px] bg-gradient-to-b from-transparent to-white"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-[36px] px-[20px] pt-[124px] pb-[48px] lg:min-h-[868px] lg:flex-row lg:items-center lg:justify-between lg:gap-[64px] lg:pl-[80px] lg:pr-0 lg:pt-[205px] lg:pb-[158px]">
          {/* Hero Text (206:11088) */}
          <div className="flex w-full max-w-[560px] shrink-0 flex-col items-start gap-[18px] lg:gap-[28px]">
            <span className="font-sans text-[12px] font-medium leading-[18px] tracking-[0.24px] text-[#2F6BFF]">
              {NQ_PULSE_HERO.eyebrow}
            </span>

            <h1 className="font-sans text-[38px] font-medium leading-[42px] tracking-[-1.52px] text-[#0B1226] lg:text-[62px] lg:leading-[68px] lg:tracking-[-2.48px]">
              <span>{NQ_PULSE_HERO.headingPrimary} </span>
              <span className="block font-serif text-[40px] font-medium italic leading-[44px] tracking-[-0.4px] text-navy-800 lg:text-[66px] lg:leading-[70px] lg:tracking-[-0.66px]">
                {NQ_PULSE_HERO.headingAccent}
              </span>
            </h1>

            <p className="max-w-[440px] font-sans text-[14px] leading-[22px] text-grey-700 lg:text-[16px] lg:leading-[26px]">
              {NQ_PULSE_HERO.subheading}
            </p>

            <div className="flex flex-wrap items-center gap-[20px] pt-[4px] lg:pt-0">
              <PrimaryPillButton size="heroDesktop" href="#final-call">
                {NQ_PULSE_HERO.primaryCta}
              </PrimaryPillButton>
              <a
                href="#what-pulse-tracks"
                className="font-sans text-[14px] font-medium text-navy-800 underline underline-offset-4 hover:text-[#2F6BFF]"
              >
                {NQ_PULSE_HERO.secondaryCta}
              </a>
            </div>
          </div>

          {/* Hero Visual: Dashboard mock + Leak Found Toast (206:11099) */}
          <div className="relative w-full min-w-0 lg:flex-1 lg:pr-[24px]">
            <div className="lg:w-[780px]">
              <PulseDashboardMock />
            </div>

            {/* Toast / Leak found (206:11167) */}
            <div className="mt-[14px] inline-flex h-[34px] items-center gap-[10px] rounded-pill bg-[#071A5E] px-[14px] shadow-[0_12px_28px_-10px_rgba(7,26,94,0.45)] lg:mt-0 lg:-ml-[34px] lg:translate-y-[12px]">
              <PulseDot size="sm" variant="light" />
              <span className="font-sans text-[12px] font-medium leading-[18px] text-white">
                {NQ_PULSE_HERO.toast.label}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section / One place for everything (206:11171 Desktop) */}
      <section
        id="what-pulse-tracks"
        className="w-full scroll-mt-[96px] bg-white px-[20px] py-[48px] lg:px-[80px] lg:pt-[120px] lg:pb-[140px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[24px]">
          {/* Section Header (206:11172) */}
          <div className="flex flex-col justify-between gap-[14px] lg:flex-row lg:items-end">
            <h2 className="max-w-[640px] font-sans text-[36px] font-medium leading-[42px] tracking-[-1.44px] text-[#0B1226] lg:text-[58px] lg:leading-[64px] lg:tracking-[-2.32px]">
              <span>{PULSE_TRACKS_SECTION.headingPrimary} </span>
              <span className="font-serif text-[38px] font-medium italic leading-[42px] tracking-[-0.38px] text-navy-800 lg:text-[62px] lg:leading-[64px] lg:tracking-[-0.62px]">
                {PULSE_TRACKS_SECTION.headingAccent}
              </span>
            </h2>
            <p className="max-w-[360px] font-sans text-[14px] leading-[22px] text-grey-700 lg:text-[15px] lg:leading-[24px]">
              {PULSE_TRACKS_SECTION.intro}
            </p>
          </div>

          {/* Row 1: Funnel leaks (1.47fr) + Page speed (1fr) */}
          <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[1.47fr_1fr]">
            {/* Funnel Leaks Card (206:11176) */}
            <article className="flex flex-col justify-between gap-[20px] rounded-[24px] border border-[#EDF0F6] bg-white p-[24px] lg:gap-[24px] lg:p-[33px]">
              <div className="flex flex-col gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[28px] lg:leading-[34px]">
                  {PULSE_TRACKS_SECTION.funnelLeaks.title}
                </h3>
                <p className="font-sans text-[13px] leading-[20px] text-grey-700 lg:text-[14px] lg:leading-[22px]">
                  {PULSE_TRACKS_SECTION.funnelLeaks.subtitle}
                </p>
              </div>

              <div className="flex min-h-[260px] flex-col rounded-[16px] bg-[#E3F1FD] p-[16px] lg:min-h-[330px] lg:p-[20px]">
                <PulseInsightsTable
                  showFilter
                  activeFilter={insightsFilter}
                  onFilterChange={setInsightsFilter}
                />
              </div>
            </article>

            {/* Page Speed Card (206:11206) */}
            <article className="flex flex-col justify-between gap-[20px] rounded-[24px] border border-[#EDF0F6] bg-white p-[24px] lg:gap-[24px] lg:p-[33px]">
              <div className="flex flex-col gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[28px] lg:leading-[34px]">
                  {PULSE_TRACKS_SECTION.pageSpeed.title}
                </h3>
                <p className="font-sans text-[13px] leading-[20px] text-grey-700 lg:text-[14px] lg:leading-[22px]">
                  {PULSE_TRACKS_SECTION.pageSpeed.subtitle}
                </p>
              </div>

              <div className="flex min-h-[260px] flex-col rounded-[16px] bg-[#E3F1FD] p-[16px] lg:min-h-[330px] lg:p-[20px]">
                <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#081a5c0f] bg-white p-[19px]">
                  <span className="font-sans text-[11px] font-medium leading-[15px] text-[#6A7690]">
                    {PULSE_TRACKS_SECTION.pageSpeed.cardLabel}
                  </span>

                  <div className="flex flex-wrap items-baseline gap-[10px]">
                    <span className="font-sans text-[34px] font-semibold leading-[40px] tracking-[-1.02px] text-[#0B1226]">
                      {PULSE_TRACKS_SECTION.pageSpeed.value}
                    </span>
                    <span className="font-sans text-[11px] text-[#6A7690]">
                      {PULSE_TRACKS_SECTION.pageSpeed.change}
                    </span>
                  </div>

                  <div className="flex flex-col gap-[10px] pt-[4px]">
                    {PULSE_TRACKS_SECTION.pageSpeed.bars.map((bar) => (
                      <div
                        key={bar.id}
                        className="flex items-center gap-[10px]"
                      >
                        <span className="w-[46px] shrink-0 font-sans text-[11px] leading-[15px] text-[#6A7690]">
                          {bar.label}
                        </span>
                        <div className="h-[7px] flex-1 overflow-hidden rounded-full bg-[#EDF2FA]">
                          <div
                            style={{ width: `${bar.widthPercent}%` }}
                            className="h-full rounded-full bg-[#1D4ED8]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Row 2: Tests running (508w — right side intentionally open per Figma 206:11228) */}
          <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[1fr_1.47fr]">
            <article className="flex flex-col justify-between gap-[20px] rounded-[24px] border border-[#EDF0F6] bg-white p-[24px] lg:gap-[24px] lg:p-[33px]">
              <div className="flex flex-col gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[28px] lg:leading-[34px]">
                  {PULSE_TRACKS_SECTION.testsRunning.title}
                </h3>
                <p className="font-sans text-[13px] leading-[20px] text-grey-700 lg:text-[14px] lg:leading-[22px]">
                  {PULSE_TRACKS_SECTION.testsRunning.subtitle}
                </p>
              </div>

              <div className="flex min-h-[260px] flex-col rounded-[16px] bg-[#E3F1FD] p-[16px] lg:min-h-[330px] lg:p-[20px]">
                <div className="min-h-[154px] rounded-[16px] border border-[#081a5c0f] bg-white p-[17px]">
                  <p className="font-sans text-[12px] font-semibold leading-[18px] text-[#0B1226]">
                    {PULSE_TRACKS_SECTION.testsRunning.cardTitle}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
