import { useEffect, useRef, useState } from 'react'
import { HOW_WE_THINK_DATA } from '../../data/homepageSections'

const MYTH_HOLD_MS = 2200
const REALITY_HOLD_MS = 5200

export function HowWeThinkSection() {
  const { reframe } = HOW_WE_THINK_DATA
  const cardRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  )
  const [isRealityVisible, setIsRealityVisible] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e) => {
      setReducedMotion(e.matches)
      if (e.matches) setIsRealityVisible(true)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = cardRef.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false)
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reducedMotion || !inView) return undefined
    const delay = isRealityVisible ? REALITY_HOLD_MS : MYTH_HOLD_MS
    const timer = window.setTimeout(() => {
      setIsRealityVisible((prev) => !prev)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [inView, isRealityVisible, reducedMotion])

  const toggleState = () => {
    if (!reducedMotion) {
      setIsRealityVisible((prev) => !prev)
    }
  }

  return (
    <section
      id="how-we-think"
      className="w-full scroll-mt-[84px] bg-white px-[20px] py-[64px] lg:scroll-mt-[100px] lg:px-[78px] lg:pt-[48px] lg:pb-[110px]"
    >
      <div className="mx-auto flex w-full max-w-[1281px] flex-col gap-[40px] lg:gap-[42px]">
        {/* Section Header (1:991 Desktop / 9:1783 Mobile) */}
        <div className="mx-auto flex max-w-[660px] flex-col items-center gap-[12px] text-center lg:gap-[16px]">
          <h2 className="font-sans text-[40px] font-medium leading-[42px] tracking-[-1.6px] text-[#0B1226] lg:text-[68px] lg:leading-[74px] lg:tracking-[-2.72px]">
            <span>{HOW_WE_THINK_DATA.headingPrimary} </span>
            <span className="font-serif text-[42px] font-medium italic leading-[42px] tracking-[-0.42px] text-navy-800 lg:text-[72px] lg:leading-[74px] lg:tracking-[-0.72px]">
              {HOW_WE_THINK_DATA.headingAccent}
            </span>
          </h2>
          <p className="max-w-[560px] font-sans text-[13px] leading-[18px] text-grey-700 lg:text-[16px] lg:leading-[26px]">
            {HOW_WE_THINK_DATA.intro}
          </p>
        </div>

        {/* Body wrapper (1:997 — Reframe dark navy band + 3 Reason cards) */}
        <div className="flex flex-col gap-[40px] lg:gap-[20px]">
          {/* Reframe Band: animated transition from Myth -> Reality */}
          <div
            ref={cardRef}
            onClick={toggleState}
            role="button"
            tabIndex={0}
            aria-label="Toggle CRO myth and reality comparison"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggleState()
              }
            }}
            className="relative cursor-pointer overflow-hidden rounded-[22px] px-[24px] py-[32px] select-none lg:min-h-[471px] lg:rounded-[26px] lg:px-[56px] lg:py-[54px]"
            style={{
              backgroundColor: '#041145',
              backgroundImage:
                'radial-gradient(62% 84% at 16% 96%, rgba(35, 96, 224, 0.85) 0%, rgba(19, 64, 174, 0.48) 46%, rgba(4, 17, 69, 0) 82%), linear-gradient(135deg, #05134D 0%, #030D38 100%)',
            }}
          >
            <div className="relative z-10 grid h-full grid-cols-1 gap-[32px] lg:min-h-[322px] lg:grid-cols-[1.32fr_0.88fr] lg:gap-[56px]">
              {/* Left Column: Myth -> Reality animated transition */}
              <div className="flex flex-col items-start justify-start">
                <span className="font-sans text-[10px] font-medium tracking-[1px] uppercase text-white/50 lg:text-[11px]">
                  {reframe.mythLabel}
                </span>

                <div className="relative mt-[10px] inline-block">
                  <p
                    className={`font-sans text-[19px] font-normal leading-[26px] tracking-[-0.38px] transition-colors duration-700 ease-out sm:text-[26px] sm:leading-[34px] lg:whitespace-nowrap lg:text-[34px] lg:leading-[42px] lg:tracking-[-0.68px] ${
                      isRealityVisible ? 'text-white/45' : 'text-white'
                    }`}
                  >
                    {reframe.mythStatement}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[53%] -left-[3px] -right-[6px] h-[2.5px] origin-left -translate-y-1/2 rounded-full bg-[#F27470] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[3px] ${
                      isRealityVisible ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>

                {/* Reality block revealed underneath without shifting card height */}
                <div
                  aria-hidden={!isRealityVisible}
                  className={`mt-[28px] flex flex-col items-start gap-[10px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:mt-[38px] lg:gap-[12px] ${
                    isRealityVisible
                      ? 'translate-y-0 opacity-100 delay-200'
                      : 'pointer-events-none translate-y-[14px] opacity-0 delay-0'
                  }`}
                >
                  <span className="font-sans text-[10px] font-medium tracking-[1px] uppercase text-white/50 lg:text-[11px]">
                    {reframe.realityLabel}
                  </span>
                  <h3 className="max-w-[540px] font-sans text-[28px] font-normal leading-[34px] tracking-[-0.84px] text-white sm:text-[34px] lg:text-[44px] lg:leading-[52px] lg:tracking-[-1.32px]">
                    <span>{reframe.realityPrimary} </span>
                    <span className="font-serif text-[30px] font-normal italic leading-[34px] tracking-[-0.3px] text-[#98C1F9] lg:text-[48px] lg:leading-[52px] lg:tracking-[-0.48px]">
                      what stops
                      <br className="hidden lg:inline" /> people from buying.
                    </span>
                  </h3>
                </div>
              </div>

              {/* Right Column: Narrative + Divider + Proof Note */}
              <div className="flex flex-col justify-between gap-[28px] lg:py-[4px]">
                <p className="max-w-[395px] font-sans text-[15px] leading-[24px] text-white/85 lg:text-[16.5px] lg:leading-[27px]">
                  {reframe.narrative}
                </p>

                <div className="flex flex-col gap-[12px]">
                  <div className="h-[1px] w-full bg-white/15" />
                  <span className="font-sans text-[10px] font-medium tracking-[0.8px] uppercase text-white/50 lg:text-[10.5px]">
                    {reframe.proofNote}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Reasons Cards: Horizontal Scroll on Mobile (9:1794), 3-Column Grid on Desktop (1:999) */}
          <div className="no-scrollbar -mx-[20px] flex snap-x snap-mandatory scroll-pl-[20px] gap-[12px] overflow-x-auto px-[20px] pb-[4px] lg:mx-0 lg:grid lg:grid-cols-3 lg:items-start lg:gap-[20px] lg:overflow-visible lg:scroll-pl-0 lg:px-0 lg:pb-0">
            {HOW_WE_THINK_DATA.reasons.map((reason) => (
              <article
                key={reason.id}
                className="flex min-h-[185px] w-[270px] shrink-0 snap-start flex-col justify-between gap-[10px] rounded-[18px] border border-[#EDEDF0] bg-white px-[19px] py-[21px] lg:min-h-0 lg:w-auto lg:gap-[16px] lg:rounded-[22px] lg:p-[32px]"
              >
                <h3 className="font-sans text-[22px] font-normal leading-[28px] tracking-[-0.44px] text-[#0B1226] lg:text-[30px] lg:leading-[38px] lg:tracking-[-0.9px]">
                  <span>{reason.titleLead} </span>
                  <span className="font-serif text-[23px] font-normal italic leading-[28px] tracking-[-0.23px] text-[#2F6BFF] lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.32px]">
                    {reason.titleAccent}
                  </span>
                </h3>

                <p className="font-sans text-[13px] leading-[20px] text-grey-700 lg:text-[14px] lg:leading-[22px]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
