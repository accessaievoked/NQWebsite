import { useEffect, useState } from 'react'
import { BRAND_WALL_DATA } from '../../data/homepageSections'

// Reveal the brand groups in sequence, then keep the complete wall visible.
const STEP_DURATIONS_MS = {
  0: 1300,
  1: 1500,
  2: 1500,
}

function getRevealStyle(group, step) {
  const isVisible = step >= group
  return {
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? 'translateY(0px) scale(1)'
      : 'translateY(16px) scale(0.96)',
    transitionProperty: 'opacity, transform',
    transitionDuration: '1150ms',
    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
    transitionDelay: '0ms',
    pointerEvents: isVisible ? 'auto' : 'none',
  }
}

function QueUniverseMark({ compact = false }) {
  return (
    <div className="flex flex-col items-center gap-[4px] lg:gap-[5px]">
      <svg
        width={compact ? 42 : 64}
        height={compact ? 15 : 22}
        viewBox="0 0 64 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="10" cy="11" r="7.5" stroke="#FFFFFF" strokeWidth="1.4" />
        <path d="M11.5 12.5L18.5 18.5" stroke="#FFFFFF" strokeWidth="1.4" />
        <path
          d="M25.5 3.5V12.5C25.5 16.09 28.186 18.5 31.75 18.5C35.314 18.5 38 16.09 38 12.5V3.5"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
        <path d="M44.5 4.2H58.5" stroke="#FFFFFF" strokeWidth="1.4" />
        <path d="M44.5 11H58.5" stroke="#FFFFFF" strokeWidth="1.4" />
        <path d="M44.5 17.8H58.5" stroke="#FFFFFF" strokeWidth="1.4" />
      </svg>
      <span
        className={`font-sans font-normal text-white/85 uppercase ${
          compact ? 'text-[5px] tracking-[0.3em]' : 'text-[7px] tracking-[0.42em]'
        }`}
      >
        UNIVERSE
      </span>
    </div>
  )
}

