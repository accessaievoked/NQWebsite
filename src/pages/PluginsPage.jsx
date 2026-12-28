import { useState } from 'react'
import { Link } from 'react-router-dom'
import arrowUpRightWhite from '../assets/icons/arrow-up-right-white.svg'
import heroGlowDesktop from '../assets/illustrations/hero-glow-desktop.svg'
import { SiteLayout } from '../components/layout/SiteLayout'
import { PrimaryPillButton } from '../components/ui/ActionButtons'
import {
  GET_PLUGINS_CTA,
  PLUGINS_COLLECTION,
  PLUGINS_HERO_DATA,
} from '../data/pluginsPage'

function PluginTag({ children }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-pill border border-[#bfd9ff] bg-[#dceeff] px-[10px] py-[4px] font-sans text-[11px] font-medium leading-[14px] whitespace-nowrap text-navy-800">
      {children}
    </span>
  )
}

function StarRow({ count = 5, size = 'sm' }) {
  const starSize = size === 'xs' ? 'size-[11px]' : 'size-[13px]'
  return (
    <span
      aria-label={`${count} out of 5 stars`}
      className="inline-flex items-center gap-[2px] text-[#2F6FED]"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <svg
          key={idx}
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
          className={starSize}
        >
          <path d="M8 1.2l1.97 4 4.41.64-3.19 3.11.75 4.39L8 11.27l-3.94 2.07.75-4.39-3.19-3.11 4.41-.64L8 1.2z" />
        </svg>
      ))}
    </span>
  )
}

function BellIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className="size-[16px]"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 7a5 5 0 00-10 0c0 4.5-2 6-2 6h14s-2-1.5-2-6zM8.5 16a1.7 1.7 0 003 0"
      />
    </svg>
  )
}

function CoinIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className="size-[12px]"
    >
      <path d="M10 2.5l1.6 3.5 3.8.5-2.8 2.7.7 3.8L10 11.2 6.7 13l.7-3.8L4.6 6.5l3.8-.5L10 2.5z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      aria-hidden="true"
      className="size-[12px]"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  )
}

