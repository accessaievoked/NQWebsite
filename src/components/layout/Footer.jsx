import { Link } from 'react-router-dom'
import { BRAND_INFO, FOOTER_LINKS } from '../../data/navigation'

function FooterLink({ item }) {
  const linkClass =
    'font-poppins text-[10px] font-medium leading-[14px] tracking-[0.6px] uppercase text-white whitespace-nowrap transition-opacity duration-150 hover:opacity-75 lg:font-sans lg:text-[12px] lg:font-normal lg:leading-[16px] lg:tracking-[0.72px]'

  return (
    <Link to={item.to} className={linkClass}>
      {item.label}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-navy-800 px-[20px] pt-[40px] lg:px-[40px] lg:pt-[72px]">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-[22px] lg:gap-[96px]">
        <div className="flex w-full items-start justify-between">
          <div className="flex flex-col gap-[4px] lg:gap-[6px]">
            <p className="font-sans text-[18px] font-semibold leading-[24px] tracking-[-0.36px] text-white whitespace-nowrap lg:text-[20px] lg:leading-[26px] lg:tracking-[-0.6px]">
              {BRAND_INFO.name}
            </p>
            <p className="font-sans text-[12px] font-normal leading-[18px] text-white/65 whitespace-nowrap lg:text-[14px] lg:leading-[20px] lg:text-white/75">
              {BRAND_INFO.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-end gap-[8px] lg:flex-row lg:items-start lg:gap-[32px]"
          >
            {FOOTER_LINKS.map((item) => (
              <FooterLink key={item.label} item={item} />
            ))}
          </nav>

          <p className="hidden font-sans text-[14px] font-normal leading-[20px] whitespace-nowrap text-white/75 lg:block">
            {BRAND_INFO.copyright}
          </p>
        </div>

        <p className="font-sans text-[11px] font-normal leading-[16px] text-white/60 lg:hidden">
          {BRAND_INFO.copyright}
        </p>

        <div className="relative h-[42px] w-full overflow-hidden lg:h-[170px]">
          <p
            aria-hidden="true"
            className="font-sans text-[50px] font-semibold leading-[50px] tracking-[-2.5px] whitespace-nowrap text-blue-500 select-none lg:absolute lg:top-0 lg:-left-[8px] lg:font-inter lg:text-[clamp(110px,16.1vw,232px)] lg:leading-none lg:tracking-[-0.06em]"
          >
            {BRAND_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
