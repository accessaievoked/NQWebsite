import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import arrowUpRightNavy from '../assets/icons/arrow-up-right-navy.svg'
import { SiteLayout } from '../components/layout/SiteLayout'
import { CASE_STUDIES } from '../data/caseStudies'

const TWO_CHIP_POSITIONS = [
  'left-[12px] top-[14px] lg:-left-[42px] lg:top-[20px]',
  'right-[12px] top-[52%] -translate-y-1/2 lg:translate-y-0 lg:-right-[70px] lg:top-[245px]',
]

const THREE_CHIP_POSITIONS = [
  'left-[12px] top-[14px] lg:-left-[55px] lg:top-[33px]',
  'right-[12px] top-[46%] -translate-y-1/2 lg:translate-y-0 lg:-right-[95px] lg:top-[263px]',
  'left-[14px] bottom-[14px] lg:left-[92px] lg:bottom-[58px]',
]

function ResultChipBadge({ chip, isHighlighted = false, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-[7px] rounded-pill border py-[5px] pr-[11px] pl-[7px] shadow-md backdrop-blur-xs lg:gap-[10px] lg:py-[8px] lg:pr-[16px] lg:pl-[10px] ${
        isHighlighted
          ? 'border-[#071A5E] bg-[#071A5E] text-white lg:border-[#89C9FC] lg:bg-[#89C9FC] lg:text-[#071A5E]'
          : 'border-[#081a5c14] bg-white/95 text-[#0B1226]'
      } ${className}`}
    >
      <span
        className={`flex size-[24px] shrink-0 items-center justify-center rounded-full lg:size-[32px] ${
          isHighlighted ? 'bg-white/20 lg:bg-white/60' : 'bg-[#E5F1FF]'
        }`}
      >
        <img
          src={arrowUpRightNavy}
          alt=""
          width={12}
          height={12}
          className={`size-[10px] -rotate-45 lg:size-[12px] ${
            isHighlighted ? 'brightness-0 invert lg:brightness-100 lg:invert-0' : ''
          }`}
        />
      </span>
      {chip.value && (
        <span
          className={`font-sans text-[15px] font-medium leading-none tracking-[-0.3px] lg:text-[22px] ${
            isHighlighted ? 'text-white lg:text-[#071A5E]' : 'text-[#081A5C]'
          }`}
        >
          {chip.value}
        </span>
      )}
      <span
        className={`font-sans text-[11px] font-medium whitespace-nowrap lg:text-[14px] ${
          isHighlighted ? 'text-white/95 lg:text-[#071A5E]' : 'text-[#3D4761]'
        }`}
      >
        {chip.label}
      </span>
    </div>
  )
}

export function CaseStudyPage() {
  const { slug } = useParams()
  const normalizedSlug = slug?.toLowerCase()
  const study = normalizedSlug ? CASE_STUDIES[normalizedSlug] : null
  const isMiriyam = normalizedSlug === 'miriyam'
  const [activeMobileStatIdx, setActiveMobileStatIdx] = useState(0)

  if (!study) {
    return <Navigate to="/case-studies/claura" replace />
  }

  const clampedMobileStatIdx = Math.min(
    activeMobileStatIdx,
    study.stats.length - 1
  )
  const heroChips = study.heroChips ?? []
  const isSingleOptimization = study.optimizations.length === 1
  const chipPositions =
    heroChips.length === 2 ? TWO_CHIP_POSITIONS : THREE_CHIP_POSITIONS

  return (
    <SiteLayout>
      {/* 1. Section / Hero (1156px Desktop / 754px Mobile) */}
      <section
        className={`relative w-full overflow-hidden bg-white px-[20px] ${
          isMiriyam ? 'pt-[106px]' : 'pt-[112px]'
        } ${
          isMiriyam ? 'pb-[71px]' : 'pb-[46px]'
        } lg:px-[40px] lg:pt-[148px] lg:pb-[105px]`}
      >
        {/* Mobile Hero Glows matching Figma 26:3422 & 99:7449 */}
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute -top-[125px] -right-[155px] h-[430px] w-[470px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(174,218,249,0.62)_0%,rgba(174,218,249,0.3)_48%,rgba(174,218,249,0)_74%)] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute bottom-[-90px] -left-[235px] h-[316px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(220,238,255,0.88)_0%,rgba(220,238,255,0.44)_48%,rgba(220,238,255,0)_74%)] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[250px] left-1/2 hidden h-[600px] w-[1080px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(174,218,249,0.52)_0%,rgba(174,218,249,0.24)_48%,rgba(174,218,249,0)_74%)] lg:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-col items-center">
          {/* Tags Row (26:3423 — gap 6px) */}
          <div className="flex flex-wrap items-center justify-center gap-[6px] lg:gap-[8px]">
            <span className="hidden rounded-pill bg-[#071A5E] px-[14px] py-[7px] font-sans text-[13px] font-medium text-white lg:inline-flex">
              Case study
            </span>
            <span className="rounded-pill bg-[#071A5E] px-[13px] py-[6px] font-sans text-[12.5px] font-medium text-white lg:border lg:border-[#E5ECF6] lg:bg-white lg:px-[14px] lg:py-[7px] lg:text-[13px] lg:text-[#0B1226]">
              {study.brand}
            </span>
            <span className="rounded-pill border border-[#E5ECF6] bg-white px-[13px] py-[6px] font-sans text-[12.5px] font-medium text-[#0B1226] lg:px-[14px] lg:py-[7px] lg:text-[13px]">
              {study.pilotTag}
            </span>
          </div>

          {/* Heading & Subheading (26:3428 & 26:3429) */}
          <h1 className="mt-[32px] max-w-[350px] text-center font-sans text-[36px] font-medium leading-[40px] tracking-[-1.44px] text-[#0B1226] lg:mt-[20px] lg:max-w-[820px] lg:text-[62px] lg:leading-[68px] lg:tracking-[-2.2px]">
            The Hidden Revenue
            <span className="block font-serif italic font-normal text-[#081A5C]">
              Between PDP &amp;
              {isMiriyam && <br className="lg:hidden" />}
              {' '}Checkout
            </span>
          </h1>

          <p
            className={`max-w-[350px] text-center font-sans ${
              isMiriyam ? 'mt-[25px]' : 'mt-[22px]'
            } ${
              isMiriyam
                ? 'text-[15px] leading-[24px]'
                : 'text-[13.5px] leading-[21px]'
            } text-[#5C667E] lg:mt-[20px] lg:max-w-[520px] lg:text-[15px] lg:leading-[24px]`}
          >
            {study.heroSubheading ||
              `${study.pilotTag} with ${study.brand} — overview copy pending crisp Figma export.`}
          </p>

          {/* Hero Visual Banner + Floating Result Chips (26:3430 — 350x280) */}
          {study.heroCollageImage ? (
            <div
              className={`relative ${
                isMiriyam ? 'mt-[59px]' : 'mt-[32px]'
              } w-full max-w-[350px] lg:mt-[48px] lg:max-w-[940px]`}
            >
              <img
                src={study.heroCollageImage}
                alt={`${study.brand} storefront showcase with key conversion metrics`}
                decoding="async"
                className="mx-auto h-auto w-full object-contain"
              />
              {study.collageOverlayChips?.length > 0 && (
                <div className="absolute inset-0 z-10 hidden lg:block">
                  {study.collageOverlayChips.map((chip) => (
                    <ResultChipBadge
                      key={chip.id}
                      chip={chip}
                      isHighlighted={chip.isHighlighted ?? true}
                      className={`absolute ${
                        chip.className ||
                        'right-[8px] top-[52%] -translate-y-1/2 lg:-right-[28px] lg:top-[52%]'
                      }`}
                    />
                  ))}
                </div>
              )}
              {['claura', 'miriyam'].includes(study.slug) &&
                study.collageOverlayChips?.length > 1 && (
                <div className="pointer-events-none absolute inset-0 z-10 lg:hidden">
                  <span className="absolute top-[-12px] left-[10px] inline-flex h-[30px] min-w-[48px] items-center justify-center rounded-pill border border-[#E5ECF6] bg-white px-[11px] font-sans text-[13px] font-medium leading-none text-[#081A5C] shadow-[0_8px_24px_rgba(8,26,92,0.12)]">
                    {study.collageOverlayChips[0].value}
                  </span>
                  <span className="absolute -bottom-[7px] left-[20px] inline-flex h-[30px] min-w-[48px] items-center justify-center rounded-pill border border-[#E5ECF6] bg-white px-[11px] font-sans text-[13px] font-medium leading-none text-[#081A5C] shadow-[0_8px_24px_rgba(8,26,92,0.12)]">
                    {study.collageOverlayChips[1].value}
                  </span>
                  <span
                    className={`absolute inline-flex h-[30px] items-center justify-center rounded-pill bg-[#071A5E] px-[7px] font-sans text-[12px] font-medium leading-none text-white shadow-[0_12px_30px_rgba(7,26,94,0.2)] ${
                      study.slug === 'claura'
                        ? 'right-[-8px] top-[50%] -translate-y-1/2'
                        : 'right-[25px] -bottom-[4px]'
                    }`}
                  >
                    {study.collageOverlayChips[0].label}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="relative mt-[34px] w-full max-w-[350px] rounded-[22px] bg-[#DCEEFF] p-[10px] lg:mt-[48px] lg:max-w-[940px] lg:rounded-[26px] lg:p-[18px]">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] bg-[#DCE4F5] sm:h-[360px] lg:h-[539px] lg:rounded-[18px]">
                <img
                  src={study.heroImage}
                  alt={`${study.brand} Shopify store`}
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>

              {heroChips.map((chip, idx) => (
                <ResultChipBadge
                  key={chip.id}
                  chip={chip}
                  isHighlighted={idx === 1}
                  className={`absolute z-10 ${chipPositions[idx] || ''}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Section / About the brand (704px Desktop / 647px Mobile — 26:3438) */}
      <section className="w-full bg-white px-[20px] pt-[49px] pb-[72px] lg:px-[80px] lg:py-[72px]">
        <div className="relative mx-auto flex w-full max-w-[350px] flex-col items-center lg:max-w-[1280px] lg:flex-row">
          <div
            className={`w-full overflow-hidden lg:h-[560px] lg:w-[840px] lg:shrink-0 ${
              study.aboutImage
                ? 'h-auto rounded-[12px] bg-white lg:rounded-none'
                : 'h-[238px] rounded-[20px] bg-[#DCE4F5]'
            }`}
          >
            {study.aboutImage && (
              <img
                src={study.aboutImage}
                alt={`${study.brand} UX wireframes`}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover object-left-top lg:size-full"
              />
            )}
          </div>

          <div className="relative z-10 -mt-[24px] mx-[14px] w-[calc(100%-28px)] rounded-[18px] bg-white px-[21px] py-[23px] shadow-[0_14px_40px_-14px_rgba(8,26,92,0.12)] lg:mx-0 lg:mt-0 lg:-ml-[120px] lg:w-[440px] lg:shrink-0 lg:p-[33px]">
            <h2 className="font-sans text-[28px] font-medium leading-[34px] tracking-[-0.84px] text-[#0B1226] lg:text-[36px] lg:leading-[42px] lg:tracking-[-1.08px]">
              About{' '}
              <span className="font-serif italic font-normal text-[#081A5C]">
                {study.brand}
              </span>
            </h2>
            <p className="mt-[12px] font-sans text-[13.5px] leading-[21px] text-[#5C667E] lg:mt-[14px] lg:leading-[22px]">
              {study.aboutText ||
                `${study.brand} (${study.category}) brand overview copy pending crisp Figma export.`}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Section / Challenge (757px Desktop / 726px Mobile — 26:3445) */}
      <section
        className={`w-full bg-white px-[12px] pt-0 ${
          isMiriyam ? 'pb-[56px]' : 'pb-[48px]'
        } lg:px-[80px] lg:pt-[72px] lg:pb-[96px]`}
      >
        <div className="mx-auto w-full max-w-[366px] lg:max-w-[1280px]">
          {/* Mobile Unified Dark Gradient Card (26:3446) */}
          <div className="relative overflow-hidden rounded-[22px] bg-[#06154C] p-[12px] text-white lg:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-[150px] -bottom-[150px] h-[400px] w-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(36,114,255,0.52)_0%,rgba(36,114,255,0.24)_48%,rgba(36,114,255,0)_74%)]"
            />

            <div
              className={`relative z-10 ${
                isMiriyam ? 'h-auto' : 'h-[190px]'
              } w-full overflow-hidden rounded-[14px] bg-white`}
            >
              {(study.challengeMobileImage || study.challengeImage) ? (
                <img
                  src={study.challengeMobileImage || study.challengeImage}
                  alt={`${study.brand} storefront challenge showcase`}
                  loading="lazy"
                  decoding="async"
                  className={
                    isMiriyam
                      ? 'h-auto w-full object-contain'
                      : 'size-full object-cover object-top'
                  }
                />
              ) : (
                <div className="size-full bg-[#DCE4F5]" />
              )}
            </div>

            <div
              className={`relative z-10 px-[10px] ${
                isMiriyam ? 'pt-[20px] pb-[14px]' : 'pt-[18px] pb-[14px]'
              }`}
            >
              <h2
                className={`font-sans font-medium ${
                  isMiriyam
                    ? 'text-[30px] leading-[36px] tracking-[-0.9px]'
                    : 'text-[28px] leading-[34px] tracking-[-0.84px]'
                }`}
              >
                What Was the{' '}
                <span className="font-serif italic font-normal">Challenge?</span>
              </h2>
              <p
                className={`font-sans text-white/80 ${
                  isMiriyam
                    ? 'mt-[12px] text-[14px] leading-[20px]'
                    : 'mt-[12px] text-[13px] leading-[20px]'
                }`}
              >
                {study.challengeText ||
                  'Challenge narrative copy pending crisp Figma export.'}
              </p>

              <ul
                className={`flex flex-col ${
                  isMiriyam
                    ? 'mt-[18px] gap-[10px]'
                    : 'mt-[18px] gap-[10px]'
                }`}
              >
                {study.challengePoints.map((point) => {
                  const pointKey = typeof point === 'string' ? point : `${point.lead} ${point.text}`
                  return (
                    <li key={pointKey} className="flex items-start gap-[10px]">
                      <span
                        aria-hidden="true"
                        className={`mt-[1px] flex ${
                          'size-[22px]'
                        } shrink-0 items-center justify-center rounded-full bg-[#2F6BFF] font-sans text-[11px] font-bold text-white`}
                      >
                        &#10003;
                      </span>
                      <span
                        className={`font-sans text-white/95 ${
                          isMiriyam
                            ? 'text-[13px] leading-[20px]'
                            : 'text-[13px] leading-[20px]'
                        }`}
                      >
                        {typeof point === 'string' ? (
                          <span className="font-medium">{point}</span>
                        ) : (
                          <>
                            <span className="font-semibold text-white">{point.lead} </span>
                            <span className="font-normal text-white/80">{point.text}</span>
                          </>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          {/* Desktop Overlapping Card + Framed Visual */}
          <div className="hidden lg:flex lg:items-center">
            <div className="relative z-10 -mr-[120px] w-[506px] shrink-0 rounded-[18px] bg-[#071A5E] p-[32px] text-white">
              <h2 className="font-sans text-[34px] font-medium leading-[42px] tracking-[-1.02px]">
                What Was the{' '}
                <span className="font-serif italic font-normal">Challenge?</span>
              </h2>
              <p className="mt-[14px] font-sans text-[14px] leading-[22px] text-white/80">
                {study.challengeText ||
                  'Challenge narrative copy pending crisp Figma export.'}
              </p>

              <ul className="mt-[22px] flex flex-col">
                {study.challengePoints.map((point) => {
                  const pointKey = typeof point === 'string' ? point : `${point.lead} ${point.text}`
                  return (
                    <li
                      key={pointKey}
                      className="flex items-center gap-[12px] border-t border-white/15 py-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#2F6BFF] font-sans text-[12px] font-semibold text-white"
                      >
                        &rarr;
                      </span>
                      <span className="font-sans text-[14px] leading-[20px] text-white">
                        {typeof point === 'string' ? (
                          <span className="font-medium">{point}</span>
                        ) : (
                          <>
                            <span className="font-semibold text-white">{point.lead} </span>
                            <span className="font-normal text-white/80">{point.text}</span>
                          </>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {study.challengeImageFramed && study.challengeImage ? (
              <div className="flex-1 overflow-hidden rounded-[18px]">
                <img
                  src={study.challengeImage}
                  alt={`${study.brand} storefront challenge`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex-1 rounded-[18px] bg-[#DCEEFF] p-[24px]">
                <div className="h-[541px] w-full overflow-hidden rounded-[12px] bg-[#DCE4F5]">
                  {study.challengeImage && (
                    <img
                      src={study.challengeImage}
                      alt={`${study.brand} storefront challenge`}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-left-top"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Section / Results (971px Desktop / 817px Mobile — 26:3473) */}
      <section className="w-full bg-gradient-to-b from-white via-white to-[#EAF3FF] px-[20px] py-[56px] lg:bg-none lg:bg-white lg:px-[80px] lg:py-[76px]">
        <div className="mx-auto flex w-full max-w-[350px] flex-col gap-[22px] lg:max-w-[1280px] lg:gap-[40px]">
          <h2 className="font-sans text-[36px] font-medium leading-[40px] tracking-[-1.2px] text-[#0B1226] lg:text-[52px] lg:leading-[60px] lg:tracking-[-1.8px]">
            30 Days{' '}
            <span className="font-serif italic font-normal text-[#081A5C]">
              Following the Pilot.
            </span>
          </h2>

          {/* Mobile Stat Cards (26:3475) */}
          <div className="flex flex-col gap-[12px] lg:hidden">
            {study.stats.map((stat, idx) => {
              const isSelected = idx === clampedMobileStatIdx
              return (
                <button
                  key={stat.id}
                  type="button"
                  onClick={() => setActiveMobileStatIdx(idx)}
                  aria-expanded={isSelected}
                  className={`flex w-full cursor-pointer items-center rounded-[16px] border text-left transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#071A5E] bg-[#071A5E] text-white'
                      : 'border-[#E6ECF6] bg-white text-[#0B1226]'
                  } ${
                    isMiriyam
                      ? 'gap-[12px] p-[14px]'
                      : 'gap-[14px] p-[18px]'
                  }`}
                >
                  <div
                    className={
                      stat.value
                        ? isMiriyam
                          ? 'w-[64px] shrink-0'
                          : 'w-[72px] shrink-0'
                        : 'w-[20px] shrink-0'
                    }
                  >
                    {stat.value ? (
                      <span
                        className={`font-sans font-normal leading-none tracking-[-0.8px] ${
                          isSelected ? 'text-white' : 'text-[#081A5C]'
                        } ${isMiriyam ? 'text-[30px]' : 'text-[32px]'}`}
                      >
                        {stat.value}
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`font-sans text-[18px] font-semibold ${
                          isSelected ? 'text-white' : 'text-[#081A5C]'
                        }`}
                      >
                        &rarr;
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-[4px]">
                    <span
                      className={`font-sans font-semibold ${
                        isMiriyam ? 'text-[13px]' : 'text-[14px]'
                      }`}
                    >
                      {stat.label}
                    </span>
                    <p
                      className={`font-sans ${
                        isSelected ? 'text-white/80' : 'text-[#5C667E]'
                      } ${
                        isMiriyam
                          ? 'text-[11px] leading-[16px]'
                          : 'text-[12px] leading-[18px]'
                      }`}
                    >
                      {stat.note ||
                        'Result note copy pending crisp Figma export.'}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Desktop Stat Cards + Framed Result Visual */}
          <div className="hidden gap-[24px] lg:flex lg:items-start">
            <div className="flex w-[440px] shrink-0 flex-col gap-[12px]">
              {study.stats.map((stat, idx) => {
                const isDark = idx % 2 === 1
                return (
                  <div
                    key={stat.id}
                    className={`flex items-center gap-[20px] rounded-[16px] border p-[22px] ${
                      isDark
                        ? 'border-[#071A5E] bg-[#071A5E] text-white'
                        : 'border-[#E6ECF6] bg-white text-[#0B1226]'
                    }`}
                  >
                    <div className={stat.value ? 'w-[96px] shrink-0' : 'w-[24px] shrink-0'}>
                      {stat.value ? (
                        <span
                          className={`font-sans text-[40px] font-normal leading-none tracking-[-1px] ${
                            isDark ? 'text-white' : 'text-[#081A5C]'
                          }`}
                        >
                          {stat.value}
                        </span>
                      ) : (
                        <span
                          aria-hidden="true"
                          className={`font-sans text-[18px] font-semibold ${
                            isDark ? 'text-white' : 'text-[#081A5C]'
                          }`}
                        >
                          &rarr;
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-[4px]">
                      <span className="font-sans text-[15px] font-semibold">
                        {stat.label}
                      </span>
                      <p
                        className={`font-sans text-[12.5px] leading-[18px] ${
                          isDark ? 'text-white/80' : 'text-[#5C667E]'
                        }`}
                      >
                        {stat.note ||
                          'Result note copy pending crisp Figma export.'}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {study.resultsImageFramed && study.resultsImage ? (
              <div className="flex-1 overflow-hidden rounded-[18px]">
                <img
                  src={study.resultsImage}
                  alt={`${study.brand} post-pilot store results`}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex-1 rounded-[18px] bg-[#DCEEFF] p-[20px]">
                <div className="h-[563px] w-full overflow-hidden rounded-[12px] bg-[#DCE4F5]">
                  {study.resultsImage && (
                    <img
                      src={study.resultsImage}
                      alt={`${study.brand} post-pilot store results`}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-top"
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Illustrative Note Card (26:3494 — 8px dot + clean card) */}
          <div className="flex items-start gap-[10px] rounded-[16px] border border-[#E5ECF6] bg-white p-[15px] shadow-[0_6px_18px_-10px_rgba(8,26,92,0.08)] lg:hidden">
            <span
              aria-hidden="true"
              className="mt-[5px] size-[8px] shrink-0 rounded-full bg-[#071A5E]"
            />
            <p className="font-sans text-[12px] leading-[18px] text-[#5C667E]">
              {study.illustrativeTitle && (
                <span className="font-semibold text-[#081A5C]">
                  {study.illustrativeTitle}{' '}
                </span>
              )}
              {study.illustrativeNote ||
                'Illustrative note copy pending crisp Figma export.'}
            </p>
          </div>

          {/* Desktop Illustrative Example Banner (12:2219) */}
          <div className="hidden min-h-[70px] items-center gap-[16px] rounded-full bg-[#D8ECFF] px-[16px] py-[16px] lg:flex">
            <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#071A5E] font-inter text-[12px] font-semibold text-white">
              i
            </span>
            <div className="flex flex-col gap-[2px]">
              <span className="font-sans text-[13px] font-semibold text-[#081A5C]">
                {study.illustrativeTitle || 'Illustrative example'}
              </span>
              <p className="max-w-[1160px] font-sans text-[13px] leading-[19px] text-[#3D4761]">
                {study.illustrativeNote ||
                  'Illustrative note copy pending crisp Figma export.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section / Key optimizations (948px Desktop / 618px Mobile — 26:3497) */}
      <section
        className={`w-full overflow-x-hidden bg-white ${
          isMiriyam ? 'px-[15px]' : 'px-[20px]'
        } py-[56px] lg:px-[80px] lg:py-[92px]`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[22px] lg:gap-[40px]">
          <div className="flex flex-col justify-between gap-[10px] lg:flex-row lg:items-end lg:gap-[14px]">
            <h2 className="font-sans text-[32px] font-medium leading-[38px] tracking-[-1.1px] text-[#0B1226] lg:text-[48px] lg:leading-[56px] lg:tracking-[-1.6px]">
              Key{' '}
              <span className="font-serif italic font-normal text-[#081A5C]">
                Optimizations
              </span>
            </h2>
            <p className="max-w-[416px] font-sans text-[13.5px] leading-[21px] text-[#5C667E] lg:w-[416px] lg:text-[14.5px] lg:leading-[22px]">
              {study.optimizationIntro ||
                'Optimization overview copy pending crisp Figma export.'}
            </p>
          </div>

          <div
            className={
              isSingleOptimization
                ? 'grid grid-cols-1 gap-[20px]'
                : isMiriyam
                  ? 'no-scrollbar -mx-[15px] flex w-[calc(100%+30px)] min-w-0 snap-x snap-mandatory gap-[12px] overflow-x-auto px-[15px] pb-[8px] lg:mx-0 lg:grid lg:w-full lg:grid-cols-3 lg:items-start lg:gap-[20px] lg:overflow-visible lg:px-0 lg:pb-0'
                  : '-mx-[20px] flex w-[calc(100%+40px)] min-w-0 snap-x snap-mandatory gap-[12px] overflow-x-auto px-[20px] pb-[8px] lg:mx-0 lg:grid lg:w-full lg:grid-cols-3 lg:items-start lg:gap-[20px] lg:overflow-visible lg:px-0 lg:pb-0'
            }
          >
            {study.optimizations.map((opt) => (
              <article
                key={opt.number}
                className={`flex shrink-0 snap-start flex-col rounded-[18px] lg:gap-[16px] lg:rounded-[20px] lg:p-[16px] ${
                  isMiriyam
                    ? 'border border-[#E5ECF6] bg-white lg:border-0 lg:bg-[#E5F1FF]'
                    : 'bg-[#E5F1FF]'
                } ${
                  isMiriyam
                    ? 'gap-[2px] p-[14px]'
                    : 'gap-[12px] p-[10px]'
                } ${
                  isSingleOptimization
                    ? 'w-full'
                    : isMiriyam
                      ? 'w-[260px] lg:w-auto'
                      : 'w-[270px] lg:w-auto'
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[14px] ${
                    opt.image
                      ? isSingleOptimization
                        ? 'h-auto bg-white'
                        : isMiriyam
                            ? 'h-[140px] bg-white lg:h-[336px]'
                          : 'h-auto bg-white lg:h-[336px]'
                      : 'h-[180px] bg-[#DCE4F5] lg:h-[336px]'
                  }`}
                >
                  {opt.image && (
                    <img
                      src={opt.image}
                      alt={`${study.brand} ${opt.title}`}
                      loading="lazy"
                      decoding="async"
                      className={
                        isSingleOptimization
                          ? 'h-auto w-full object-contain'
                          : isMiriyam
                            ? 'size-full object-cover object-top'
                            : 'h-auto w-full object-contain lg:size-full lg:object-cover lg:object-top'
                      }
                    />
                  )}
                  {isMiriyam && (
                    <span className="absolute top-[14px] left-[14px] inline-flex size-[38px] items-center justify-center rounded-full border border-[#E5ECF6] bg-white font-sans text-[14px] font-medium text-[#081A5C] shadow-[0_8px_24px_rgba(8,26,92,0.12)]">
                      {opt.number}
                    </span>
                  )}
                  {!opt.hasEmbeddedBadge && (
                    <span className="absolute top-[12px] left-[12px] inline-flex items-center gap-[5px] rounded-pill bg-white px-[10px] py-[4px] font-sans text-[11px] font-semibold text-[#081A5C] shadow-xs">
                      <span>{opt.number}</span>
                      <span className="hidden lg:inline">Optimization</span>
                    </span>
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col rounded-[14px] bg-white lg:gap-[10px] lg:p-[20px] ${
                    isMiriyam
                      ? 'gap-[8px] p-0'
                      : 'gap-[12px] p-[16px]'
                  }`}
                >
                  <h3 className="font-sans text-[18px] font-semibold leading-[24px] tracking-[-0.36px] text-[#0B1226] lg:text-[20px] lg:leading-[26px]">
                    {opt.title}
                  </h3>
                  <div
                    className={
                      isMiriyam
                        ? 'hidden lg:flex lg:flex-col lg:gap-[3px]'
                        : 'flex flex-col gap-[3px]'
                    }
                  >
                    <span className="font-sans text-[12px] font-medium text-[#2F6BFF]">
                      Opportunity :
                    </span>
                    <p className="font-sans text-[13px] leading-[19px] text-[#5C667E]">
                      {opt.opportunity ||
                        'Opportunity copy pending crisp Figma export.'}
                    </p>
                  </div>
                  <div className="flex flex-col gap-[3px]">
                    <span
                      className={`font-sans text-[12px] font-medium text-[#2F6BFF] ${
                        isMiriyam ? 'hidden lg:inline' : ''
                      }`}
                    >
                      Solution :
                    </span>
                    <p className="font-sans text-[13px] leading-[19px] text-[#5C667E]">
                      {opt.solution ||
                        'Solution copy pending crisp Figma export.'}
                    </p>
                  </div>

                  {opt.impactChips?.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-[6px] pt-[4px]">
                      {opt.impactChips.map((chipLabel, chipIdx) => (
                        <span
                          key={chipLabel}
                          className={`inline-flex items-center gap-[4px] rounded-pill px-[10px] py-[5px] font-sans text-[11px] font-medium ${
                            isMiriyam
                              ? 'bg-[#E5F1FF] text-[#081A5C]'
                              : chipIdx === 0
                                ? 'bg-[#071A5E] text-white lg:bg-[#E5F1FF] lg:text-[#081A5C]'
                                : 'bg-[#E5F1FF] text-[#081A5C]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={isMiriyam ? 'hidden lg:inline' : ''}
                          >
                            &#8593;
                          </span>
                          <span>{chipLabel}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
