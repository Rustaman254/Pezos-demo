import { Navbar } from "@/components/navbar"
import { BusinessFooter } from "@/components/business/business-footer"
import { BusinessHero } from "@/components/business/business-hero"
import { BusinessLogos } from "@/components/business/business-logos"
import { BusinessFeatures } from "@/components/business/business-features"
import { BusinessPartnerships } from "@/components/business/business-partnerships"
import { BusinessApiSection } from "@/components/business/business-api-section"

export default function BusinessPage() {
    return (
        <main className="min-h-screen bg-felix-dark">
            <Navbar isDark={true} />
            <BusinessHero />
            <BusinessLogos />
            <BusinessFeatures />
            <BusinessPartnerships />
            <BusinessApiSection />
            <BusinessFooter />
        </main>
    )
}