function IndethnicMark({ compact = false }) {
  return (
    <div className="flex flex-col items-center gap-[2px]">
      <span
        className={`font-sans font-medium leading-none tracking-[-0.03em] text-grey-900 ${
          compact ? 'text-[12.5px]' : 'text-[21px]'
        }`}
      >
        Indethn
        <span className="relative inline-block">
          ı
          <span
            aria-hidden="true"
            className={`absolute left-1/2 -translate-x-1/2 rounded-full bg-[#E11D48] ${
              compact ? '-top-[2px] size-[3.5px]' : '-top-[3px] size-[6px]'
            }`}
          />
        </span>
        c
      </span>
      <svg
        width={compact ? 54 : 92}
        height={compact ? 7 : 10}
        viewBox="0 0 92 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M3 7.8C26 3.1 62 2.4 89 6.2"
          stroke="#E11D48"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

function ThreeSixtyMark({ compact = false }) {
  return (
    <div className="flex flex-col items-center gap-[4px] px-[6px] text-center lg:gap-[5px] lg:px-[12px]">
      <span
        className={`font-serif font-medium text-[#F5EFE6] uppercase ${
          compact
            ? 'text-[9.5px] tracking-[0.09em]'
            : 'text-[16px] tracking-[0.14em]'
        }`}
      >
        THREE SIXTY
      </span>
      <span
        className={`font-sans font-medium text-white/75 uppercase ${
          compact
            ? 'text-[4.5px] tracking-[0.12em]'
            : 'text-[6.5px] tracking-[0.22em]'
        }`}
      >
        LIVE THE LEATHER LIFE
      </span>
    </div>
  )
}

function HovMark({ compact = false }) {
  return (
    <span
      className={`font-sans font-black tracking-[-0.04em] text-grey-900 ${
        compact ? 'text-[17px]' : 'text-[28px]'
      }`}
    >
      HØV
    </span>
  )
}

function ClauraMark({ compact = false }) {
  return (
    <div className="relative inline-flex items-center">
      <span
        className={`font-serif font-bold italic leading-none tracking-[-0.03em] text-[#EA8A94] ${
          compact ? 'text-[20px]' : 'text-[34px]'
        }`}
      >
        Claura
      </span>
      <span
        aria-hidden="true"
        className={`absolute rounded-full bg-[#EA8A94] ${
          compact
            ? 'top-0 right-[8px] size-[3px]'
            : 'top-[1px] right-[14px] size-[5px]'
        }`}
      />
    </div>
  )
}

function ClientBentoCard({
  name,
  variant = 'sky',
  lines,
  className = '',
  compact = false,
  style,
  dataGroup,
}) {
  const palette =
    variant === 'navy'
      ? 'bg-navy-800 text-white border-transparent'
      : variant === 'white'
        ? 'bg-white text-navy-800 border-transparent lg:border-[#081a5c10]'
        : 'bg-[#B6D9F7] lg:bg-[#AED5F7] text-navy-800 border-transparent'

  const tagColor = variant === 'navy' ? 'text-white/70 lg:text-white/65' : 'text-[#5A6582]'

  return (
    <div
      data-brand-card={name || lines?.join(' ')}
      data-brand-group={dataGroup}
      style={style}
      className={`flex flex-col justify-between rounded-[14px] border will-change-transform lg:rounded-[16px] ${
        compact ? 'p-[12px]' : 'p-[16px]'
      } ${palette} ${className}`}
    >
      <span
        className={`font-sans font-medium tracking-[0.6px] uppercase ${
          compact ? 'text-[8.5px] leading-[12px]' : 'text-[9px]'
        } ${tagColor}`}
      >
        CLIENT
      </span>

      <span
        className={`font-sans font-medium tracking-[-0.02em] ${
          compact
            ? 'text-[14px] leading-[1.18]'
            : 'text-[17px] leading-[1.2]'
        }`}
      >
        {lines
          ? lines.map((line, i) => (
              <span key={line} className={i > 0 ? 'block' : undefined}>
                {line}
              </span>
            ))
          : name}
      </span>
    </div>
  )
}

function LogoBentoCard({
  label,
  children,
  bgClass,
  className = '',
  style,
  dataGroup,
}) {
  return (
    <div
      data-brand-card={label}
      data-brand-group={dataGroup}
      style={style}
      className={`flex items-center justify-center rounded-[12px] will-change-transform lg:rounded-[16px] ${bgClass} ${className}`}
    >
      {children}
    </div>
  )
}

export function BrandWallSection() {
  const [step, setStep] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 3
    }
    return 0
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      return undefined
    }

    let timeoutId = 0
    let isDisposed = false

    const scheduleAdvance = (currentStep) => {
      window.clearTimeout(timeoutId)
      if (
        isDisposed ||
        document.hidden ||
        mediaQuery.matches ||
        currentStep >= 3
      ) {
        return
      }

      const delay = STEP_DURATIONS_MS[currentStep]
      timeoutId = window.setTimeout(() => {
        const nextStep = currentStep + 1
        setStep(nextStep)
        scheduleAdvance(nextStep)
      }, delay)
    }

    scheduleAdvance(step)

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timeoutId)
      } else {
        setStep((current) => {
          scheduleAdvance(current)
          return current
        })
      }
    }

    const handleMotionPreferenceChange = (event) => {
      if (event.matches) {
        window.clearTimeout(timeoutId)
        setStep(3)
      } else {
        setStep((current) => {
          scheduleAdvance(current)
          return current
        })
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    mediaQuery.addEventListener('change', handleMotionPreferenceChange)

    return () => {
      isDisposed = true
      window.clearTimeout(timeoutId)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      id="brands"
      data-brand-step={step}
      className="w-full overflow-hidden bg-[#F8F9FD] px-[20px] py-[74px] lg:px-[80px] lg:pt-[40px] lg:pb-[77px]"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* Mobile 3x2 Brand Wall (9:1589 / 9:1212: Step 1: 2 cards -> Step 2: +2 cards -> Step 3: +2 cards -> fade out -> repeat) */}
        <div className="mx-auto flex w-full max-w-[350px] flex-col gap-[36px] lg:hidden">
          <div className="flex flex-col gap-[4px]">
            <span className="font-sans text-[10px] font-medium leading-[14px] tracking-[0.8px] uppercase text-[#4B5575]">
              {BRAND_WALL_DATA.eyebrow}
            </span>
            <h2 className="flex items-baseline gap-[8px]">
              <span className="font-sans text-[44px] font-medium leading-[48px] tracking-[-1.8px] text-[#111827]">
                {BRAND_WALL_DATA.countValue}
              </span>
              <span className="font-serif text-[48px] font-normal italic leading-[48px] tracking-[-0.48px] text-navy-800">
                {BRAND_WALL_DATA.countAccent}
              </span>
            </h2>
          </div>

          <div className="grid h-[218px] w-full grid-cols-3 grid-rows-2 gap-[10px]">
            {/* Row 1, Col 1 — Step 1 */}
            <ClientBentoCard
              name="Claura"
              dataGroup={1}
              style={getRevealStyle(1, step)}
              variant="white"
              compact
              className="col-start-1 row-start-1 h-full"
            />
            {/* Row 1, Col 2 — Step 2 */}
            <ClientBentoCard
              lines={['Masculino', 'Latino']}
              dataGroup={2}
              style={getRevealStyle(2, step)}
              variant="navy"
              compact
              className="col-start-2 row-start-1 h-full"
            />
            {/* Row 1, Col 3 — Step 1 */}
            <ClientBentoCard
              name="Miriyam"
              dataGroup={1}
              style={getRevealStyle(1, step)}
              variant="sky"
              compact
              className="col-start-3 row-start-1 h-full"
            />
            {/* Row 2, Col 1 — Step 3 */}
            <ClientBentoCard
              name="Covera"
              dataGroup={3}
              style={getRevealStyle(3, step)}
              variant="navy"
              compact
              className="col-start-1 row-start-2 h-full"
            />
            {/* Row 2, Col 2 — Step 2 */}
            <ClientBentoCard
              name="HOV"
              dataGroup={2}
              style={getRevealStyle(2, step)}
              variant="white"
              compact
              className="col-start-2 row-start-2 h-full"
            />
            {/* Row 2, Col 3 — Step 3 */}
            <ClientBentoCard
              name="Spriggle"
              dataGroup={3}
              style={getRevealStyle(3, step)}
              variant="sky"
              compact
              className="col-start-3 row-start-2 h-full"
            />
          </div>
        </div>

        {/* Desktop Asymmetric Bento Brand Wall (Step=1..4: 0 -> 4 -> +4 -> +3 -> fade out) */}
        <div className="mx-auto hidden w-fit items-stretch gap-[32px] lg:flex lg:min-h-[660px] xl:gap-[46px]">
          {/* Left Cluster: QUE UNIVERSE (Group 1) + Miriyam (Group 2), TRUSTED BY 50+ brands. always visible */}
          <div className="flex shrink-0 flex-col justify-between pb-[34px]">
            <div className="flex items-start gap-[14px] xl:gap-[16px]">
              <LogoBentoCard
                label="Que Universe"
                dataGroup={1}
                style={getRevealStyle(1, step)}
                bgClass="bg-[#111111]"
                className="h-[228px] w-[176px] shadow-xs xl:h-[250px] xl:w-[210px]"
              >
                <QueUniverseMark />
              </LogoBentoCard>

              <div className="pt-[52px] xl:pt-[58px]">
                <ClientBentoCard
                  name="Miriyam"
                  dataGroup={2}
                  style={getRevealStyle(2, step)}
                  variant="sky"
                  className="h-[176px] w-[176px] xl:h-[192px] xl:w-[210px]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-[8px] pt-[88px]">
              <span className="font-sans text-[10px] font-medium leading-[14px] tracking-[0.7px] uppercase text-grey-700">
                {BRAND_WALL_DATA.eyebrow}
              </span>
              <h2 className="flex flex-col leading-[0.94]">
                <span className="font-sans text-[76px] font-medium tracking-[-3.2px] text-[#0B1335] xl:text-[92px] xl:tracking-[-3.68px]">
                  {BRAND_WALL_DATA.countValue}
                </span>
                <span className="font-serif text-[78px] font-medium italic tracking-[-0.8px] text-navy-800 xl:text-[96px] xl:tracking-[-0.96px]">
                  {BRAND_WALL_DATA.countAccent}
                </span>
              </h2>
            </div>
          </div>

          {/* Right 3-Column Staggered Bento Masonry */}
          <div className="flex items-start gap-[14px] xl:gap-[16px]">
            {/* Column 1: Indethnic (G1), Funk for Hire (G2), Covera (G3) */}
            <div className="flex w-[168px] flex-col gap-[14px] xl:w-[192px] xl:gap-[16px]">
              <LogoBentoCard
                label="Indethnic"
                dataGroup={1}
                style={getRevealStyle(1, step)}
                bgClass="bg-[#EFF3FC]"
                className="h-[228px] xl:h-[250px]"
              >
                <IndethnicMark />
              </LogoBentoCard>
              <ClientBentoCard
                name="Funk for Hire"
                dataGroup={2}
                style={getRevealStyle(2, step)}
                variant="white"
                className="h-[154px] xl:h-[168px]"
              />
              <ClientBentoCard
                name="Covera"
                dataGroup={3}
                style={getRevealStyle(3, step)}
                variant="navy"
                className="h-[196px] xl:h-[214px]"
              />
            </div>

            {/* Column 2: Masculino Latino (G1), THREE SIXTY (G2), Koblerr (G3) */}
            <div className="flex w-[168px] flex-col gap-[14px] pt-[28px] xl:w-[192px] xl:gap-[16px] xl:pt-[32px]">
              <ClientBentoCard
                lines={['Masculino', 'Latino']}
                dataGroup={1}
                style={getRevealStyle(1, step)}
                variant="navy"
                className="h-[168px] xl:h-[184px]"
              />
              <LogoBentoCard
                label="Three Sixty"
                dataGroup={2}
                style={getRevealStyle(2, step)}
                bgClass="bg-[#111111]"
                className="h-[220px] xl:h-[240px]"
              >
                <ThreeSixtyMark />
              </LogoBentoCard>
              <ClientBentoCard
                name="Koblerr"
                dataGroup={3}
                style={getRevealStyle(3, step)}
                variant="sky"
                className="h-[158px] xl:h-[172px]"
              />
            </div>

            {/* Column 3: HØV (G1), Spriggle (G2), Claura (G3) */}
            <div className="flex w-[168px] flex-col gap-[14px] xl:w-[192px] xl:gap-[16px]">
              <LogoBentoCard
                label="HØV"
                dataGroup={1}
                style={getRevealStyle(1, step)}
                bgClass="bg-[#EFF3FC]"
                className="h-[242px] xl:h-[264px]"
              >
                <HovMark />
              </LogoBentoCard>
              <ClientBentoCard
                name="Spriggle"
                dataGroup={2}
                style={getRevealStyle(2, step)}
                variant="sky"
                className="h-[154px] xl:h-[166px]"
              />
              <LogoBentoCard
                label="Claura"
                dataGroup={3}
                style={getRevealStyle(3, step)}
                bgClass="bg-[#F2F4FA]"
                className="h-[182px] xl:h-[200px]"
              >
                <ClauraMark />
              </LogoBentoCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
