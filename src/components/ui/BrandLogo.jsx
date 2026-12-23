import { Link } from 'react-router-dom'

export function BrandLogo({ variant = 'desktop', onClick }) {
  const isCompact = variant === 'mobile' || variant === 'drawer'

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-[6px] no-underline"
    >
      <span
        className={
          isCompact
            ? 'font-sans text-[17px] font-semibold leading-[22px] tracking-[-0.34px] text-grey-900 whitespace-nowrap'
            : 'font-inter text-[20px] font-semibold leading-[24px] tracking-[-0.6px] text-grey-900 whitespace-nowrap'
        }
      >
        Next Quarter
      </span>
      <span
        aria-hidden="true"
        className={
          isCompact
            ? 'size-[7px] shrink-0 rounded-[4px] bg-navy-800'
            : 'size-[9px] shrink-0 rounded-[5px] border border-navy-800/50 bg-navy-500'
        }
      />
    </Link>
  )
}
