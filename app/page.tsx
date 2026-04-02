"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ReviewsSection } from "@/components/reviews-section"
import { LocationsSection } from "@/components/locations-section"
import { FeaturesGrid } from "@/components/features-grid"
import { VideoSection } from "@/components/video-section"
import { UserStories } from "@/components/user-stories"
import { StepsSection } from "@/components/steps-section"
import { Footer } from "@/components/footer"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Calculator } from "@/components/calculator"

export default function Page() {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false)
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard")
    }
  }, [isAuthenticated, router])

  return (
    <main className="min-h-screen bg-[#fcfcfc] font-sans selection:bg-felix-cyan selection:text-felix-dark">
      <TopBanner onOpenCalculator={() => setIsCalculatorOpen(true)} />
      <Navbar onOpenCalculator={() => setIsCalculatorOpen(true)} />
      <HeroSection />

      <div className="w-full md:w-[95%] mx-auto flex flex-col gap-0 md:my-16 bg-white relative z-10 overflow-hidden rounded-[4rem]">
        <ReviewsSection />
        <LocationsSection />
        <FeaturesGrid onOpenCalculator={() => setIsCalculatorOpen(true)} />
        <VideoSection onOpenCalculator={() => setIsCalculatorOpen(true)} />
        <UserStories />
        <StepsSection onOpenCalculator={() => setIsCalculatorOpen(true)} />
        <Footer />
      </div>

      <Dialog open={isCalculatorOpen} onOpenChange={setIsCalculatorOpen}>
        <DialogContent className="sm:max-w-[500px] p-0 gap-0 bg-transparent border-none">
          <Calculator />
        </DialogContent>
      </Dialog>
    </main>
  )
}
