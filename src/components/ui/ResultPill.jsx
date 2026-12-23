export function ResultPill({ children, variant = 'primary', size = 'md' }) {
  const variantClasses = {
    primary: 'bg-navy-800 text-white font-medium',
    soft: 'bg-blue-100 text-navy-800 font-normal',
    pilot: 'bg-blue-100 text-navy-800 font-normal uppercase',
  }

  const sizeClasses = {
    xs: 'px-[7px] py-[2.5px] text-[10px] leading-[13px] tracking-[0.4px]',
    sm: 'px-[10px] py-[4px] text-[11px] leading-[14px] tracking-[0.44px]',
    md: 'px-[18px] py-[10px] text-[14px] leading-[20px]',
    'md-soft': 'px-[18px] py-[10px] text-[13px] leading-[18px]',
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-pill font-sans whitespace-nowrap ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.md}`}
    >
      {children}
    </span>
  )
}

export function HeroBadge({ children }) {
  return (
    <div className="inline-flex shrink-0 items-center gap-[6px] rounded-pill border border-grey-900/8 bg-white/80 py-[5px] pl-[8px] pr-[12px] lg:gap-[10px] lg:py-[8px] lg:pl-[12px] lg:pr-[16px]">
      <span
        aria-hidden="true"
        className="size-[4.5px] shrink-0 rounded-full bg-[#0e1b3c] lg:size-[8px]"
      />
      <span className="font-poppins text-[10px] font-medium leading-[14px] text-grey-800 whitespace-nowrap lg:text-[14px] lg:leading-[20px]">
        {children}
      </span>
    </div>
  )
}
