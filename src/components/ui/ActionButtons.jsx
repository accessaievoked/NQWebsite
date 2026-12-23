import { Link } from 'react-router-dom'
import arrowUpRightDark from '../../assets/icons/arrow-up-right-dark.svg'
import arrowUpRightNavy from '../../assets/icons/arrow-up-right-navy.svg'
import arrowUpRightWhiteMobile from '../../assets/icons/arrow-up-right-white-mobile.svg'
import arrowUpRightWhite from '../../assets/icons/arrow-up-right-white.svg'

const PILL_VARIANTS = {
  nav: {
    button: 'gap-[14px] py-[6px] pl-[20px] pr-[6px]',
    text: 'text-[15px] leading-[20px]',
    circle: 'size-[34px] rounded-[17px]',
  },
  heroDesktop: {
    button: 'gap-[14px] py-[8px] pl-[26px] pr-[8px]',
    text: 'text-[17px] leading-[24px]',
    circle: 'size-[44px] rounded-[22px]',
  },
  heroMobile: {
    button: 'gap-[8px] py-[5px] pl-[20px] pr-[5px]',
    text: 'text-[13px] leading-[17px]',
    circle: 'size-[30.24px] rounded-full',
  },
  drawer: {
    button: 'w-full justify-between py-[6px] pl-[20px] pr-[6px]',
    text: 'text-[16px] leading-[22px]',
    circle: 'size-[44px] rounded-[22px]',
  },
}

export function PrimaryPillButton({
  children = 'Book a call',
  size = 'nav',
  href = '#final-call',
  onClick,
  className = '',
}) {
  const styles = PILL_VARIANTS[size] || PILL_VARIANTS.nav

  const content = (
    <>
      <span
        className={`font-sans font-medium whitespace-nowrap text-white ${styles.text}`}
      >
        {children}
      </span>
      <span
        className={`flex shrink-0 items-center justify-center bg-white transition-transform duration-200 group-hover:scale-105 ${styles.circle}`}
      >
        <img
          src={arrowUpRightNavy}
          alt=""
          width={14}
          height={14}
          className={size === 'heroMobile' ? 'size-[11px]' : 'size-[14px]'}
        />
      </span>
    </>
  )

  const baseClass = `group inline-flex shrink-0 cursor-pointer items-center rounded-pill bg-navy-800 transition-colors duration-200 hover:bg-navy-900 ${styles.button} ${className}`

  if (href && !onClick) {
    if (href.startsWith('/')) {
      return (
        <Link to={href} className={baseClass}>
          {content}
        </Link>
      )
    }

    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  )
}

export function SecondaryOutlineButton({
  children = 'See our work',
  size = 'desktop',
  href = '#our-work',
  onClick,
  className = '',
}) {
  const isMobile = size === 'mobile'
  const sizeClass = isMobile
    ? 'gap-[8px] px-[20px] py-[11px] text-[13px] leading-[17px]'
    : 'gap-[10px] py-[20px] pl-[30px] pr-[28px] text-[17px] leading-[24px]'

  const content = (
    <>
      <span className="font-sans font-medium whitespace-nowrap text-grey-900">
        {children}
      </span>
      <img
        src={arrowUpRightDark}
        alt=""
        width={14}
        height={14}
        className={`shrink-0 transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px] ${
          isMobile ? 'size-[11px]' : 'size-[14px]'
        }`}
      />
    </>
  )

  const baseClass = `group inline-flex shrink-0 cursor-pointer items-center rounded-pill border border-grey-900/85 bg-transparent transition-colors duration-200 hover:bg-grey-900/5 ${sizeClass} ${className}`

  if (href && !onClick) {
    if (href.startsWith('/')) {
      return (
        <Link to={href} className={baseClass}>
          {content}
        </Link>
      )
    }

    return (
      <a href={href} className={baseClass}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  )
}

export function CircleCallButton({
  label = 'Book a call',
  href = '#final-call',
  onClick,
}) {
  const baseClass =
    'group inline-flex shrink-0 cursor-pointer flex-col items-center justify-center rounded-full bg-navy-800 text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-navy-900 size-[108px] gap-[4px] md:size-[220px] md:gap-[10px]'

  const inner = (
    <>
      <span className="font-sans text-[14px] font-medium leading-[18px] whitespace-nowrap md:text-[24px] md:leading-[30px] md:tracking-[-0.48px]">
        {label}
      </span>
      <img
        src={arrowUpRightWhiteMobile}
        alt=""
        width={14}
        height={14}
        className="size-[14px] md:hidden"
      />
      <img
        src={arrowUpRightWhite}
        alt=""
        width={22}
        height={22}
        className="hidden size-[22px] md:block"
      />
    </>
  )

  if (href && !onClick) {
    return (
      <a href={href} className={baseClass}>
        {inner}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {inner}
    </button>
  )
}
