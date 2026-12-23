import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import arrowUpRightMenu from '../../assets/icons/arrow-up-right-menu.svg'
import closeIcon from '../../assets/icons/close.svg'
import sideMenuGlow from '../../assets/illustrations/side-menu-glow.svg'
import { NAV_LINKS } from '../../data/navigation'
import { PrimaryPillButton } from '../ui/ActionButtons'
import { BrandLogo } from '../ui/BrandLogo'

export function MobileSideMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition-opacity duration-300 lg:hidden ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#040d34]/20 backdrop-blur-[2px]"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`relative ml-auto flex h-full w-[334px] max-w-[calc(100vw-24px)] flex-col justify-between overflow-hidden rounded-l-[28px] bg-white pt-[22px] pr-[22px] pb-[28px] pl-[26px] shadow-drawer transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <img
          src={sideMenuGlow}
          alt=""
          aria-hidden="true"
          width={520}
          height={480}
          className="pointer-events-none absolute top-[450px] left-[10px] h-[480px] w-[520px] max-w-none opacity-90"
        />

        <div className="relative z-10 flex w-full flex-col gap-[34px]">
          <div className="flex w-full items-center justify-between">
            <BrandLogo variant="drawer" onClick={onClose} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0b12301a] bg-white transition-colors duration-150 hover:bg-blue-50"
            >
              <img src={closeIcon} alt="" width={18} height={18} className="size-[18px]" />
            </button>
          </div>

          <nav aria-label="Drawer links" className="flex w-full flex-col">
            {NAV_LINKS.map((item, idx) => {
              const rowClass = `flex w-full items-center justify-between border-b border-[#0b12301a] py-[14px] pr-[2px] transition-colors duration-150 hover:bg-blue-50/40 ${
                idx === 0 ? 'border-t' : ''
              }`
              const inner = (
                <>
                  <span className="font-sans text-[26px] font-semibold leading-[32px] tracking-[-0.78px] whitespace-nowrap text-grey-900">
                    {item.label}
                  </span>
                  <img
                    src={arrowUpRightMenu}
                    alt=""
                    width={14}
                    height={14}
                    className="size-[14px] shrink-0"
                  />
                </>
              )

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={onClose}
                  className={rowClass}
                >
                  {inner}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="relative z-10 w-full">
          <PrimaryPillButton
            size="drawer"
            onClick={() => {
              onClose()
              const prefersReduced = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
              ).matches
              const target =
                document.getElementById('final-call') ||
                document.getElementById('get-plugins')
              target?.scrollIntoView({
                behavior: prefersReduced ? 'auto' : 'smooth',
              })
            }}
          >
            Book a call
          </PrimaryPillButton>
        </div>
      </aside>
    </div>
  )
}
