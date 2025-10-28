import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import ThreePathsSection from '@/components/sections/ThreePathsSection'
import PlatformDifferentiation from '@/components/sections/PlatformDifferentiation'
import FinancingCalculator from '@/components/sections/FinancingCalculator'
import TrustSignals from '@/components/sections/TrustSignals'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ThreePathsSection />
      <PlatformDifferentiation />
      <FinancingCalculator />
      <TrustSignals />
      {/* Next section will be added step by step */}
    </main>
  )
}
