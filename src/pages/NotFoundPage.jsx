import { Link } from 'react-router-dom'
import { SiteLayout } from '../components/layout/SiteLayout'
import { PrimaryPillButton } from '../components/ui/ActionButtons'

export function NotFoundPage() {
  return (
    <SiteLayout hideFinalCall>
      <section className="flex min-h-[60vh] w-full items-center justify-center bg-white px-[20px] py-[120px] lg:px-[40px]">
        <div className="mx-auto flex max-w-[560px] flex-col items-center gap-[20px] text-center">
          <span className="font-sans text-[12px] font-medium tracking-[0.72px] uppercase text-navy-800">
            404 — Page Not Found
          </span>
          <h1 className="font-sans text-[36px] font-medium leading-[42px] tracking-[-1.44px] text-grey-900 lg:text-[56px] lg:leading-[62px] lg:tracking-[-2.24px]">
            This page isn&apos;t here.
          </h1>
          <p className="font-sans text-[15px] leading-[24px] text-grey-700">
            The URL you visited does not exist on Next Quarter (NXTQTR). Head back
            to the homepage or explore our Shopify CRO services.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-[16px] pt-[8px]">
            <PrimaryPillButton size="nav" href="/">
              Back to home
            </PrimaryPillButton>
            <Link
              to="/services"
              className="font-sans text-[14px] font-medium text-navy-800 underline underline-offset-4 hover:text-navy-900"
            >
              View services
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
