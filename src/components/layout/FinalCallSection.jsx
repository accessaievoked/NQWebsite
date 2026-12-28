import { FINAL_CALL_DATA } from '../../data/homepage'
import { CircleCallButton } from '../ui/ActionButtons'

export function FinalCallSection() {
  return (
    <section
      id="final-call"
      className="bg-nq-final-call-mobile flex w-full scroll-mt-[84px] flex-col gap-[24px] px-[20px] pt-[72px] pb-[64px] md:bg-nq-final-call-desktop md:gap-[40px] md:px-[40px] md:pt-[140px] md:pb-[96px] lg:scroll-mt-[100px] lg:pt-[220px]"
    >
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-[24px] md:gap-[64px]">

        <h2 className="max-w-[1240px] font-sans text-[42px] font-medium leading-[44px] tracking-[-1.68px] text-white md:text-[clamp(64px,8.9vw,128px)] md:leading-[0.97] md:tracking-[-0.05em]">
          <span>{FINAL_CALL_DATA.headingPrefix} </span>
          <span className="font-serif text-[46px] font-medium italic leading-[44px] tracking-[-0.46px] text-navy-50 md:text-[clamp(66px,8.9vw,128px)] md:leading-[0.97] md:tracking-[-0.01em]">
            {FINAL_CALL_DATA.headingAccent}
          </span>
        </h2>

        <div className="flex w-full items-center justify-between gap-[14px] md:items-end">
          <div className="flex min-w-0 flex-1 flex-col gap-[10px] text-white md:max-w-[520px] md:gap-[20px]">
            <p className="font-sans text-[14px] font-normal leading-[22px] text-white md:text-[22px] md:leading-[32px]">
              {FINAL_CALL_DATA.subheading}
            </p>
            <p className="font-poppins text-[9px] font-normal leading-[14px] tracking-[0.54px] uppercase text-white/80 md:font-sans md:text-[12px] md:leading-[16px] md:tracking-[0.72px] md:text-white">
              {FINAL_CALL_DATA.replyNote}
            </p>
          </div>

          <CircleCallButton label={FINAL_CALL_DATA.ctaLabel} href="#final-call" />
        </div>
      </div>
    </section>
  )
}
