import { useState } from 'react'
import arrowUpRightDark from '../../assets/icons/arrow-up-right-dark.svg'
import { THE_PROBLEM_DATA } from '../../data/homepageSections'

function SnippetOfferCard() {
  const [applied, setApplied] = useState(false)

  return (
    <div className="inline-flex min-w-[220px] flex-col gap-[8px] rounded-[16px] border border-[#081a5c0d] bg-white px-[15px] py-[13px] align-middle shadow-[0_12px_32px_-12px_rgba(8,26,92,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
      <span className="font-sans text-[11px] font-medium leading-[15px] text-grey-900">
        {THE_PROBLEM_DATA.snippets.offerTitle}
      </span>
      <div className="flex items-center justify-between gap-[18px] rounded-[8px] bg-[#E8F6EE] px-[10px] py-[6px]">
        <span className="font-sans text-[11px] font-medium leading-[15px] whitespace-nowrap text-[#15693B]">
          {THE_PROBLEM_DATA.snippets.offerText}
        </span>
        <button
          type="button"
          onClick={() => setApplied((prev) => !prev)}
          className="cursor-pointer font-sans text-[11px] font-semibold leading-[15px] text-[#15803D] transition-opacity hover:opacity-75"
        >
          {applied ? 'Applied' : THE_PROBLEM_DATA.snippets.offerAction}
        </button>
      </div>
    </div>
  )
}

function SnippetDeliveryCard() {
  const [checked, setChecked] = useState(false)

  return (
    <div className="inline-flex min-w-[212px] flex-col gap-[8px] rounded-[16px] border border-[#081a5c0d] bg-white px-[15px] py-[13px] align-middle shadow-[0_12px_32px_-12px_rgba(8,26,92,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
      <span className="font-sans text-[11px] font-medium leading-[15px] text-grey-900">
        {THE_PROBLEM_DATA.snippets.deliveryTitle}
      </span>
      <div className="flex items-center justify-between gap-[20px]">
        <span className="font-sans text-[11px] leading-[15px] whitespace-nowrap text-grey-700/70">
          {checked
            ? '400001 · Express'
            : THE_PROBLEM_DATA.snippets.deliveryPlaceholder}
        </span>
        <button
          type="button"
          onClick={() => setChecked((prev) => !prev)}
          className="cursor-pointer font-sans text-[11px] font-semibold leading-[15px] text-navy-800 transition-opacity hover:opacity-75"
        >
          {THE_PROBLEM_DATA.snippets.deliveryAction}
        </button>
      </div>
    </div>
  )
}

function SnippetShippingBarCard() {
  return (
    <div className="inline-flex min-w-[246px] flex-col gap-[8px] rounded-[16px] border border-[#081a5c0d] bg-white px-[15px] py-[13px] align-middle shadow-[0_12px_32px_-12px_rgba(8,26,92,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
      <span className="font-sans text-[10.5px] font-medium leading-[15px] whitespace-nowrap text-grey-900">
        {THE_PROBLEM_DATA.snippets.freeShippingMessage}
      </span>
      <div className="h-[5.5px] w-full overflow-hidden rounded-full bg-[#E4ECFA]">
        <div className="h-full w-[73%] rounded-full bg-navy-800 transition-all duration-500" />
      </div>
    </div>
  )
}

function SnippetLowStockCard() {
  return (
    <div className="inline-flex min-w-[212px] flex-col gap-[8px] rounded-[16px] border border-[#081a5c0d] bg-white px-[15px] py-[13px] align-middle shadow-[0_12px_32px_-12px_rgba(8,26,92,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
      <span className="font-sans text-[11px] font-medium leading-[15px] whitespace-nowrap text-[#C26A22]">
        {THE_PROBLEM_DATA.snippets.lowStockMessage}
      </span>
      <div className="h-[5.5px] w-full overflow-hidden rounded-full bg-[#FBEBD8]">
        <div className="h-full w-[23%] rounded-full bg-[#D97706] transition-all duration-500" />
      </div>
    </div>
  )
}

