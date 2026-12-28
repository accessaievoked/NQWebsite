import { useEffect, useState } from 'react'
import arrowUpRightWhite from '../../assets/icons/arrow-up-right-white.svg'
import { WHY_US_DATA } from '../../data/homepageSections'

// Slow-motion ~3s merge & separate timing
const MERGE_DURATION_MS = 2900
const SEPARATED_PHASE_MS = 4600
const MERGED_PHASE_MS = 6200

const VENN_CIRCLES = [
  {
    id: 'data',
    cx: 227,
    cy: 218,
    sepOffsetX: -101,
    sepOffsetY: -58,
    mergedLabelX: 164,
    mergedLabelY: 186,
    separatedFill: 'rgba(46, 110, 186, 0.44)',
    separatedTitle: WHY_US_DATA.circles[0].separatedTitle,
    mergedTitle: WHY_US_DATA.circles[0].mergedTitle,
    note: WHY_US_DATA.circles[0].note,
  },
  {
    id: 'design',
    cx: 373,
    cy: 218,
    sepOffsetX: 101,
    sepOffsetY: -58,
    mergedLabelX: 436,
    mergedLabelY: 186,
    separatedFill: 'rgba(98, 110, 178, 0.44)',
    separatedTitle: WHY_US_DATA.circles[1].separatedTitle,
    mergedTitle: WHY_US_DATA.circles[1].mergedTitle,
    note: WHY_US_DATA.circles[1].note,
  },
  {
    id: 'build',
    cx: 300,
    cy: 344.44,
    sepOffsetX: 0,
    sepOffsetY: 117,
    mergedLabelX: 300,
    mergedLabelY: 408,
    separatedFill: 'rgba(72, 86, 154, 0.36)',
    separatedTitle: WHY_US_DATA.circles[2].separatedTitle,
    mergedTitle: WHY_US_DATA.circles[2].mergedTitle,
    note: WHY_US_DATA.circles[2].note,
  },
]

const HANDOFF_PILLS = [
  { id: 'h-top', x: 300, y: 160 },
  { id: 'h-left', x: 213, y: 310.7 },
  { id: 'h-right', x: 387, y: 310.7 },
]

// Exact curved Reuleaux intersection for C1(227,218), C2(373,218), C3(300,344.44), R=142
const REULEAUX_PATH =
  'M 231.02 220.32 A 142 142 0 0 1 368.98 220.32 A 142 142 0 0 1 300 339.80 A 142 142 0 0 1 231.02 220.32 Z'

