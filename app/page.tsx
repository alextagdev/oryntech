import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Integrations from '@/components/Integrations'
import Platform from '@/components/Platform'
import LiquidGlassWidgets from '@/components/LiquidGlassWidgets'
import Growth from '@/components/Growth'
import Consolidate from '@/components/Consolidate'
import CRM from '@/components/CRM'
import Automation from '@/components/Automation'
import GoogleReviews from '@/components/GoogleReviews'
import Pricing from '@/components/Pricing'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Integrations />
      <Platform />
      <LiquidGlassWidgets />
      <Growth />
      <Consolidate />
      <CRM />
      <Automation />
      <GoogleReviews />
      <Pricing />
      <Footer />
    </main>
  )
}