function ProductPageMock() {
  const [selectedSize, setSelectedSize] = useState('M')
  const { productMock } = PLUGINS_HERO_DATA
  const currentIsSoldOut = selectedSize === 'XL'

  return (
    <>
      {/* Mobile Store Mockup (26:4270 / 26:4271 — 350px card inside 390px) */}
      <div className="animate-nq-fade-up mx-auto w-full max-w-[350px] overflow-hidden rounded-[20px] border border-[#dce6f7] bg-white shadow-[0_18px_46px_rgba(8,26,92,0.08)] lg:hidden">
        <div className="flex h-[38px] items-center gap-[10px] border-b border-[#ebf0f8] bg-[#f8faff] px-[14px]">
          <div className="flex items-center gap-[5px]">
            <span className="size-[6px] rounded-full bg-[#c9d6ef]" />
            <span className="size-[6px] rounded-full bg-[#dbe4f6]" />
            <span className="size-[6px] rounded-full bg-[#e6edfa]" />
          </div>
          <div className="truncate rounded-pill border border-[#e3ebf8] bg-white px-[10px] py-[2px] font-sans text-[10px] text-[#6b7280]">
            {productMock.addressText}
          </div>
        </div>

        <div className="h-[200px] w-full overflow-hidden bg-[#f4f6fa]">
          <img
            src={productMock.heroImage}
            alt={productMock.productName}
            decoding="async"
            className="size-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col gap-[10px] px-[16px] pt-[14px] pb-[16px]">
          <h2 className="font-sans text-[18px] font-semibold leading-[22px] tracking-[-0.36px] text-[#0B1226]">
            {productMock.productName}
          </h2>

          <div className="flex flex-wrap items-center gap-[8px]">
            <StarRow size="xs" />
            <span className="font-sans text-[11px] font-medium text-[#475569]">
              {productMock.mobileRatingText}
            </span>
            <PluginTag>NQ Review</PluginTag>
          </div>

          <p className="font-inter text-[16px] font-semibold leading-[20px] text-[#0B1226]">
            {productMock.price}
          </p>

          <div className="flex items-center gap-[6px]">
            {productMock.sizes.map((size) => {
              const isSelected = selectedSize === size.label
              return (
                <button
                  key={size.label}
                  type="button"
                  onClick={() => setSelectedSize(size.label)}
                  className={`flex h-[30px] w-[40px] cursor-pointer items-center justify-center rounded-[8px] border font-sans text-[12px] font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'border-[1.5px] border-navy-800 bg-white text-navy-800'
                      : size.soldOut
                        ? 'border-[#b9d6fc] bg-[#ebf3ff] text-[#2F6FED]'
                        : 'border-[#dce4f0] bg-white text-[#1f2937]'
                  }`}
                >
                  {size.label}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-[8px] pt-[2px]">
            <button
              type="button"
              onClick={() => setSelectedSize('XL')}
              className="h-[34px] cursor-pointer rounded-pill border border-navy-800 bg-white px-[14px] font-sans text-[11px] font-medium text-navy-800 transition-colors duration-200 active:scale-[0.98]"
            >
              Notify me when XL is back
            </button>
            <PluginTag>NQ Notify Me</PluginTag>
          </div>

          <div className="flex items-center justify-between gap-[8px] rounded-[10px] bg-[#eef5ff] px-[10px] py-[8px]">
            <div className="flex items-center gap-[8px]">
              <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#2F6FED] text-white">
                <CoinIcon />
              </span>
              <span className="font-sans text-[11px] font-medium text-[#1e293b]">
                {productMock.pointsText}
              </span>
            </div>
            <PluginTag>NQ Loyalty</PluginTag>
          </div>
        </div>
      </div>

      {/* Desktop Store Mockup (12:2458, w-780px card extending smoothly to right edge) */}
      <div className="hidden w-[780px] overflow-hidden rounded-[24px] border border-[#dce6f7] bg-white shadow-[0_24px_60px_rgba(8,26,92,0.08)] lg:block">
        {/* Browser Bar */}
        <div className="flex h-[56px] items-center gap-[12px] border-b border-[#ebf0f8] bg-[#f8faff] px-[20px]">
          <div className="flex items-center gap-[8px]">
            <span className="size-[10px] rounded-full bg-[#d3dff5]" />
            <span className="size-[10px] rounded-full bg-[#dfe8f8]" />
            <span className="size-[10px] rounded-full bg-[#e8effb]" />
          </div>
          <div className="rounded-pill border border-[#e3ebf8] bg-white px-[16px] py-[5px] font-sans text-[12px] leading-[16px] text-[#64748b]">
            {productMock.addressText}
          </div>
        </div>

        {/* Product Page Body */}
        <div className="grid grid-cols-[300px_394px] gap-[28px] p-[28px]">
          {/* Left Product Image + Judge.me Review Snippet */}
          <div className="flex flex-col gap-[14px]">
            <div className="h-[360px] w-[300px] overflow-hidden rounded-[16px] bg-[#f4f6fa]">
              <img
                src={productMock.heroImage}
                alt={productMock.productName}
                decoding="async"
                className="size-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between gap-[10px] rounded-[16px] bg-[#eef5ff] p-[14px]">
              <StarRow />
              <p className="font-sans text-[13px] leading-[18px] text-[#1e293b]">
                {productMock.reviewQuote}
              </p>
              <div className="flex items-center justify-between gap-[8px]">
                <span className="font-sans text-[12px] text-[#64748b]">
                  {productMock.reviewAuthor}
                </span>
                <PluginTag>NQ Judgeme</PluginTag>
              </div>
            </div>
          </div>

          {/* Right Product Info */}
          <div className="flex flex-col items-start gap-[12px]">
            <span className="font-sans text-[13px] leading-[18px] text-[#64748b]">
              {productMock.category}
            </span>

            <h2 className="font-sans text-[28px] font-medium leading-[32px] tracking-[-0.56px] text-[#0B1226]">
              {productMock.productName}
            </h2>

            <div className="flex items-center gap-[8px]">
              <StarRow />
              <span className="font-sans text-[13px] text-[#475569]">
                {productMock.ratingText}
              </span>
              <PluginTag>NQ Review</PluginTag>
            </div>

            <p className="pt-[2px] font-inter text-[22px] font-semibold leading-[28px] text-[#0B1226]">
              {productMock.price}
            </p>

            {/* Interactive Size Selector */}
            <div className="flex items-center gap-[8px] pt-[2px]">
              {productMock.sizes.map((size) => {
                const isSelected = selectedSize === size.label
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSize(size.label)}
                    className={`flex h-[36px] w-[48px] cursor-pointer items-center justify-center rounded-[10px] border font-sans text-[13px] font-medium transition-colors ${
                      isSelected
                        ? 'border-[1.5px] border-navy-800 bg-white text-navy-800'
                        : size.soldOut
                          ? 'border-[#b9d6fc] bg-[#ebf3ff] text-[#2F6FED]'
                          : 'border-[#dce4f0] bg-white text-[#1e293b] hover:border-navy-300'
                    }`}
                  >
                    {size.label}
                  </button>
                )
              })}
            </div>

            {/* Add to cart */}
            <button
              type="button"
              onClick={() => setSelectedSize('M')}
              className="mt-[2px] h-[48px] w-full cursor-pointer rounded-[12px] bg-navy-800 font-sans text-[14px] font-medium text-white transition-colors hover:bg-navy-900"
            >
              {currentIsSoldOut
                ? 'Sold out in XL — select size or notify'
                : 'Add to cart'}
            </button>

            {/* Notify row */}
            <div className="flex items-center gap-[10px] pt-[2px]">
              <button
                type="button"
                onClick={() => setSelectedSize('XL')}
                className="h-[40px] cursor-pointer rounded-pill border border-navy-800 bg-white px-[18px] font-sans text-[13px] font-medium text-navy-800 transition-colors hover:bg-blue-50"
              >
                Notify me when XL is back
              </button>
              <PluginTag>NQ Notify Me</PluginTag>
            </div>

            {/* Loyalty strip */}
            <div className="flex h-[46px] w-full items-center justify-between gap-[10px] rounded-[12px] bg-[#eef5ff] px-[12px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[#2F6FED] text-white">
                  <CoinIcon />
                </span>
                <span className="font-sans text-[13px] text-[#1e293b]">
                  {productMock.pointsText}
                </span>
              </div>
              <PluginTag>NQ Loyalty</PluginTag>
            </div>

            {/* Shop the look */}
            <div className="flex flex-col gap-[10px] pt-[2px]">
              <div className="flex items-center gap-[10px]">
                <span className="font-sans text-[14px] font-medium text-[#0B1226]">
                  Shop the look
                </span>
                <PluginTag>NQ Shoppable</PluginTag>
              </div>
              <div className="flex items-center gap-[10px]">
                {productMock.looks.map((look) => (
                  <div
                    key={look.id}
                    className="h-[96px] w-[72px] overflow-hidden rounded-[10px] bg-[#f4f6fa]"
                  >
                    <img
                      src={look.image}
                      alt={look.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export function PluginsPage() {
  const [notifySize, setNotifySize] = useState('M')
  const [notifyEmail, setNotifyEmail] = useState('')
  const [notifySubmitted, setNotifySubmitted] = useState(false)
  const [redeemedId, setRedeemedId] = useState(null)

  const handleNotifySubmit = (e) => {
    e.preventDefault()
    setNotifySubmitted(true)
  }

  return (
    <SiteLayout hideFinalCall>
      {/* 1. Section / Hero (12:2427 Desktop 908px / 26:4248 Mobile 1008px) */}
      <section className="relative w-full overflow-hidden bg-white">
        {/* Mobile Ambient Glows (26:4249 Glow / sky & 26:4250 Glow / pink) */}
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute -top-[124px] -left-[164px] h-[388px] w-[468px] rounded-full bg-[radial-gradient(circle,rgba(143,191,255,0.52)_0%,rgba(220,238,255,0.3)_48%,rgba(255,255,255,0)_74%)] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute top-[466px] left-[106px] h-[428px] w-[448px] rounded-full bg-[radial-gradient(circle,rgba(232,205,255,0.52)_0%,rgba(220,235,255,0.32)_48%,rgba(255,255,255,0)_74%)] lg:hidden"
        />

        {/* Desktop Ambient Glows */}
        <img
          src={heroGlowDesktop}
          alt=""
          aria-hidden="true"
          width={1440}
          height={980}
          className="pointer-events-none absolute top-0 left-1/2 hidden h-[908px] w-full max-w-none -translate-x-1/2 object-cover lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[225px] right-[-215px] hidden h-[550px] w-[710px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(230,236,255,0.6)_0%,rgba(230,236,255,0.3)_48%,rgba(230,236,255,0)_74%)] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-b from-transparent to-white"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-[36px] px-[20px] pt-[112px] pb-[60px] lg:min-h-[908px] lg:flex-row lg:items-center lg:justify-between lg:gap-[64px] lg:pr-0 lg:pl-[80px] lg:pt-[148px] lg:pb-[80px]">
          {/* Left Hero Copy (12:2446 Desktop / 26:4259 Mobile) */}
          <div className="flex w-full max-w-[560px] shrink-0 flex-col items-start gap-[18px] lg:gap-[28px]">
            <span className="animate-nq-fade-up font-sans text-[13px] font-medium leading-[18px] text-[#4C7FE6] lg:text-[15px] lg:leading-[20px]">
              {PLUGINS_HERO_DATA.eyebrow}
            </span>

            <h1
              style={{ animationDelay: '50ms' }}
              className="animate-nq-fade-up font-sans text-[46px] font-medium leading-[50px] tracking-[-1.84px] text-[#0B1226] lg:text-[72px] lg:font-medium lg:leading-[78px] lg:tracking-[-2.88px]"
            >
              <span>Small apps. </span>
              <em className="font-serif text-[48px] font-normal italic leading-[50px] tracking-[-0.6px] text-navy-800 lg:text-[78px] lg:leading-[78px] lg:tracking-[-1.2px]">
                Big
              </em>
              <br />
              <em className="font-serif text-[48px] font-normal italic leading-[50px] tracking-[-0.6px] text-navy-800 lg:text-[78px] lg:leading-[78px] lg:tracking-[-1.2px]">
                lift
              </em>{' '}
              <span>for your</span>
              <br className="hidden lg:inline" />{' '}
              <span>store.</span>
            </h1>

            <p
              style={{ animationDelay: '100ms' }}
              className="animate-nq-fade-up max-w-[350px] font-sans text-[14px] leading-[24px] text-[#5B6478] lg:max-w-[460px] lg:text-[18px] lg:leading-[28px]"
            >
              {PLUGINS_HERO_DATA.subheading}
            </p>

            <div
              style={{ animationDelay: '150ms' }}
              className="animate-nq-fade-up flex flex-wrap items-center gap-[18px] pt-[4px] lg:gap-[28px] lg:pt-[6px]"
            >
              <div className="lg:hidden">
                <PrimaryPillButton size="nav" href="#get-plugins">
                  {PLUGINS_HERO_DATA.primaryCta}
                </PrimaryPillButton>
              </div>
              <div className="hidden lg:block">
                <PrimaryPillButton size="heroDesktop" href="#get-plugins">
                  {PLUGINS_HERO_DATA.primaryCta}
                </PrimaryPillButton>
              </div>
              <a
                href="#plugins-collection"
                className="font-sans text-[13px] font-medium text-navy-800 underline underline-offset-4 transition-colors hover:text-[#2F6BFF] lg:text-[16px]"
              >
                {PLUGINS_HERO_DATA.secondaryLink}
              </a>
            </div>
          </div>

          {/* Right Product Browser Mock (12:2457 Desktop / 26:4270 Mobile) */}
          <div className="w-full lg:w-[736px] lg:shrink-0">
            <ProductPageMock />
          </div>
        </div>
      </section>

      {/* 2. Section / Plugins Bento Collection (12:2554 Desktop / 26:4323 Mobile) */}
      <section
        id="plugins-collection"
        className="w-full scroll-mt-[84px] bg-white px-[20px] pt-[72px] pb-[80px] lg:scroll-mt-[100px] lg:px-[80px] lg:pt-[120px] lg:pb-[140px]"
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[16px] lg:gap-[24px]">
          {/* Section Header (12:2555 Desktop / 26:4324 Mobile) */}
          <div className="mx-auto mb-0 flex max-w-[350px] flex-col items-center gap-[12px] text-center lg:mb-[32px] lg:max-w-[640px] lg:gap-[14px]">
            <h2 className="font-sans text-[37px] font-medium leading-[42px] tracking-[-1.48px] text-[#0B1226] lg:text-[62px] lg:leading-[66px] lg:tracking-[-2.48px]">
              <span className="block">{PLUGINS_COLLECTION.headingPrefix}</span>
              <em className="font-serif text-[42px] font-normal italic leading-[44px] tracking-[-0.5px] text-navy-800 lg:text-[68px] lg:leading-[68px] lg:tracking-[-0.8px]">
                {PLUGINS_COLLECTION.headingAccent}
              </em>
            </h2>
            <p className="max-w-[340px] font-sans text-[14px] leading-[24px] text-[#5B6478] lg:max-w-[400px] lg:text-[16px] lg:leading-[26px]">
              {PLUGINS_COLLECTION.subheadingLine1}
              <br className="hidden sm:inline" />{' '}
              {PLUGINS_COLLECTION.subheadingLine2}
            </p>
          </div>

          {/* Row 1: NQ Wishlist (748) + NQ Review (508) */}
          <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[748fr_508fr] lg:gap-[24px]">
            {/* 1. NQ Wishlist (12:2559 Desktop / 26:4327 Mobile 464px) */}
            <article className="flex flex-col justify-between gap-[22px] rounded-[24px] border border-[#e5ecf6] bg-white p-[20px] shadow-none lg:gap-[28px] lg:rounded-[28px] lg:p-[33px] lg:shadow-[0_8px_28px_rgba(8,26,92,0.03)]">
              <div className="flex flex-col gap-[8px] lg:gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.64px]">
                  {PLUGINS_COLLECTION.wishlist.name}
                </h3>
                <p className="max-w-[380px] font-sans text-[14px] leading-[21px] text-[#5B6478] lg:text-[15px] lg:leading-[24px]">
                  {PLUGINS_COLLECTION.wishlist.description}
                </p>
              </div>

              {/* Ice-blue inner stage */}
              <div className="relative h-[316px] overflow-hidden rounded-[20px] bg-[#eaf4ff] lg:h-[380px]">
                {/* Product Card */}
                <div className="absolute top-[18px] left-[16px] w-[140px] overflow-hidden rounded-[14px] bg-white shadow-[0_10px_28px_rgba(8,26,92,0.07)] lg:top-[34px] lg:left-[36px] lg:w-[210px] lg:rounded-[16px]">
                  <div className="relative h-[170px] w-full overflow-hidden lg:h-[250px]">
                    <img
                      src={PLUGINS_COLLECTION.wishlist.featuredImage}
                      alt={PLUGINS_COLLECTION.wishlist.featuredTitle}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover object-top"
                    />
                  </div>
                  <div className="px-[10px] py-[10px] lg:px-[14px]">
                    <p className="truncate font-sans text-[11px] font-medium text-[#0B1226] lg:text-[13px]">
                      {PLUGINS_COLLECTION.wishlist.featuredTitle}
                    </p>
                    <p className="font-inter text-[11px] font-semibold text-[#5B6478] lg:text-[13px]">
                      {PLUGINS_COLLECTION.wishlist.featuredPrice}
                    </p>
                  </div>
                </div>

                {/* Floating Wishlist Panel */}
                <div className="absolute top-[48px] right-[8px] w-[196px] rounded-[16px] bg-white px-[14px] pt-[15px] pb-[15px] shadow-[0_16px_40px_rgba(8,26,92,0.1)] lg:top-[48px] lg:right-[42px] lg:w-[330px] lg:rounded-[18px] lg:p-[20px]">
                  <div className="flex items-center justify-between border-b border-[#edf2f7] pb-[10px]">
                    <span className="font-sans text-[12px] font-semibold text-[#0B1226] lg:text-[14px]">
                      Your wishlist
                    </span>
                    <span className="font-sans text-[11px] text-[#64748b] lg:text-[12px]">
                      3 saved
                    </span>
                  </div>

                  <div className="mt-[10px] flex flex-col divide-y divide-[#f1f5f9]">
                    {PLUGINS_COLLECTION.wishlist.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-[8px] py-[11px] first:pt-0 last:pb-0 lg:py-[11px]"
                      >
                        <div className="flex min-w-0 items-center gap-[8px] lg:gap-[10px]">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            className="h-[38px] w-[30px] shrink-0 rounded-[6px] object-cover object-top lg:h-[54px] lg:w-[44px] lg:rounded-[8px]"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-sans text-[12px] font-medium text-[#0B1226] lg:text-[13px]">
                              {item.name}
                            </p>
                            <p className="font-inter text-[11px] text-[#64748b] lg:text-[12px]">
                              {item.price}
                            </p>
                          </div>
                        </div>
                        <span className="hidden shrink-0 font-sans text-[11px] font-semibold text-[#2F6FED] sm:inline">
                          Add to cart
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Dark Navy Price Drop Pill */}
                <div className="absolute bottom-[10px] left-[16px] z-10 inline-flex items-center gap-[8px] rounded-pill bg-[#071A5E] p-[6px] pr-[17px] text-white shadow-[0_12px_30px_rgba(7,26,94,0.28)] lg:right-[28px] lg:bottom-[20px] lg:left-auto lg:gap-[10px] lg:p-[8px] lg:pr-[18px]">
                  <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#2F6FED] text-white lg:size-[28px]">
                    <BellIcon />
                  </span>
                  <span className="font-sans text-[11px] font-medium whitespace-nowrap lg:text-[12px]">
                    {PLUGINS_COLLECTION.wishlist.toastText}
                  </span>
                </div>
              </div>
            </article>

            {/* 2. NQ Review (12:2600 Desktop / 26:4365 Mobile 464px) */}
            <article className="flex flex-col justify-between gap-[22px] rounded-[24px] border border-[#e5ecf6] bg-white p-[20px] shadow-none lg:gap-[28px] lg:rounded-[28px] lg:p-[33px] lg:shadow-[0_8px_28px_rgba(8,26,92,0.03)]">
              <div className="flex flex-col gap-[8px] lg:gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.64px]">
                  {PLUGINS_COLLECTION.review.name}
                </h3>
                <p className="max-w-[380px] font-sans text-[14px] leading-[21px] text-[#5B6478] lg:text-[15px] lg:leading-[24px]">
                  {PLUGINS_COLLECTION.review.description}
                </p>
              </div>

              {/* Ice-blue inner stage */}
              <div className="relative h-[316px] overflow-hidden rounded-[20px] bg-[#eaf4ff] lg:h-[380px]">
                {/* Rating Summary Card */}
                <div className="absolute top-[16px] left-[16px] w-[236px] rounded-[16px] bg-white p-[16px] shadow-[0_10px_28px_rgba(8,26,92,0.06)] lg:top-[30px] lg:left-[28px] lg:w-[300px] lg:rounded-[18px] lg:p-[22px]">
                  <div className="flex items-center gap-[12px] pb-[9px] lg:pb-[14px]">
                    <span className="font-inter text-[34px] font-semibold leading-none tracking-[-0.8px] text-[#0B1226] lg:text-[42px]">
                      {PLUGINS_COLLECTION.review.ratingValue}
                    </span>
                    <div className="flex flex-col gap-[4px]">
                      <StarRow size="xs" />
                      <span className="font-sans text-[11px] text-[#64748b] lg:text-[12px]">
                        {PLUGINS_COLLECTION.review.reviewCount}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[6px] lg:gap-[10px]">
                    {PLUGINS_COLLECTION.review.bars.map((bar) => (
                      <div
                        key={bar.stars}
                        className="flex items-center gap-[8px] lg:gap-[10px]"
                      >
                        <span className="w-[10px] font-inter text-[11px] text-[#64748b]">
                          {bar.stars}
                        </span>
                        <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-[#e6efff] lg:h-[6px]">
                          <div
                            className={`h-full rounded-full bg-[#2F6FED] ${bar.widthClass}`}
                          />
                        </div>
                        <span className="w-[28px] text-right font-inter text-[10px] text-[#64748b] lg:text-[11px]">
                          {bar.pct}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Overlapping Review Card */}
                <div className="absolute right-[14px] bottom-0 w-[214px] rounded-[16px] bg-white px-[14px] pt-[10px] pb-[11px] shadow-[0_16px_38px_rgba(8,26,92,0.1)] lg:right-[22px] lg:bottom-[-12px] lg:w-[270px] lg:rounded-[18px] lg:p-[18px]">
                  <StarRow size="xs" />
                  <p className="mt-[5px] font-sans text-[12px] leading-[16px] text-[#1e293b] lg:mt-[8px] lg:leading-[18px]">
                    {PLUGINS_COLLECTION.review.quote}
                  </p>
                  <div className="mt-[8px] flex items-center gap-[6px] lg:mt-[10px] lg:gap-[8px]">
                    {PLUGINS_COLLECTION.review.photos.map((photo) => (
                      <img
                        key={photo.id}
                        src={photo.image}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        className="size-[36px] rounded-[6px] object-cover object-top lg:size-[44px] lg:rounded-[8px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* 3. NQ Shoppable (Full-width Dark Navy 1280x456 Desktop / 350x470 Mobile) */}
          <article
            className="relative overflow-hidden rounded-[24px] p-[20px] pt-[24px] pb-[22px] text-white shadow-[0_16px_42px_rgba(7,26,94,0.18)] lg:flex lg:items-center lg:justify-between lg:gap-[clamp(24px,calc(15.1vw_-_161px),56px)] lg:rounded-[28px] lg:p-[48px] lg:pr-0"
            style={{
              background:
                'linear-gradient(135deg, #071A5E 0%, #0A257A 54%, #1449C0 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[190px] -left-[190px] h-[460px] w-[640px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(60,158,229,0.24)_0%,rgba(60,158,229,0.1)_48%,rgba(60,158,229,0)_74%)]"
            />

            <div className="relative z-10 flex max-w-[340px] shrink-0 flex-col gap-[8px] lg:max-w-[clamp(260px,calc(35.7vw_-_178px),340px)] lg:gap-[10px]">
              <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-white lg:text-[34px] lg:leading-[42px] lg:tracking-[-0.68px]">
                {PLUGINS_COLLECTION.shoppable.name}
              </h3>
              <p className="font-sans text-[14px] leading-[21px] text-white/80 lg:text-[15px] lg:leading-[24px]">
                {PLUGINS_COLLECTION.shoppable.description}
              </p>
            </div>

            <div className="no-scrollbar relative z-10 mt-[18px] flex snap-x snap-mandatory gap-[10px] overflow-x-auto pb-[4px] lg:mt-0 lg:flex-1 lg:gap-[16px] lg:pb-0 min-[1200px]:grid min-[1200px]:min-w-0 min-[1200px]:max-w-[836px] min-[1200px]:grid-cols-[minmax(0,1.33fr)_minmax(0,1.33fr)_minmax(0,1.33fr)_minmax(0,1fr)] min-[1200px]:overflow-visible">
              {PLUGINS_COLLECTION.shoppable.reels.map((reel) => (
                <div
                  key={reel.id}
                  className={`h-[260px] shrink-0 snap-start overflow-hidden rounded-[16px] transition-transform duration-300 lg:h-[clamp(260px,25vw,360px)] lg:rounded-[20px] min-[1200px]:!w-full ${
                    reel.narrow
                        ? 'w-[152px] lg:w-[158px] min-[1440px]:!rounded-r-none'
                      : 'w-[152px] lg:w-[210px]'
                  }`}
                >
                  <img
                    src={reel.image}
                    alt={reel.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <p className="relative z-10 mt-[12px] font-sans text-[11px] text-white/70 lg:hidden">
              Swipe to see more →
            </p>
          </article>

          {/* Row 2: NQ Notify Me (508) + NQ Judgeme (748) */}
          <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[508fr_748fr] lg:gap-[24px]">
            {/* 4. NQ Notify Me (12:2720 Desktop / 26:4472 Mobile 448px) */}
            <article className="flex flex-col justify-between gap-[18px] rounded-[24px] border border-[#e5ecf6] bg-white p-[20px] shadow-[0_8px_28px_rgba(8,26,92,0.03)] lg:gap-[28px] lg:rounded-[28px] lg:p-[33px]">
              <div className="flex flex-col gap-[6px] lg:gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.64px]">
                  {PLUGINS_COLLECTION.notifyMe.name}
                </h3>
                <p className="max-w-[380px] font-sans text-[14px] leading-[21px] text-[#5B6478] lg:text-[15px] lg:leading-[24px]">
                  {PLUGINS_COLLECTION.notifyMe.description}
                </p>
              </div>

              {/* Ice-blue inner stage */}
              <div className="relative h-[306px] overflow-hidden rounded-[20px] bg-[#eaf4ff] lg:h-[380px]">
                {/* Size Picker White Card */}
                <div className="absolute top-[16px] left-[16px] w-[224px] rounded-[16px] bg-white p-[16px] shadow-[0_10px_28px_rgba(8,26,92,0.06)] lg:top-[30px] lg:left-[28px] lg:w-[300px] lg:rounded-[18px] lg:p-[22px]">
                  <span className="font-sans text-[12px] font-medium text-[#0B1226] lg:text-[13px]">
                    Select size
                  </span>

                  <div className="mt-[10px] flex gap-[6px] lg:mt-[12px] lg:gap-[8px]">
                    {PLUGINS_HERO_DATA.productMock.sizes.map((size) => {
                      const isSelected = notifySize === size.label
                      return (
                        <button
                          key={size.label}
                          type="button"
                          onClick={() => {
                            setNotifySize(size.label)
                            setNotifySubmitted(false)
                          }}
                          className={`flex h-[30px] w-[44px] cursor-pointer items-center justify-center rounded-[8px] border font-sans text-[12px] font-medium transition-colors lg:h-[36px] lg:w-[48px] lg:rounded-[10px] lg:text-[13px] ${
                            isSelected
                              ? 'border-[1.5px] border-navy-800 bg-white text-navy-800'
                              : size.soldOut
                                ? 'border-[#b9d6fc] bg-[#ebf3ff] text-[#2F6FED]'
                                : 'border-[#dce4f0] bg-white text-[#1e293b]'
                          }`}
                        >
                          {size.label}
                        </button>
                      )
                    })}
                  </div>

                  <form
                    onSubmit={handleNotifySubmit}
                    className="mt-[12px] flex flex-col gap-[10px] lg:mt-[14px] lg:gap-[12px]"
                  >
                    <button
                      type="submit"
                      className="h-[36px] w-full cursor-pointer rounded-pill border border-navy-800 bg-white px-[12px] font-sans text-[11px] font-medium text-navy-800 transition-colors hover:bg-blue-50 lg:h-[42px] lg:text-[12px]"
                    >
                      {notifySubmitted
                        ? `Alert set for size ${notifySize === 'M' ? 'XL' : notifySize}`
                        : `Notify me when ${notifySize === 'M' ? 'XL' : notifySize} is back`}
                    </button>

                    <label className="flex h-[36px] items-center rounded-pill border border-[#dce4f0] bg-white px-[16px] lg:h-[42px]">
                      <input
                        type="email"
                        value={notifyEmail}
                        onChange={(e) => {
                          setNotifyEmail(e.target.value)
                          setNotifySubmitted(false)
                        }}
                        placeholder="you@example.com"
                        aria-label="Email address for restock alert"
                        className="w-full bg-transparent font-sans text-[12px] text-[#0B1226] placeholder-[#94a3b8] focus:outline-none"
                      />
                    </label>
                  </form>
                </div>

                {/* Overlapping Back-in-Stock White Card */}
                <div className="absolute right-[14px] bottom-[16px] flex w-[232px] items-center gap-[10px] rounded-[16px] bg-white p-[12px] shadow-[0_14px_34px_rgba(8,26,92,0.1)] lg:right-[24px] lg:bottom-[42px] lg:w-[290px] lg:gap-[12px] lg:p-[16px]">
                  <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#2F6FED] text-white lg:size-[36px]">
                    <BellIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[12px] font-semibold text-[#0B1226] lg:text-[13px]">
                      {PLUGINS_COLLECTION.notifyMe.alertTitle}
                    </p>
                    <p className="truncate font-sans text-[11px] text-[#5B6478] lg:text-[12px]">
                      {PLUGINS_COLLECTION.notifyMe.alertBody}
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* 5. NQ Judgeme (12:2748 Desktop / 26:4500 Mobile 432px) */}
            <article className="flex flex-col justify-between gap-[18px] rounded-[24px] border border-[#e5ecf6] bg-white p-[20px] shadow-[0_8px_28px_rgba(8,26,92,0.03)] lg:gap-[28px] lg:rounded-[28px] lg:p-[33px]">
              <div className="flex flex-col gap-[6px] lg:gap-[8px]">
                <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[32px] lg:leading-[38px] lg:tracking-[-0.64px]">
                  {PLUGINS_COLLECTION.judgeme.name}
                </h3>
                <p className="max-w-[380px] font-sans text-[14px] leading-[21px] text-[#5B6478] lg:text-[15px] lg:leading-[24px]">
                  {PLUGINS_COLLECTION.judgeme.description}
                </p>
              </div>

              {/* Ice-blue inner stage */}
              <div className="flex min-h-[290px] flex-col justify-between gap-[16px] overflow-hidden rounded-[20px] bg-[#eaf4ff] p-[16px] lg:h-[380px] lg:p-[32px]">
                <div className="flex snap-x snap-mandatory gap-[12px] overflow-x-auto pb-[4px] lg:grid lg:grid-cols-3 lg:items-start lg:gap-[16px] lg:overflow-visible lg:pb-0">
                  {PLUGINS_COLLECTION.judgeme.cards.map((card, index) => (
                    <div
                      key={card.id}
                      className={`flex w-[184px] shrink-0 snap-start flex-col justify-between gap-[10px] rounded-[16px] bg-white p-[14px] shadow-[0_10px_28px_rgba(8,26,92,0.06)] lg:w-full lg:p-[18px] ${
                        index === 1 ? 'mt-[14px] lg:mt-[30px]' : ''
                      }`}
                    >
                      <StarRow size="xs" />
                      <p className="font-sans text-[11px] leading-[16px] text-[#1e293b] lg:text-[12px] lg:leading-[18px]">
                        {card.quote}
                      </p>

                      {card.photos.length > 0 && (
                        <div className="flex gap-[6px]">
                          {card.photos.map((photo, photoIndex) => (
                            <img
                              key={photoIndex}
                              src={photo}
                              alt={`${card.reviewer} photo ${photoIndex + 1}`}
                              loading="lazy"
                              decoding="async"
                              className="size-[44px] rounded-[8px] object-cover object-top lg:size-[52px]"
                            />
                          ))}
                        </div>
                      )}

                      <div className="flex flex-col font-sans text-[10px] leading-[14px] lg:text-[11px] lg:leading-[16px]">
                        <span className="font-medium text-[#0B1226]">
                          {card.reviewer}
                        </span>
                        <span className="text-[#64748b]">{card.source}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom white pill sync note */}
                <div className="inline-flex w-fit items-center gap-[8px] rounded-pill bg-white p-[6px] pr-[14px] shadow-[0_8px_22px_rgba(8,26,92,0.06)] lg:p-[8px] lg:pr-[16px]">
                  <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#2F6FED] text-white lg:size-[24px]">
                    <CheckIcon />
                  </span>
                  <span className="font-sans text-[11px] font-medium whitespace-nowrap text-[#0B1226] lg:text-[12px]">
                    {PLUGINS_COLLECTION.judgeme.syncNote}
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* 6. NQ Loyalty (Full-width 1280x426 Desktop / 350x468 Mobile) */}
          <article className="rounded-[24px] border border-[#e5ecf6] bg-white p-[20px] shadow-[0_8px_28px_rgba(8,26,92,0.03)] lg:flex lg:items-center lg:justify-between lg:gap-[48px] lg:rounded-[28px] lg:p-[33px]">
            <div className="flex max-w-[340px] shrink-0 flex-col gap-[6px] lg:gap-[8px] lg:pl-[16px]">
              <h3 className="font-sans text-[24px] font-medium leading-[30px] tracking-[-0.48px] text-[#0B1226] lg:text-[34px] lg:leading-[42px] lg:tracking-[-0.68px]">
                {PLUGINS_COLLECTION.loyalty.name}
              </h3>
              <p className="font-sans text-[14px] leading-[21px] text-[#5B6478] lg:text-[15px] lg:leading-[24px]">
                {PLUGINS_COLLECTION.loyalty.description}
              </p>
            </div>

            {/* Ice-blue inner stage */}
            <div className="relative mt-[18px] h-[326px] flex-1 overflow-hidden rounded-[20px] bg-[#eaf4ff] lg:mt-0 lg:h-[360px]">
              {/* Dark Navy Points Card */}
              <div className="absolute top-[16px] left-[14px] flex h-[142px] w-[216px] flex-col justify-between rounded-[16px] bg-[#071A5E] p-[16px] text-white shadow-[0_14px_34px_rgba(7,26,94,0.2)] lg:top-[36px] lg:left-[40px] lg:h-[188px] lg:w-[320px] lg:rounded-[18px] lg:p-[24px]">
                <span className="font-sans text-[11px] text-white/75 lg:text-[13px]">
                  {PLUGINS_COLLECTION.loyalty.pointsLabel}
                </span>

                <span className="font-inter text-[34px] font-semibold leading-none tracking-[-1px] lg:text-[46px]">
                  {PLUGINS_COLLECTION.loyalty.pointsValue}
                </span>

                <div className="h-[6px] w-full overflow-hidden rounded-full bg-white/20 lg:h-[8px]">
                  <div className="h-full w-[62%] rounded-full bg-[#89C9FC]" />
                </div>

                <span className="font-sans text-[10px] text-white/75 lg:text-[12px]">
                  {PLUGINS_COLLECTION.loyalty.tierNote}
                </span>
              </div>

              {/* Overlapping White Rewards List */}
              <div className="absolute right-[14px] bottom-[12px] w-[232px] divide-y divide-[#edf2f7] rounded-[16px] bg-white px-[14px] py-[4px] shadow-[0_16px_40px_rgba(8,26,92,0.1)] lg:right-[110px] lg:bottom-[34px] lg:w-[360px] lg:rounded-[18px] lg:px-[20px] lg:py-[8px]">
                {PLUGINS_COLLECTION.loyalty.rewards.map((reward) => {
                  const isRedeemed = redeemedId === reward.id
                  return (
                    <div
                      key={reward.id}
                      className="flex items-center justify-between gap-[10px] py-[10px] lg:py-[13px]"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-sans text-[11px] font-medium text-[#0B1226] lg:text-[13px]">
                          {reward.title}
                        </p>
                        <p className="font-inter text-[10px] text-[#64748b] lg:text-[12px]">
                          {reward.cost}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setRedeemedId((prev) =>
                            prev === reward.id ? null : reward.id
                          )
                        }
                        className="shrink-0 cursor-pointer font-sans text-[11px] font-semibold text-[#2F6FED] transition-colors hover:text-navy-800 lg:text-[12px]"
                      >
                        {isRedeemed ? 'Redeemed' : 'Redeem'}
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Desktop Bottom-Right Navy Toast */}
              <div className="absolute right-[24px] bottom-[20px] hidden items-center gap-[8px] rounded-pill bg-[#071A5E] p-[6px] pr-[14px] text-white shadow-[0_12px_28px_rgba(7,26,94,0.28)] sm:inline-flex">
                <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#2F6FED] text-white">
                  <CoinIcon />
                </span>
                <span className="font-sans text-[12px] font-medium whitespace-nowrap">
                  {PLUGINS_COLLECTION.loyalty.toastText}
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Section / Get plugins (12:2841 Desktop 377px / 26:4572 Mobile 357px) */}
      <section
        id="get-plugins"
        className="relative w-full scroll-mt-[84px] overflow-hidden text-white lg:scroll-mt-[100px]"
        style={{
          background:
            'linear-gradient(125deg, #42A7F5 0%, #3797EC 48%, #2876DC 78%, #1D52C5 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="animate-nq-glow pointer-events-none absolute top-[110px] left-[50px] h-[400px] w-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,26,94,0.4)_0%,rgba(7,26,94,0.18)_48%,rgba(7,26,94,0)_74%)] lg:top-auto lg:right-[-170px] lg:bottom-[-230px] lg:left-auto lg:h-[520px] lg:w-[800px]"
        />

        <div className="relative z-10 mx-auto flex min-h-[357px] w-full max-w-[1440px] flex-col justify-center gap-[22px] px-[20px] py-[64px] lg:min-h-[377px] lg:flex-row lg:items-center lg:justify-between lg:gap-[48px] lg:px-[80px] lg:py-[110px]">
          <h2 className="max-w-[640px] font-sans text-[36px] font-medium leading-[42px] tracking-[-1.44px] text-white lg:text-[62px] lg:leading-[68px] lg:tracking-[-2.48px]">
            <span>Want these on </span>
            <em className="font-serif text-[40px] font-normal italic leading-[42px] tracking-[-0.5px] lg:text-[68px] lg:leading-[68px] lg:tracking-[-0.8px]">
              your
            </em>
            <br />
            <em className="font-serif text-[40px] font-normal italic leading-[42px] tracking-[-0.5px] lg:text-[68px] lg:leading-[68px] lg:tracking-[-0.8px]">
              store?
            </em>
          </h2>

          <div className="flex w-full max-w-[400px] flex-col items-start gap-[22px] lg:gap-[28px]">
            <p className="font-sans text-[14px] leading-[24px] text-white/95 lg:text-[17px] lg:leading-[26px]">
              {GET_PLUGINS_CTA.body}
            </p>

            <Link
              to="/#final-call"
              className="group inline-flex shrink-0 cursor-pointer items-center gap-[14px] rounded-pill bg-white py-[6px] pr-[6px] pl-[20px] transition-colors duration-200 hover:bg-blue-50 lg:py-[7px] lg:pr-[7px] lg:pl-[24px]"
            >
              <span className="font-sans text-[15px] font-medium leading-[22px] whitespace-nowrap text-navy-800 lg:text-[16px]">
                {GET_PLUGINS_CTA.ctaLabel}
              </span>
              <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-navy-800 transition-transform duration-200 group-hover:scale-105 lg:size-[40px]">
                <img
                  src={arrowUpRightWhite}
                  alt=""
                  width={14}
                  height={14}
                  className="size-[14px]"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