export function TheProblemSection() {
  return (
    <section
      id="the-problem"
      aria-label={THE_PROBLEM_DATA.sectionLabel}
      className="relative w-full overflow-hidden bg-white px-[20px] pt-[72px] pb-[70px] lg:px-[81px] lg:pt-[69px] lg:pb-[118px]"
    >
      {/* Ambient sky-blue diagonal background wash matching Figma 1:813 / 9:1675 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[175px] right-[-185px] h-[492px] w-[525px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(215,236,255,0.82)_0%,rgba(215,236,255,0.42)_48%,rgba(215,236,255,0)_74%)] lg:top-[8%] lg:right-[-14%] lg:h-[740px] lg:w-[1140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-220px] h-[393px] w-[515px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(227,241,255,0.88)_0%,rgba(227,241,255,0.45)_48%,rgba(227,241,255,0)_74%)] lg:bottom-[-18%] lg:left-[-14%] lg:h-[620px] lg:w-[1020px]"
      />
      {/* Soft top and bottom white feathering so ambient wash never clips with a hard horizontal seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[96px] bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[150px] bg-gradient-to-t from-white via-white/85 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-[26px] lg:gap-[81px]">
        {/* Mobile Layout (9:1675): Headline + Staggered 4-Card Floating Collage */}
        <div className="flex flex-col gap-[26px] lg:hidden">
          <h2 className="font-sans text-[34px] font-normal leading-[38px] tracking-[-1.36px] text-[#060F30]">
            {THE_PROBLEM_DATA.phrases.line1}{' '}
            {THE_PROBLEM_DATA.phrases.line2Middle}{' '}
            {THE_PROBLEM_DATA.phrases.line3Start}{' '}
            <span className="font-serif text-[36px] font-medium italic text-navy-800">
              {THE_PROBLEM_DATA.phrases.line3Accent}
            </span>
          </h2>

          {/* Staggered UI Snippets Collage (9:1677 — 350x223px) */}
          <div className="relative mx-auto h-[223px] w-[350px] max-w-full">
            <div className="animate-nq-fade-up absolute top-0 left-0 z-10">
              <SnippetOfferCard />
            </div>
            <div
              className="animate-nq-fade-up absolute top-[60px] right-[10px] z-20"
              style={{ animationDelay: '120ms' }}
            >
              <SnippetDeliveryCard />
            </div>
            <div
              className="animate-nq-fade-up absolute top-[116px] left-[8px] z-30"
              style={{ animationDelay: '240ms' }}
            >
              <SnippetShippingBarCard />
            </div>
            <div
              className="animate-nq-fade-up absolute top-[170px] right-[10px] z-40"
              style={{ animationDelay: '360ms' }}
            >
              <SnippetLowStockCard />
            </div>
          </div>
        </div>

        {/* Desktop Layout (1:813): Inline Statement + Embedded UI Snippets */}
        <div className="hidden flex-col gap-[14px] lg:flex">
          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[12px]">
            <span className="font-sans text-[54px] font-normal leading-[74px] tracking-[-2.16px] text-[#060F30] xl:text-[58px]">
              {THE_PROBLEM_DATA.phrases.line1}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[12px]">
            <SnippetOfferCard />
            <span className="font-sans text-[54px] font-normal leading-[74px] tracking-[-2.16px] text-[#060F30] xl:text-[58px]">
              {THE_PROBLEM_DATA.phrases.line2Middle}
            </span>
            <SnippetDeliveryCard />
          </div>

          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[12px]">
            <span className="font-sans text-[54px] font-normal leading-[74px] tracking-[-2.16px] text-[#060F30] xl:text-[58px]">
              {THE_PROBLEM_DATA.phrases.line3Start}
            </span>
            <SnippetShippingBarCard />
            <span className="font-serif text-[58px] font-medium italic leading-[74px] tracking-[-0.58px] text-navy-800 xl:text-[62px]">
              {THE_PROBLEM_DATA.phrases.line3Accent}
            </span>
            <SnippetLowStockCard />
          </div>
        </div>

        {/* Statement Footer (1:840 desktop / 9:1696-1697 mobile) */}
        <div className="flex flex-col items-start justify-between gap-[21px] pt-[26px] lg:flex-row lg:items-center lg:gap-[24px] lg:pt-0">
          <p className="max-w-[640px] font-sans text-[14px] leading-[22px] text-grey-700 lg:text-[16px] lg:leading-[27px]">
            {THE_PROBLEM_DATA.subheadingLine1}{' '}
            <br className="hidden lg:inline" />
            {THE_PROBLEM_DATA.subheadingLine2}
          </p>

          <a
            href="#final-call"
            className="group inline-flex shrink-0 items-center gap-[12px] rounded-pill border border-[#081a5c59] bg-white/75 px-[24px] py-[14px] font-sans text-[14px] font-medium text-[#060F30] backdrop-blur-xs transition-colors duration-200 hover:bg-white lg:px-[28px] lg:py-[16px] lg:text-[16px]"
          >
            <span>{THE_PROBLEM_DATA.ctaLabel}</span>
            <img
              src={arrowUpRightDark}
              alt=""
              width={14}
              height={14}
              className="size-[13px] shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
