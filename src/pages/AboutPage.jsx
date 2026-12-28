import heroGlowDesktop from '../assets/illustrations/hero-glow-desktop.svg'
import { SiteLayout } from '../components/layout/SiteLayout'
import { PrimaryPillButton } from '../components/ui/ActionButtons'
import {
  ABOUT_HERO_DATA,
  ABOUT_ROLES,
  ABOUT_STORY_DATA,
} from '../data/aboutPage'

function StoreCollage() {
  return (
    <>
      {/* Mobile Photo Collage (26:3637 — 350x300, non-overlapping 2-col grid) */}
      <div className="relative mx-auto grid w-full max-w-[350px] grid-cols-[15fr_19fr] gap-[10px] lg:hidden">
        {/* Left tall photo (150x230, offset 50px down) */}
        <div
          style={{ animationDelay: '0ms' }}
          className="animate-nq-fade-up mt-[50px] h-[230px] w-full overflow-hidden rounded-[16px] border border-[#081a5c14] bg-white shadow-[0_6px_18px_rgba(8,26,92,0.06)] transition-transform duration-300 active:scale-[0.99]"
        >
          <img
            src={ABOUT_HERO_DATA.collagePhotos[0].image}
            alt={ABOUT_HERO_DATA.collagePhotos[0].name}
            decoding="async"
            className="size-full object-cover"
          />
        </div>

        {/* Right stacked pair (190x140 + 16px gap + 190x140) */}
        <div className="flex flex-col gap-[16px]">
          <div
            style={{ animationDelay: '90ms' }}
            className="animate-nq-fade-up h-[140px] w-full overflow-hidden rounded-[16px] border border-[#081a5c14] bg-white shadow-[0_6px_18px_rgba(8,26,92,0.06)] transition-transform duration-300 active:scale-[0.99]"
          >
            <img
              src={ABOUT_HERO_DATA.collagePhotos[1].image}
              alt={ABOUT_HERO_DATA.collagePhotos[1].name}
              decoding="async"
              className="size-full object-cover"
            />
          </div>
          <div
            style={{ animationDelay: '180ms' }}
            className="animate-nq-fade-up h-[140px] w-full overflow-hidden rounded-[16px] border border-[#081a5c14] bg-white shadow-[0_6px_18px_rgba(8,26,92,0.06)] transition-transform duration-300 active:scale-[0.99]"
          >
            <img
              src={
                ABOUT_HERO_DATA.collagePhotos[2].mobileImage ||
                ABOUT_HERO_DATA.collagePhotos[2].image
              }
              alt={ABOUT_HERO_DATA.collagePhotos[2].name}
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        </div>

        <div
          style={{ animationDelay: '260ms' }}
          className="animate-nq-fade-up absolute bottom-[18px] left-1/2 z-10 inline-flex h-[32px] -translate-x-1/2 items-center gap-[8px] rounded-pill border border-[#081a5c14] bg-white px-[13px] shadow-[0_4px_14px_rgba(8,26,92,0.08)]"
        >
          <span
            aria-hidden="true"
            className="size-[7px] shrink-0 rounded-full bg-[#3C76FF]"
          />
          <span className="font-sans text-[12px] font-medium leading-[16px] whitespace-nowrap text-[#0B1226]">
            {ABOUT_HERO_DATA.captionText}
          </span>
        </div>
      </div>

      {/* Desktop Store Screens Collage */}
      <div className="relative hidden h-[700px] w-[570px] shrink-0 overflow-hidden lg:block">
        {ABOUT_HERO_DATA.collagePhotos.map((photo) => (
          <div
            key={photo.id}
            className={`absolute overflow-hidden border border-[#081a5c14] bg-white ${photo.desktopPos}`}
          >
            <img
              src={photo.image}
              alt={photo.name}
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        ))}

        <div className="absolute bottom-[114px] left-[126px] z-10 inline-flex h-[38px] items-center gap-[8px] rounded-pill border border-[#081a5c14] bg-white px-[14px] shadow-sm">
          <span
            aria-hidden="true"
            className="size-[8px] shrink-0 rounded-full bg-[#3C76FF]"
          />
          <span className="font-sans text-[13px] font-medium leading-[18px] whitespace-nowrap text-[#0B1226]">
            {ABOUT_HERO_DATA.captionText}
          </span>
        </div>
      </div>
    </>
  )
}

