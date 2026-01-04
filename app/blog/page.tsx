import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogHero } from "@/components/blog/blog-hero"
import { BlogGrid } from "@/components/blog/blog-grid"

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner />
      <Navbar />
      <BlogHero />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <BlogGrid />
        <Footer />
      </div>
    </main>
  )
}
