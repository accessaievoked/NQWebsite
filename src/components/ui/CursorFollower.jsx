import { useEffect, useRef } from 'react'

const LERP_FACTOR = 0.18
const SETTLE_THRESHOLD = 0.12
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, label[for], [tabindex]:not([tabindex="-1"])'

const LIGHT_GLOW =
  '0 0 12px 2px rgba(60, 158, 229, 0.42), 0 0 0 1.5px rgba(8, 26, 92, 0.16)'
const DARK_GLOW =
  '0 0 14px 3px rgba(255, 255, 255, 0.6), 0 0 0 1.5px rgba(255, 255, 255, 0.28)'

function parseRgbaLuminance(bgString) {
  if (!bgString || bgString === 'transparent') return null
  const match = bgString.match(
    /rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)/
  )
  if (!match) return null

  const alpha = match[4] !== undefined ? Number(match[4]) : 1
  if (alpha < 0.35) return null

  const r = Number(match[1])
  const g = Number(match[2])
  const b = Number(match[3])
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

function isDarkSurface(target, clientY, finalCallEl, finalCallRect) {
  if (!(target instanceof Element)) return false

  if (target.closest('footer')) {
    return true
  }

  let current = target

  while (current && current instanceof Element) {
    if (current === finalCallEl) {
      if (finalCallRect && finalCallRect.height > 0) {
        return (clientY - finalCallRect.top) / finalCallRect.height > 0.52
      }
      return false
    }

    const lum = parseRgbaLuminance(window.getComputedStyle(current).backgroundColor)
    if (lum !== null) {
      return lum < 0.45
    }

    current = current.parentElement
  }

  return false
}

export function CursorFollower() {
  const outerRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return undefined

    const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointerMq.matches || reducedMotionMq.matches) {
      return undefined
    }

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let hasMoved = false
    let isVisible = false
    let isHovering = false
    let isDark = false
    let isDisabled = false
    let rafId = 0
    let pendingTarget = null
    let lastCheckedTarget = null
    let lastCheckedInFinalCall = false
    let lastDarkResult = false
    let lastHoverResult = false
    let cachedFinalCallEl = null
    let cachedFinalCallRect = null
    let rectDirty = true

    const markRectDirty = () => {
      rectDirty = true
    }

    const getFinalCallInfo = () => {
      if (!cachedFinalCallEl || !cachedFinalCallEl.isConnected) {
        cachedFinalCallEl = document.getElementById('final-call')
        rectDirty = true
      }
      if (cachedFinalCallEl && rectDirty) {
        cachedFinalCallRect = cachedFinalCallEl.getBoundingClientRect()
        rectDirty = false
      }
      return { el: cachedFinalCallEl, rect: cachedFinalCallRect }
    }

    const syncSurfaceState = () => {
      const target = pendingTarget
      if (!(target instanceof Element)) return

      const inFinalCall = Boolean(target.closest('#final-call'))
      const targetChanged = target !== lastCheckedTarget

      if (targetChanged) {
        lastCheckedTarget = target
        lastHoverResult = Boolean(target.closest(INTERACTIVE_SELECTOR))
      }

      if (targetChanged || inFinalCall !== lastCheckedInFinalCall || inFinalCall) {
        lastCheckedInFinalCall = inFinalCall
        if (inFinalCall) {
          const { el, rect } = getFinalCallInfo()
          lastDarkResult = isDarkSurface(target, targetY, el, rect)
        } else {
          lastDarkResult = isDarkSurface(target, targetY, null, null)
        }
      }

      if (
        !isVisible ||
        lastHoverResult !== isHovering ||
        lastDarkResult !== isDark
      ) {
        isVisible = true
        isHovering = lastHoverResult
        isDark = lastDarkResult
        applyVisualState()
      }
    }

    const applyVisualState = () => {
      if (!isVisible || isDisabled) {
        inner.style.opacity = '0'
        return
      }

      inner.style.opacity = '1'
      inner.style.boxShadow = isDark ? DARK_GLOW : LIGHT_GLOW
      inner.style.transform = isHovering ? 'scale(1.65)' : 'scale(1)'
    }

    const animate = () => {
      syncSurfaceState()

      const dx = targetX - currentX
      const dy = targetY - currentY

      if (
        Math.abs(dx) < SETTLE_THRESHOLD &&
        Math.abs(dy) < SETTLE_THRESHOLD
      ) {
        currentX = targetX
        currentY = targetY
        outer.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
        rafId = 0
        return
      }

      currentX += dx * LERP_FACTOR
      currentY += dy * LERP_FACTOR
      outer.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      rafId = window.requestAnimationFrame(animate)
    }

    const startLoop = () => {
      if (!rafId && !isDisabled) {
        rafId = window.requestAnimationFrame(animate)
      }
    }

    const handlePointerMove = (event) => {
      if (isDisabled || event.pointerType !== 'mouse') return

      targetX = event.clientX
      targetY = event.clientY
      pendingTarget = event.target

      if (!hasMoved) {
        hasMoved = true
        currentX = targetX
        currentY = targetY
        outer.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }

      startLoop()
    }

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') {
        isDisabled = true
        isVisible = false
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
        applyVisualState()
      }
    }

    const handleMouseLeave = () => {
      isVisible = false
      isHovering = false
      applyVisualState()
    }

    const handleEnvironmentChange = () => {
      if (!finePointerMq.matches || reducedMotionMq.matches) {
        isDisabled = true
        isVisible = false
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
        applyVisualState()
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('scroll', markRectDirty, { passive: true })
    window.addEventListener('resize', markRectDirty, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    finePointerMq.addEventListener('change', handleEnvironmentChange)
    reducedMotionMq.addEventListener('change', handleEnvironmentChange)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('scroll', markRectDirty)
      window.removeEventListener('resize', markRectDirty)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      finePointerMq.removeEventListener('change', handleEnvironmentChange)
      reducedMotionMq.removeEventListener('change', handleEnvironmentChange)
    }
  }, [])

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] -mt-[5px] -ml-[5px] will-change-transform"
    >
      <div
        ref={innerRef}
        data-testid="nq-cursor-follower"
        style={{
          opacity: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.01)',
          backdropFilter: 'grayscale(1) invert(1) contrast(14) brightness(1.05)',
          WebkitBackdropFilter:
            'grayscale(1) invert(1) contrast(14) brightness(1.05)',
          boxShadow: LIGHT_GLOW,
          transition:
            'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, box-shadow 200ms ease',
        }}
        className="size-[10px] overflow-hidden rounded-full will-change-transform"
      />
    </div>
  )
}
