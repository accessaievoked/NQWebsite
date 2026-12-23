import heroGlowDesktop from '../assets/illustrations/hero-glow-desktop.svg'
import { SiteLayout } from '../components/layout/SiteLayout'
import { BRAND_INFO } from '../data/navigation'

const POLICY_REQUIREMENTS = [
  {
    id: 'scope',
    title: '1. Outreach Scope & Sender Identity',
    requirement:
      'Company policy statement detailing how Next Quarter (AI Evoked Private Limited) initiates business outreach and identifies verified sender domains.',
  },
  {
    id: 'opt-out',
    title: '2. Opt-Out & Suppression Requests',
    requirement:
      'Official unsubscribe instructions, response timelines, and suppression-list commitments required from legal/compliance.',
  },
  {
    id: 'data-contact',
    title: '3. Data Usage & Compliance Contact',
    requirement:
      'Official privacy/compliance email address and business data-handling disclosures for AI Evoked Private Limited.',
  },
]

export function OutreachPolicyPage() {
  return (
    <SiteLayout>
      <section className="relative w-full overflow-hidden bg-white">
        <img
          src={heroGlowDesktop}
          alt=""
          aria-hidden="true"
          width={1440}
          height={980}
          className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[1440px] max-w-none -translate-x-1/2 object-cover lg:h-[760px] lg:w-full"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[960px] flex-col gap-[28px] px-[16px] pt-[124px] pb-[48px] lg:px-[32px] lg:pt-[156px] lg:pb-[64px]">
          <div className="flex flex-col gap-[14px]">
            <span className="font-sans text-[12px] font-medium tracking-[0.72px] uppercase text-navy-800">
              {BRAND_INFO.name}
            </span>
            <h1 className="font-sans text-[38px] font-semibold leading-[44px] tracking-[-1.52px] text-grey-900 lg:text-[64px] lg:leading-[70px] lg:tracking-[-2.56px]">
              Outreach Policy
            </h1>
            <p className="max-w-[640px] font-sans text-[14px] leading-[22px] text-grey-700 lg:text-[17px] lg:leading-[28px]">
              Official outreach and legal policy copy for{' '}
              <span className="font-medium text-grey-900">
                {BRAND_INFO.name} ({BRAND_INFO.copyright})
              </span>{' '}
              was not present in the connected Figma file (`Be3zkJPFIC5LcwRhJnqzCj`).
            </p>
          </div>

          <div className="rounded-[24px] border border-[#081a5c14] bg-white/90 p-[22px] shadow-sm backdrop-blur-xs lg:p-[36px]">
            <div className="mb-[20px] border-b border-[#081a5c12] pb-[14px]">
              <h2 className="font-sans text-[18px] font-semibold leading-[26px] text-grey-900 lg:text-[22px]">
                Required Company Policy Content
              </h2>
              <p className="mt-[4px] font-sans text-[13px] leading-[20px] text-grey-700">
                Legal wording is intentionally left unfabricated until approved copy is supplied.
              </p>
            </div>

            <div className="flex flex-col gap-[16px]">
              {POLICY_REQUIREMENTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[16px] border border-[#081a5c12] bg-blue-50/45 p-[18px]"
                >
                  <h3 className="font-sans text-[15px] font-semibold leading-[22px] text-navy-800">
                    {item.title}
                  </h3>
                  <p className="mt-[6px] font-sans text-[13px] leading-[20px] text-grey-700 lg:text-[14px] lg:leading-[22px]">
                    {item.requirement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