function VennSvg({ isMerged, hoveredId, onHover, onToggle }) {
  const isAnyHovered = hoveredId !== null
  const isCenterHovered = hoveredId === 'center'

  return (
    <svg
      viewBox="-44 -20 688 648"
      className="h-auto w-full max-w-[340px] select-none sm:max-w-[460px] lg:max-w-[590px]"
      role="img"
      aria-label="Diagram showing A data agency, A design studio, and A Shopify developer converging into Next Quarter"
      onMouseLeave={() => onHover(null)}
    >
      <defs>
        <radialGradient id="nq-venn-rest" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#8DB8FF" stopOpacity="0.02" />
          <stop offset="68%" stopColor="#8DB8FF" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#DCE7FF" stopOpacity="0.24" />
        </radialGradient>

        <radialGradient id="nq-venn-active" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#3C9EE5" stopOpacity="0.16" />
          <stop offset="65%" stopColor="#62AEF5" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#E8F5FF" stopOpacity="0.48" />
        </radialGradient>

        <linearGradient
          id="nq-venn-center-fill"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#34A3F0" />
          <stop offset="100%" stopColor="#1B82D8" />
        </linearGradient>

        <filter id="nq-venn-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="10"
            floodColor="#3C9EE5"
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      {/* 3 Animated Venn Circles: Separate <-> Merged */}
      {VENN_CIRCLES.map((circle) => {
        const isActive = hoveredId === circle.id || (isMerged && isCenterHovered)
        const isDimmed = isAnyHovered && !isActive

        const translateX = isMerged ? 0 : circle.sepOffsetX
        const translateY = isMerged ? 0 : circle.sepOffsetY

        return (
          <g
            key={circle.id}
            style={{
              transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
              transition: `transform ${MERGE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
            className="motion-reduce:transition-none"
          >
            {/* Inner group handles independent hover scale & glow without fighting merge translation */}
            <g
              data-venn-circle={circle.id}
              data-active={isActive ? 'true' : 'false'}
              onMouseEnter={() => onHover(circle.id)}
              onClick={() => onToggle(circle.id)}
              className="cursor-pointer motion-reduce:transition-none"
              style={{
                transformOrigin: `${circle.cx}px ${circle.cy}px`,
                transform:
                  hoveredId === circle.id
                    ? 'scale(1.045)'
                    : isMerged && isCenterHovered
                      ? 'scale(1.02)'
                      : 'scale(1)',
                opacity: isDimmed ? 0.62 : 1,
                transition:
                  'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease',
              }}
            >
              {/* Expanding hover ripple ring */}
              <circle
                cx={circle.cx}
                cy={circle.cy}
                r={hoveredId === circle.id ? 150 : 142}
                fill="none"
                stroke="#7CC4FA"
                strokeWidth="1.2"
                opacity={hoveredId === circle.id ? 0.45 : 0}
                style={{
                  transition: 'all 380ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              {/* Separated fill + dashed ring (dissolves slowly into merged style) */}
              <circle
                cx={circle.cx}
                cy={circle.cy}
                r="142"
                fill={circle.separatedFill}
                stroke={isActive ? '#FFFFFF' : '#DCE7FF'}
                strokeWidth={hoveredId === circle.id ? 1.8 : 1.25}
                strokeDasharray="5 5"
                opacity={isMerged ? 0 : 1}
                filter={hoveredId === circle.id ? 'url(#nq-venn-glow)' : undefined}
                style={{
                  transition: `opacity ${MERGE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), stroke 260ms ease`,
                }}
              />

              {/* Merged frosted radial glass circle (fades in smoothly over 2.9s) */}
              <circle
                cx={circle.cx}
                cy={circle.cy}
                r="142"
                fill={isActive ? 'url(#nq-venn-active)' : 'url(#nq-venn-rest)'}
                stroke={isActive ? '#FFFFFF' : '#B8CEFF'}
                strokeOpacity={isActive ? 0.95 : 0.65}
                strokeWidth={isActive ? 1.8 : 1.15}
                opacity={isMerged ? 1 : 0}
                filter={hoveredId === circle.id ? 'url(#nq-venn-glow)' : undefined}
                style={{
                  transition: `opacity ${MERGE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), stroke 260ms ease`,
                }}
              />

              {/* Separated Label (centered inside circle) */}
              <g
                style={{
                  opacity: isMerged ? 0 : 1,
                  transition: `opacity ${Math.round(MERGE_DURATION_MS * 0.6)}ms ease`,
                }}
              >
                <text
                  x={circle.cx}
                  y={circle.cy - 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '16px',
                    fontWeight: 500,
                    letterSpacing: '-0.3px',
                  }}
                >
                  {circle.separatedTitle}
                </text>
                <text
                  x={circle.cx}
                  y={circle.cy + 16}
                  textAnchor="middle"
                  fill="#C9DBFF"
                  opacity={isActive ? 1 : 0.78}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11.5px',
                    fontWeight: 400,
                  }}
                >
                  {circle.note}
                </text>
              </g>

              {/* Merged Label (crescent-positioned inside overlapping Venn) */}
              <g
                style={{
                  opacity: isMerged ? 1 : 0,
                  transition: `opacity ${Math.round(MERGE_DURATION_MS * 0.7)}ms ease ${isMerged ? '500ms' : '0ms'}`,
                }}
              >
                <text
                  x={circle.mergedLabelX}
                  y={circle.mergedLabelY}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '17px',
                    fontWeight: 500,
                    letterSpacing: '-0.32px',
                  }}
                >
                  {circle.mergedTitle}
                </text>
                <text
                  x={circle.mergedLabelX}
                  y={circle.mergedLabelY + 21}
                  textAnchor="middle"
                  fill="#C9DBFF"
                  opacity={isActive ? 1 : 0.78}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11.5px',
                    fontWeight: 400,
                  }}
                >
                  {circle.note}
                </text>
              </g>
            </g>
          </g>
        )
      })}

      {/* 3 "Handoff" Badges rendered above separated circles in the 64px open gaps */}
      <g
        style={{
          opacity: isMerged ? 0 : 1,
          transform: isMerged ? 'scale(0.82)' : 'scale(1)',
          transformOrigin: '300px 260px',
          transition: `opacity ${Math.round(MERGE_DURATION_MS * 0.55)}ms ease, transform ${MERGE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          pointerEvents: 'none',
        }}
      >
        {HANDOFF_PILLS.map((pill) => (
          <g key={pill.id} transform={`translate(${pill.x}, ${pill.y})`}>
            <rect
              x="-28"
              y="-12"
              width="56"
              height="24"
              rx="12"
              fill="#081A5C"
              stroke="rgba(220, 231, 255, 0.65)"
              strokeWidth="1.15"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#EAF3FF"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 500,
              }}
            >
              {WHY_US_DATA.handoffLabel}
            </text>
          </g>
        ))}
      </g>

      {/* Exact Curved 3-Circle Reuleaux Intersection (blooms in as circles merge) */}
      <g
        data-venn-circle="center"
        data-active={isMerged && isCenterHovered ? 'true' : 'false'}
        onMouseEnter={() => isMerged && onHover('center')}
        onClick={() => isMerged && onToggle('center')}
        className={isMerged ? 'cursor-pointer motion-reduce:transition-none' : 'pointer-events-none'}
        style={{
          transformOrigin: '300px 260px',
          opacity: isMerged ? 1 : 0,
          transform: isMerged
            ? isCenterHovered
              ? 'scale(1.07)'
              : 'scale(1)'
            : 'scale(0.82)',
          transition: `opacity ${Math.round(MERGE_DURATION_MS * 0.7)}ms ease ${isMerged ? '750ms' : '0ms'}, transform ${MERGE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        }}
      >
        <path
          d={REULEAUX_PATH}
          fill="url(#nq-venn-center-fill)"
          stroke="#DCEEFF"
          strokeWidth={isCenterHovered ? 2 : 1.3}
          filter={isCenterHovered ? 'url(#nq-venn-glow)' : undefined}
        />
        <text
          x="300"
          y="246"
          textAnchor="middle"
          fill="#E8F5FF"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 400,
          }}
        >
          {WHY_US_DATA.centerEyebrow}
        </text>
        <text
          x="300"
          y="264"
          textAnchor="middle"
          fill="#FFFFFF"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13.5px',
            fontWeight: 600,
            letterSpacing: '-0.25px',
          }}
        >
          {WHY_US_DATA.centerTitle}
        </text>
      </g>
    </svg>
  )
}

function StageStatusBadge({ isMerged, onToggle, className = '', testId }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      data-testid={testId}
      className={`relative inline-grid cursor-pointer place-items-center overflow-hidden rounded-pill font-sans font-medium leading-[16px] motion-reduce:transition-none ${
        isMerged ? 'bg-[#2596E8] text-white' : 'bg-[#1B2F73] text-[#C9DBFF]'
      } ${className}`}
      style={{
        transition: `background-color ${MERGE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), color ${MERGE_DURATION_MS}ms ease`,
      }}
    >
      <span
        className="col-start-1 row-start-1 whitespace-nowrap"
        style={{
          opacity: isMerged ? 0 : 1,
          transform: isMerged ? 'translateY(-6px)' : 'translateY(0)',
          transition: `opacity ${Math.round(MERGE_DURATION_MS * 0.7)}ms ease, transform ${Math.round(MERGE_DURATION_MS * 0.7)}ms ease`,
        }}
      >
        {WHY_US_DATA.separatedBadge}
      </span>
      <span
        className="col-start-1 row-start-1 whitespace-nowrap"
        style={{
          opacity: isMerged ? 1 : 0,
          transform: isMerged ? 'translateY(0)' : 'translateY(6px)',
          transition: `opacity ${Math.round(MERGE_DURATION_MS * 0.7)}ms ease, transform ${Math.round(MERGE_DURATION_MS * 0.7)}ms ease`,
        }}
      >
        {WHY_US_DATA.mergedBadge}
      </span>
    </button>
  )
}

export function WhyUsSection() {
  const [isMerged, setIsMerged] = useState(true)
  const [hoveredId, setHoveredId] = useState(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) {
      return undefined
    }

    let timeoutId = 0
    let isDisposed = false

    const scheduleFlip = (currentMerged) => {
      window.clearTimeout(timeoutId)
      if (isDisposed || document.hidden || mediaQuery.matches) return

      const delay = currentMerged ? MERGED_PHASE_MS : SEPARATED_PHASE_MS
      timeoutId = window.setTimeout(() => {
        setIsMerged((prev) => {
          const next = !prev
          scheduleFlip(next)
          return next
        })
      }, delay)
    }

    scheduleFlip(isMerged)

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.clearTimeout(timeoutId)
      } else {
        setIsMerged((current) => {
          scheduleFlip(current)
          return current
        })
      }
    }

    const handleMotionPreferenceChange = (event) => {
      if (event.matches) {
        window.clearTimeout(timeoutId)
        setIsMerged(true)
      } else {
        setIsMerged(false)
        scheduleFlip(false)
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

  const handleToggle = (id) => {
    setHoveredId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="why-us"
      data-why-stage={isMerged ? 'merged' : 'separated'}
      aria-label="Why Next Quarter"
      className="w-full bg-white px-[12px] py-[13px] lg:px-[80px] lg:pt-[39px] lg:pb-0"
    >
      <div className="relative mx-auto flex w-full max-w-[1280px] flex-col items-center overflow-hidden rounded-[36px] bg-[#061347] px-[20px] pt-[75px] pb-[52px] lg:min-h-[760px] lg:flex-row lg:items-center lg:justify-between lg:gap-[48px] lg:rounded-[32px] lg:px-[64px] lg:py-[56px]">
        {/* Ambient Navy / Cobalt Glow Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[230px] -right-[210px] hidden h-[680px] w-[840px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(28,91,224,0.62)_0%,rgba(28,91,224,0.28)_48%,rgba(28,91,224,0)_74%)] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-260px] left-[-220px] h-[580px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(36,131,223,0.62)_0%,rgba(36,131,223,0.28)_48%,rgba(36,131,223,0)_74%)] lg:bg-[radial-gradient(ellipse_at_center,rgba(10,37,117,0.78)_0%,rgba(10,37,117,0.38)_48%,rgba(10,37,117,0)_74%)]"
        />

        {/* Mobile Top Heading Group + Status Pill (281:413 + 279:402 — above Venn on <lg) */}
        <div className="relative z-10 flex w-full max-w-[330px] flex-col items-center gap-[18px] lg:hidden">
          <h2 className="flex flex-col items-center text-center leading-[1.06]">
            <span className="font-sans text-[clamp(22px,7.4vw,28px)] font-medium leading-[34px] tracking-[-1.12px] whitespace-nowrap text-white">
              {WHY_US_DATA.headingLine1}{' '}
              {WHY_US_DATA.headingLine2.replace(' build.', '')}
            </span>
            <span className="font-serif text-[clamp(21px,6.9vw,26px)] font-normal italic leading-[32px] tracking-[-0.26px] text-[#DCE7FF]">
              {WHY_US_DATA.headingAccent}
            </span>
          </h2>

          <StageStatusBadge
            isMerged={isMerged}
            onToggle={() => setIsMerged((prev) => !prev)}
            className="mx-auto h-[30px] px-[14px] text-[11.5px]"
          />
        </div>

        {/* Left Column: Animated Separated -> Merged Venn SVG */}
        <div className="relative z-10 mt-[8px] flex w-[calc(100%+24px)] justify-center lg:mt-0 lg:w-[56%]">
          <VennSvg
            isMerged={isMerged}
            hoveredId={hoveredId}
            onHover={setHoveredId}
            onToggle={handleToggle}
          />
        </div>

        {/* Mobile Bottom CTA Pill (279:404 — centered below Venn) */}
        <div className="relative z-10 mt-[14px] flex justify-center lg:hidden">
          <a
            href="#final-call"
            className="group inline-flex items-center gap-[12px] rounded-pill bg-white py-[5.5px] pr-[5.5px] pl-[19px] shadow-sm transition-colors duration-200 hover:bg-blue-50"
          >
            <span className="font-sans text-[13.5px] font-medium leading-[18px] whitespace-nowrap text-grey-900">
              {WHY_US_DATA.ctaLabel}
            </span>
            <span className="flex size-[31.5px] shrink-0 items-center justify-center rounded-full bg-[#061347] transition-transform duration-200 group-hover:scale-105">
              <img
                src={arrowUpRightWhite}
                alt=""
                width={11}
                height={11}
                className="size-[11px]"
              />
            </span>
          </a>
        </div>

        {/* Desktop Right Column: Copy + Animated Stage Badge + Book a call CTA */}
        <div className="relative z-10 hidden w-full max-w-[460px] flex-col items-start gap-[24px] lg:flex lg:w-[44%]">
          <h2 className="flex flex-col leading-[1.06]">
            <span className="font-sans text-[34px] font-medium tracking-[-1.36px] text-white sm:text-[42px] lg:text-[48px] lg:tracking-[-1.92px]">
              {WHY_US_DATA.headingLine1}
            </span>
            <span className="font-sans text-[34px] font-medium tracking-[-1.36px] text-white sm:text-[42px] lg:text-[48px] lg:tracking-[-1.92px]">
              {WHY_US_DATA.headingLine2}
            </span>
            <span className="font-serif text-[36px] font-normal italic leading-[1.1] tracking-[-0.36px] text-[#DCE7FF] sm:text-[44px] lg:whitespace-nowrap lg:text-[50px] lg:tracking-[-0.5px]">
              {WHY_US_DATA.headingAccent}
            </span>
          </h2>

          <p className="max-w-[410px] font-sans text-[14px] font-normal leading-[22px] text-white/75 lg:text-[15px] lg:leading-[24px]">
            {WHY_US_DATA.body}
          </p>

          {/* Animated Status Pill Badge: crossfades & morphs in slow motion */}
          <StageStatusBadge
            isMerged={isMerged}
            onToggle={() => setIsMerged((prev) => !prev)}
            testId="why-stage-badge"
            className="h-[34px] px-[16px] text-[12px]"
          />

          <a
            href="#final-call"
            className="group mt-[4px] inline-flex items-center gap-[14px] rounded-pill bg-white py-[6px] pr-[6px] pl-[22px] shadow-sm transition-colors duration-200 hover:bg-blue-50"
          >
            <span className="font-sans text-[14px] font-medium leading-[20px] whitespace-nowrap text-grey-900 lg:text-[15px]">
              {WHY_US_DATA.ctaLabel}
            </span>
            <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#061347] transition-transform duration-200 group-hover:scale-105">
              <img
                src={arrowUpRightWhite}
                alt=""
                width={13}
                height={13}
                className="size-[13px] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
