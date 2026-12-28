import { useEffect, useRef, useState } from 'react'
import heroGlowDesktop from '../../assets/illustrations/hero-glow-desktop.svg'
import heroStoreCurve from '../../assets/illustrations/hero-store-curve.svg'
import { HERO_DATA } from '../../data/homepage'
import {
  PrimaryPillButton,
  SecondaryOutlineButton,
} from '../ui/ActionButtons'
import { HeroBadge } from '../ui/ResultPill'

const ORBIT_PAUSE_MS = 1750
const ORBIT_TRANSITION_MS = 750
const ORBIT_SETTLE_MS = 850
const MOBILE_STEP_DEG = 22
const CARD_COUNT = HERO_DATA.arcCards.length

function getDesktopStepDeg(width) {
  if (width >= 1536) return 13.5
  if (width >= 1280) return 12.5
  return 9.5
}

function getCardSlot(index, step, phase) {
  const baseSlot = ((index - step) % CARD_COUNT + CARD_COUNT) % CARD_COUNT
  if (phase === 'moving' && step > 0 && baseSlot === CARD_COUNT - 1) {
    return -1
  }
  return baseSlot
}

function ArcStoreCard({ card, compact = false }) {
  const customCrop =
    card.id === 'hov'
      ? 'h-full left-0 top-0 w-[188%] max-w-none object-cover object-left-top absolute'
      : card.id === 'three-sixty'
        ? 'h-full left-[0.19%] top-[0.17%] w-[231.96%] max-w-none absolute'
        : card.id === 'masculino-latino'
          ? 'h-[125.56%] left-[-15.79%] top-[-20.08%] w-[122.1%] max-w-none absolute'
          : card.id === 'que-universe' || card.id === 'funk-for-hire'
            ? 'inset-0 size-full scale-[1.04] object-cover absolute'
            : 'inset-0 size-full object-cover absolute'

  return (
    <div
      className={
        compact
          ? 'flex h-[180px] w-[140px] flex-col items-start rounded-[18px] bg-[#E3ECFF] p-[6px] shadow-[0_6px_18px_rgba(8,26,92,0.08)]'
          : 'flex h-[203px] w-[160px] flex-col items-start rounded-[20px] bg-blue-100 p-[7px] xl:h-[254px] xl:w-[200px] xl:rounded-[22px] xl:p-[9px] 2xl:h-[280px] 2xl:w-[220px] 2xl:rounded-[24px] 2xl:p-[10px]'
      }
    >
      <div
        className={
          compact
            ? 'relative size-full shrink-0 overflow-hidden rounded-[12px]'
            : 'relative h-[189px] w-[146px] shrink-0 overflow-hidden rounded-[13px] xl:h-[236px] xl:w-[182px] xl:rounded-[16px] 2xl:h-[260px] 2xl:w-[200px] 2xl:rounded-[18px]'
        }
      >
        <img
          src={card.image}
          alt={card.name}
          decoding="async"
          className={`pointer-events-none ${customCrop}`}
        />
      </div>
    </div>
  )
}

