import { useState } from 'react'
import { FinalCallSection } from './FinalCallSection'
import { Footer } from './Footer'
import { MobileSideMenu } from './MobileSideMenu'
import { Navbar } from './Navbar'

export function SiteLayout({ children, hideFinalCall = false }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-white text-grey-900">
      <Navbar onOpenMenu={() => setMenuOpen(true)} />
      <MobileSideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>{children}</main>
      {!hideFinalCall && <FinalCallSection />}
      <Footer />
    </div>
  )
}