function RolesMarquee() {
  const repeated = [
    ...ABOUT_ROLES,
    ...ABOUT_ROLES,
    ...ABOUT_ROLES,
    ...ABOUT_ROLES,
  ]

  return (
    <section
      aria-label="Team roles"
      className="flex h-[60px] w-full items-center overflow-hidden bg-[#071A5E] lg:h-[152px] lg:py-[30px]"
    >
      <div className="animate-nq-marquee flex w-max items-center gap-[28px] whitespace-nowrap hover:[animation-play-state:paused] lg:gap-[64px]">
        {repeated.map((role, index) => {
          const isSerif = index % 2 === 1
          return (
            <span
              key={`${role}-${index}`}
              className={
                isSerif
                  ? 'font-serif text-[22px] font-normal italic leading-[26px] text-[#9CC0FF] lg:text-[38px] lg:leading-[44px]'
                  : 'font-sans text-[20px] font-semibold leading-[26px] tracking-[-0.4px] text-white lg:text-[36px] lg:font-medium lg:leading-[44px] lg:tracking-[-0.72px]'
              }
            >
              {role}
            </span>
          )
        })}
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <SiteLayout>
      {/* 1. Section / Hero */}
      <section className="relative w-full overflow-hidden bg-white">
        {/* Mobile Hero Glow (26:3629 — x:150, y:30, 320x280) */}
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute top-[-185px] right-[-285px] h-[1030px] w-[930px] rounded-full bg-[radial-gradient(ellipse,rgba(143,191,255,0.48)_0%,rgba(220,238,255,0.36)_46%,rgba(255,255,255,0)_76%)] lg:hidden"
        />

        {/* Desktop Hero Glow */}
        <img
          src={heroGlowDesktop}
          alt=""
          aria-hidden="true"
          width={1440}
          height={980}
          className="pointer-events-none absolute top-0 left-1/2 hidden h-[820px] w-full max-w-none -translate-x-1/2 object-cover lg:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-[18px] px-[20px] pt-[112px] pb-[40px] lg:flex-row lg:items-center lg:justify-between lg:gap-[40px] lg:px-[80px] lg:pt-[156px] lg:pb-[67px]">
          <div className="flex w-full max-w-[680px] flex-col items-start gap-[18px] lg:gap-[26px] lg:pb-[40px]">
            <h1 className="animate-nq-fade-up font-sans text-[36px] font-medium leading-[41px] tracking-[-1.2px] text-[#0B1226] lg:text-[64px] lg:leading-[70px] lg:tracking-[-2.2px]">
              <span className="block">{ABOUT_HERO_DATA.headingLine1}</span>
              <span className="block">{ABOUT_HERO_DATA.headingLine2}</span>
              <span className="block font-serif text-[38px] font-normal italic leading-[40px] tracking-[-0.4px] text-[#081A5C] lg:text-[66px] lg:leading-[74px] lg:tracking-[-0.6px]">
                {ABOUT_HERO_DATA.headingHighlight}
              </span>
            </h1>

            <p
              style={{ animationDelay: '70ms' }}
              className="animate-nq-fade-up max-w-[350px] font-sans text-[14px] leading-[24px] text-[#5C667E] lg:max-w-[460px] lg:text-[15.5px] lg:leading-[24px]"
            >
              {ABOUT_HERO_DATA.subheading}
            </p>

            <div
              style={{ animationDelay: '130ms' }}
              className="animate-nq-fade-up"
            >
              <div className="lg:hidden">
                <PrimaryPillButton size="nav" href="#final-call">
                  {ABOUT_HERO_DATA.ctaLabel}
                </PrimaryPillButton>
              </div>
              <div className="hidden lg:block">
                <PrimaryPillButton size="heroDesktop" href="#final-call">
                  {ABOUT_HERO_DATA.ctaLabel}
                </PrimaryPillButton>
              </div>
            </div>
          </div>

          <StoreCollage />
        </div>
      </section>

      {/* 2. Section / Roles Marquee */}
      <RolesMarquee />

      {/* 3. Section / Our Story */}
      <section className="w-full bg-white px-[20px] py-[60px] lg:px-[80px] lg:py-[124px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[26px] lg:flex-row lg:items-center lg:justify-between lg:gap-[64px]">
          {/* Mobile Heading above visual (26:3657 — 350x82, 2 lines) */}
          <h2 className="font-sans text-[35px] font-medium leading-[41px] tracking-[-1.1px] text-[#0B1226] lg:hidden">
            <span>{ABOUT_STORY_DATA.headingPrimary} </span>
            <span className="font-serif text-[37px] font-normal italic leading-[41px] text-[#081A5C]">
              {ABOUT_STORY_DATA.headingAccent}
            </span>
          </h2>

          {/* Mobile Story Visual (26:3658 — 350x240) */}
          <div className="animate-nq-fade-up relative mx-auto h-[240px] w-[350px] max-w-full lg:hidden">
            <div className="ml-[34px] h-[222px] overflow-hidden rounded-[16px] bg-white shadow-[0_8px_24px_rgba(8,26,92,0.06)]">
              <img
                src={ABOUT_STORY_DATA.storyImage}
                alt="Miriyam Store laptop showcase"
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top"
              />
            </div>
            <img
              src={ABOUT_STORY_DATA.analyticsImage}
              alt="Analytics checkout journey revenue leak chart"
              loading="lazy"
              decoding="async"
              className="absolute bottom-0 left-0 h-auto w-[164px] rounded-[10px] shadow-[0_10px_28px_rgba(8,26,92,0.12)]"
            />
          </div>

          {/* Left Story Text + Rows */}
          <div className="flex w-full max-w-[660px] flex-col gap-0 lg:gap-[56px]">
            <h2 className="hidden font-sans text-[52px] font-medium leading-[58px] tracking-[-1.8px] text-[#0B1226] lg:block">
              <span className="block">{ABOUT_STORY_DATA.headingPrimary}</span>
              <span className="block font-serif text-[56px] font-normal italic leading-[62px] text-[#081A5C]">
                {ABOUT_STORY_DATA.headingAccent}
              </span>
            </h2>

            <div className="flex flex-col">
              {ABOUT_STORY_DATA.lines.map((line, index) => (
                <div
                  key={line.id}
                  style={{ animationDelay: `${index * 80}ms` }}
                  className="animate-nq-fade-up flex flex-col gap-[6px] border-t border-[#E5ECF6] py-[18px] transition-colors duration-200 last:border-b lg:flex-row lg:gap-[32px] lg:py-[27px]"
                >
                  <span className="shrink-0 font-sans text-[11px] font-medium leading-[16px] text-[#3B82F6] lg:w-[150px] lg:text-[13px] lg:leading-[22px] lg:text-[#4E82E5]">
                    {line.label}
                  </span>
                  <p className="flex-1 font-sans text-[14px] leading-[21px] text-[#2C3449] lg:text-[15.5px] lg:leading-[24px]">
                    {line.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Story Photos */}
          <div className="relative hidden h-[640px] w-[524px] shrink-0 lg:block">
            <div className="ml-[84px] h-[600px] w-[440px] overflow-hidden rounded-[18px] bg-white">
              <img
                src={ABOUT_STORY_DATA.storyImage}
                alt="Miriyam Store laptop showcase"
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top"
              />
            </div>
            <img
              src={ABOUT_STORY_DATA.analyticsImage}
              alt="Analytics checkout journey revenue leak chart"
              loading="lazy"
              decoding="async"
              className="absolute top-[400px] left-0 h-auto w-[280px]"
            />
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