export function HeroSection() {
  const sectionRef = useRef(null)
  const [desktopStepDeg, setDesktopStepDeg] = useState(() =>
    getDesktopStepDeg(
      typeof window === 'undefined' ? 1280 : window.innerWidth,
    ),
  )
  const [orbit, setOrbit] = useState({
    step: 0,
    phase: 'idle',
  })

  useEffect(() => {
    const handleResize = () => {
      setDesktopStepDeg(getDesktopStepDeg(window.innerWidth))
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      return undefined
    }

    let timeoutId = 0
    let isDisposed = false
    let isInView = true

    const scheduleNext = (delayMs, nextFn) => {
      window.clearTimeout(timeoutId)
      if (!isDisposed && !document.hidden && isInView && !mediaQuery.matches) {
        timeoutId = window.setTimeout(nextFn, delayMs)
      }
    }

    const startMove = () => {
      setOrbit((prev) => ({
        step: prev.step + 1,
        phase: 'moving',
      }))

      scheduleNext(ORBIT_SETTLE_MS, () => {
        setOrbit((prev) => ({
          step: prev.step,
          phase: 'snapped',
        }))
        scheduleNext(ORBIT_PAUSE_MS, startMove)
      })
    }

    scheduleNext(ORBIT_PAUSE_MS, startMove)

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timeoutId)
      } else {
        setOrbit((prev) => ({ step: prev.step, phase: 'idle' }))
        scheduleNext(ORBIT_PAUSE_MS, startMove)
      }
    }

    const handleMotionPreferenceChange = (event) => {
      if (event.matches) {
        window.clearTimeout(timeoutId)
        setOrbit({ step: 0, phase: 'idle' })
      } else {
        scheduleNext(ORBIT_PAUSE_MS, startMove)
      }
    }

    const observer =
      typeof IntersectionObserver !== 'undefined' && sectionRef.current
        ? new IntersectionObserver(
            ([entry]) => {
              isInView = entry.isIntersecting
              if (!isInView) {
                window.clearTimeout(timeoutId)
              } else if (!document.hidden && !mediaQuery.matches) {
                scheduleNext(ORBIT_PAUSE_MS, startMove)
              }
            },
            { threshold: 0 },
          )
        : null

    if (observer && sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    mediaQuery.addEventListener('change', handleMotionPreferenceChange)

    return () => {
      isDisposed = true
      window.clearTimeout(timeoutId)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      mediaQuery.removeEventListener('change', handleMotionPreferenceChange)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-[#F8F9FD]">
      {/* Stationary Mobile Ambient Glows matching Figma 9:1558 & 9:1925 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[87px] -right-[215px] h-[472px] w-[505px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(181,220,255,0.72)_0%,rgba(181,220,255,0.38)_48%,rgba(181,220,255,0)_74%)] lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[311px] -left-[218px] h-[356px] w-[486px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(207,231,255,0.78)_0%,rgba(207,231,255,0.4)_48%,rgba(207,231,255,0)_74%)] lg:hidden"
      />

      <img
        src={heroGlowDesktop}
        alt=""
        aria-hidden="true"
        width={1440}
        height={980}
        className="pointer-events-none absolute top-0 left-1/2 hidden h-[640px] w-[1440px] max-w-none -translate-x-1/2 object-cover lg:block lg:h-[980px] lg:w-full"
      />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-[20px] pt-[150px] pb-[20px] lg:px-[40px] lg:pt-[188px] lg:pb-[18px]">
        <div className="flex flex-col items-center gap-[18px] lg:gap-[30px]">
          <HeroBadge>{HERO_DATA.badge}</HeroBadge>

          <h1 className="flex flex-col items-center text-center">
            <span className="font-sans text-[44px] font-semibold leading-[48px] tracking-[-2.2px] text-grey-900 sm:text-[64px] sm:leading-[66px] lg:text-[102.304px] lg:leading-[96.287px] lg:tracking-[-5.1152px]">
              {HERO_DATA.headingPrimary}
            </span>
            <span className="font-serif text-[48px] font-medium italic leading-[50px] tracking-[-0.96px] text-navy-800 sm:text-[70px] sm:leading-[70px] lg:text-[111.331px] lg:leading-[99.296px] lg:tracking-[-2.2266px]">
              {HERO_DATA.headingAccent}
            </span>
          </h1>

          <p className="max-w-[270px] text-center font-sans text-[13px] font-normal leading-[18px] text-grey-800 sm:max-w-[440px] sm:text-[15px] sm:leading-[24px] lg:max-w-[540px] lg:text-[16px] lg:leading-[30px]">
            {HERO_DATA.subheading}
          </p>

          <div className="flex items-center justify-center gap-[8.4px] pt-[14px] lg:hidden">
            <PrimaryPillButton size="heroMobile" href="#final-call">
              {HERO_DATA.primaryCta}
            </PrimaryPillButton>
            <SecondaryOutlineButton size="mobile" href="#our-work">
              {HERO_DATA.secondaryCta}
            </SecondaryOutlineButton>
          </div>

          <div className="hidden items-center justify-center gap-[12px] lg:flex">
            <PrimaryPillButton size="heroDesktop" href="#final-call">
              {HERO_DATA.primaryCta}
            </PrimaryPillButton>
            <SecondaryOutlineButton size="desktop" href="#our-work">
              {HERO_DATA.secondaryCta}
            </SecondaryOutlineButton>
          </div>
        </div>
      </div>

      {/* Mobile Hero Store Arc (12:1573 — concentric 1120px curve + 140x180 cards with top edge gap) */}
      <div className="relative z-10 h-[286px] w-full overflow-hidden lg:hidden">
        <img
          src={heroStoreCurve}
          alt=""
          aria-hidden="true"
          width={2800}
          height={2800}
          className="pointer-events-none absolute top-[18px] left-1/2 size-[1120px] max-w-none -translate-x-1/2"
        />
        {HERO_DATA.arcCards.map((card, index) => {
          const slot = getCardSlot(index, orbit.step, orbit.phase)
          const angleDeg = (slot - 3) * MOBILE_STEP_DEG
          const isSnapping =
            orbit.phase === 'snapped' && slot === CARD_COUNT - 1
          const isHiddenEdge =
            isSnapping ||
            (orbit.phase === 'idle' && slot === CARD_COUNT - 1)
          const isCenter = slot === 3

          return (
            <div
              key={card.id}
              style={{
                transform: `rotate(${angleDeg}deg)`,
                transformOrigin: '70px 538px',
                transition: isSnapping
                  ? 'none'
                  : `transform ${ORBIT_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease`,
                opacity: isHiddenEdge ? 0 : 1,
                zIndex: isCenter ? 10 : 1,
              }}
              className="absolute top-[40px] left-1/2 ml-[-70px] h-[180px] w-[140px] will-change-transform"
            >
              <ArcStoreCard card={card} compact />
            </div>
          )
        })}
      </div>

      {/* Desktop Hero Store Arc (full-bleed anticlockwise circular orbit) */}
      <div className="relative z-10 -mt-[20px] hidden h-[640px] w-full overflow-hidden lg:block">
        <img
          src={heroStoreCurve}
          alt=""
          aria-hidden="true"
          width={2800}
          height={2800}
          className="pointer-events-none absolute top-[120px] left-1/2 size-[2800px] max-w-none -translate-x-1/2"
        />
        {HERO_DATA.arcCards.map((card, index) => {
          const slot = getCardSlot(index, orbit.step, orbit.phase)
          const angleDeg = (slot - 3) * desktopStepDeg
          const isSnapping =
            orbit.phase === 'snapped' && slot === CARD_COUNT - 1
          const isHiddenEdge =
            isSnapping ||
            (orbit.phase === 'idle' && slot === CARD_COUNT - 1)
          const isCenter = slot === 3

          return (
            <div
              key={card.id}
              style={{
                transform: `rotate(${angleDeg}deg)`,
                transformOrigin: 'center 1345px',
                transition: isSnapping
                  ? 'none'
                  : `transform ${ORBIT_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease`,
                opacity: isHiddenEdge ? 0 : 1,
                zIndex: isCenter ? 10 : 1,
              }}
              className="absolute top-[175px] left-1/2 ml-[-80px] h-[203px] w-[160px] will-change-transform xl:ml-[-100px] xl:h-[254px] xl:w-[200px] 2xl:ml-[-110px] 2xl:h-[280px] 2xl:w-[220px]"
            >
              <ArcStoreCard card={card} />
            </div>
          )
        })}
      </div>

      <p className="relative z-20 bg-[#F8F9FD] pt-[4px] pb-[16px] text-center font-sans text-[11px] font-semibold leading-[16px] tracking-[0.75px] uppercase text-[#1A254B] lg:-mt-[96px] lg:bg-transparent lg:pt-0 lg:pb-[48px] lg:text-[16px] lg:tracking-[0.96px] lg:text-navy-800">
        {HERO_DATA.proofLine}
      </p>
    </section>
  )
}