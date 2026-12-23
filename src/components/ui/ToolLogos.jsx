/**
 * Crisp inline vector marks for the 7 tools displayed in Section / How we work (1:915 / 1:917).
 * Order and proportions match the Figma Tools strip:
 * GA4, Clarity by Microsoft, Shopify, Shiprocket, GoKwik, Data Studio, Razorpay.
 */
export function ToolLogosStrip() {
  return (
    <div
      className="flex flex-1 flex-wrap items-center justify-between gap-x-[20px] gap-y-[16px] lg:max-w-[972px] lg:flex-nowrap"
      aria-label="Tools we use: Google Analytics 4, Clarity by Microsoft, Shopify, Shiprocket, GoKwik, Data Studio, Razorpay"
    >
      {/* 1. Google Analytics 4 */}
      <div className="flex shrink-0 items-center gap-[8px]" aria-label="Google Analytics 4">
        <svg width="24" height="26" viewBox="0 0 24 26" fill="none" aria-hidden="true">
          <circle cx="4.5" cy="21.5" r="3" fill="#E37400" />
          <rect x="9.5" y="10.5" width="5" height="14" rx="2.5" fill="#E37400" />
          <rect x="16.5" y="2" width="5" height="22.5" rx="2.5" fill="#F9AB00" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="font-sans text-[13px] font-medium tracking-[-0.02em] text-[#5F6368]">
            Google
          </span>
          <span className="font-sans text-[12px] font-normal tracking-[-0.01em] text-[#5F6368]">
            Analytics 4
          </span>
        </div>
      </div>

      {/* 2. Clarity by Microsoft */}
      <div className="flex shrink-0 items-center gap-[8px]" aria-label="Clarity by Microsoft">
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none" aria-hidden="true">
          <path d="M14 1.5L2 24H14.5L21 13.5L14 1.5Z" fill="#2A7CE6" />
          <path d="M14 1.5L8.2 12.2L15.8 14.8L21 13.5L14 1.5Z" fill="#6EC2FF" />
          <path d="M21 13.5L14.5 24H26.5L21 13.5Z" fill="#0B53C1" />
          <path d="M8.2 12.2L2 24H14.5L15.8 14.8L8.2 12.2Z" fill="#1463D4" />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="font-sans text-[17px] font-medium tracking-[-0.03em] text-[#171A21]">
            Clarity
          </span>
          <span className="mt-[1px] font-sans text-[7.5px] font-medium tracking-[0.01em] text-[#5F6368]">
            by Microsoft
          </span>
        </div>
      </div>

      {/* 3. Shopify */}
      <div className="flex shrink-0 items-center gap-[6px]" aria-label="Shopify">
        <svg width="22" height="26" viewBox="0 0 22 26" fill="none" aria-hidden="true">
          <path
            d="M17.9 5.5C17.8 5.2 17.5 5 17.2 5C17 5 15.8 4.9 15.8 4.9C15.8 4.9 14.7 3.9 14.5 3.7C14.4 3.6 14.1 3.6 14 3.6L13.5 24.4L20.5 22.9C20.5 22.9 18 5.8 17.9 5.5Z"
            fill="#5E8E3E"
          />
          <path
            d="M14 3.6C13.8 3.6 13.5 3.7 13.2 3.8C13.1 3.3 12.8 2.6 12.2 2C11.4 1.3 10.4 1.2 9.8 1.5C9.4 1.1 8.8 0.9 8.1 1.2C7 1.6 6.3 3.1 6 4.7C4.8 5.1 4 5.4 3.9 5.4C3.3 5.6 3.3 5.7 3.2 6.3C3.1 6.8 1.5 20.6 1.5 20.6L13.5 24.4L14 3.6Z"
            fill="#95BF47"
          />
          <path
            d="M9.8 3.9C9.3 4.1 8.8 4.3 8.3 4.4C8.6 3.1 9.1 2.2 9.8 2C9.9 2.5 9.9 3.2 9.8 3.9ZM11.5 4.6C11.6 3.5 11.4 2.5 11 1.9C11.5 2.1 11.9 2.7 12.1 3.7L11.5 4.6Z"
            fill="#5E8E3E"
          />
          <path
            d="M9.4 10.7C9.1 10.5 8.6 10.4 8.2 10.4C7.3 10.5 6.8 11 6.8 11.7C6.9 12.6 8.2 12.9 8.3 13.9C8.4 14.9 7.6 15.6 6.6 15.7C5.8 15.8 5.2 15.5 4.9 15.2L5.3 13.9C5.7 14.2 6.2 14.4 6.6 14.4C7.1 14.3 7.3 14 7.3 13.7C7.2 13 6 12.8 5.9 11.7C5.8 10.7 6.5 9.7 8 9.5C8.7 9.4 9.2 9.5 9.6 9.7L9.4 10.7Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="font-sans text-[19px] font-extrabold italic tracking-[-0.04em] text-[#111520]">
          shopify
        </span>
      </div>

      {/* 4. Shiprocket */}
      <div className="flex shrink-0 items-center gap-[7px]" aria-label="Shiprocket">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6.5 3.6L19.4 10.5C20.6 11.1 20.6 12.9 19.4 13.5L6.5 20.4C5.1 21.1 3.5 20.1 3.5 18.6V5.4C3.5 3.9 5.1 2.9 6.5 3.6Z"
            stroke="#4C2474"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 6.8L16.3 11.5C16.7 11.7 16.7 12.3 16.3 12.5L7.5 17.2C7.1 17.4 6.6 17.1 6.6 16.6V7.4C6.6 6.9 7.1 6.6 7.5 6.8Z"
            stroke="#4C2474"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9.2 9.4L13.7 12L9.2 14.6V9.4Z" fill="#2CC84D" />
        </svg>
        <span className="font-sans text-[17px] font-semibold tracking-[-0.03em] text-[#22252E]">
          Shiprocket
        </span>
      </div>

      {/* 5. GoKwik */}
      <div className="flex shrink-0 items-center gap-[7px]" aria-label="GoKwik">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path d="M8.5 3.5L3 9L8.5 14.5L5.5 17.5L11 23L13.5 20.5L8.5 15.5L13.5 10.5L8.5 3.5Z" fill="#F9A825" />
          <path d="M12.5 3L5.8 9.7L11.5 15.4L8.3 18.6L12.5 22.8L22.4 12.9L12.5 3Z" fill="#003B73" />
          <path d="M6.8 11.2L11.5 15.9L8.3 19.1L3.6 14.4L6.8 11.2Z" fill="#F9A825" />
        </svg>
        <span className="font-sans text-[17px] font-bold tracking-[-0.03em] text-[#003B73]">
          GoKwik
        </span>
      </div>

      {/* 6. Data Studio */}
      <div
        className="flex shrink-0 items-center gap-[8px] rounded-[6px] bg-[#F7F8FA] px-[10px] py-[7px]"
        aria-label="Data Studio"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="2" y="9" width="11" height="4" rx="2" fill="#669DF6" />
          <circle cx="11" cy="11" r="2.2" fill="#1A73E8" />
          <rect x="8.5" y="3" width="11" height="4" rx="2" fill="#669DF6" />
          <circle cx="17.5" cy="5" r="2.2" fill="#1A73E8" />
          <rect x="8.5" y="15" width="11" height="4" rx="2" fill="#669DF6" />
          <circle cx="17.5" cy="17" r="2.2" fill="#1A73E8" />
        </svg>
        <span className="font-sans text-[15px] font-normal tracking-[-0.02em] text-[#5F6368]">
          Data Studio
        </span>
      </div>

      {/* 7. Razorpay */}
      <div className="flex shrink-0 items-center gap-[5px]" aria-label="Razorpay">
        <svg width="16" height="22" viewBox="0 0 16 22" fill="none" aria-hidden="true">
          <path d="M5.5 11.5L1 19H6.2L9.4 9.5L5.5 11.5Z" fill="#0B2350" />
          <path d="M12.2 2.5L5.8 7.2L10.8 7.6L7.4 19H10.6L15 2.5H12.2Z" fill="#2A84EA" />
        </svg>
        <span className="font-sans text-[18px] font-extrabold italic tracking-[-0.03em] text-[#0B2350]">
          Razorpay
        </span>
      </div>
    </div>
  )
}
