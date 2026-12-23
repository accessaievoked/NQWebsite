import { Link, useLocation } from 'react-router-dom'
import menuIcon from '../../assets/icons/menu.svg'
import { NAV_LINKS } from '../../data/navigation'
import { PrimaryPillButton } from '../ui/ActionButtons'
import { BrandLogo } from '../ui/BrandLogo'

function NavAnchor({ item, isActive }) {
  const linkClass = `font-sans text-[15px] leading-[20px] whitespace-nowrap transition-colors duration-150 hover:text-navy-800 ${
    isActive
      ? 'font-medium text-navy-800'
      : 'font-normal text-[#040d34cc]'
  }`

  return (
    <Link to={item.to} className={linkClass}>
      {item.label}
    </Link>
  )
}

function scrollToPageCta() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const target =
    document.getElementById('final-call') ||
    document.getElementById('get-plugins')
  target?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
}

export function Navbar({ onOpenMenu }) {
  const { pathname } = useLocation()

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-[16px] pt-[14px] lg:px-[40px] lg:pt-[20px]">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[1360px] items-center justify-between rounded-pill border border-[#0b123014] bg-[#ffffffd9] py-[7px] pr-[7px] pl-[19px] backdrop-blur-md lg:bg-[#ffffffa6] lg:py-[9px] lg:pr-[9px] lg:pl-[27px]"
      >
        <div className="lg:hidden">
          <BrandLogo variant="mobile" />
        </div>
        <div className="hidden lg:block">
          <BrandLogo variant="desktop" />
        </div>

        <div className="hidden items-center gap-[36px] lg:flex">
          {NAV_LINKS.map((item) => (
            <NavAnchor
              key={item.label}
              item={item}
              isActive={!item.to.startsWith('/#') && pathname === item.to}
            />
          ))}
        </div>

        <div className="hidden lg:block">
          <PrimaryPillButton size="nav" onClick={scrollToPageCta}>
            Book a call
          </PrimaryPillButton>
        </div>

        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          className="flex size-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-navy-800 transition-colors duration-200 hover:bg-navy-900 lg:hidden"
        >
          <img src={menuIcon} alt="" width={18} height={18} className="size-[18px]" />
        </button>
      </nav>
    </header>
  )
}
