import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HelpHero } from "@/components/help/help-hero"
import { HelpCategories } from "@/components/help/help-categories"
import { PopularArticles } from "@/components/help/popular-articles"

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner />
      <Navbar />
      <HelpHero />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <HelpCategories />
        <PopularArticles />
        <Footer />
      </div>
    </main>
  )
}
