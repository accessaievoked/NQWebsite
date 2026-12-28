import { Link } from 'react-router-dom'
import nqLogo from '../../assets/images/logos/nq-logo.png'

export function BrandLogo({ variant = 'desktop', onClick }) {
  const isCompact = variant === 'mobile' || variant === 'drawer'

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Next Quarter"
      className="inline-flex shrink-0 items-center no-underline"
    >
      <img
        src={nqLogo}
        alt="Next Quarter"
        width={312}
        height={312}
        className={
          isCompact
            ? 'size-[36px] rounded-[8px] object-cover'
            : 'size-[40px] rounded-[9px] object-cover'
        }
      />
    </Link>
  )
}
