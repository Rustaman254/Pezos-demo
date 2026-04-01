import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function LegalPage() {
  const legalDocs = [
    {
      title: "Terms of Service",
      description: "Our terms and conditions for using Glaxier Money services",
      href: "/legal/terms",
    },
    {
      title: "Privacy Policy",
      description: "How we collect, use, and protect your personal information",
      href: "/legal/privacy",
    },
    {
      title: "Cookie Policy",
      description: "Information about cookies and tracking technologies we use",
      href: "/legal/cookies",
    },
    {
      title: "Compliance & Licenses",
      description: "Our regulatory licenses and compliance information",
      href: "/legal/compliance",
    },
    {
      title: "Anti-Money Laundering (AML) Policy",
      description: "Our commitment to preventing financial crimes",
      href: "/legal/aml",
    },
    {
      title: "Consumer Rights",
      description: "Your rights as a Glaxier Money customer",
      href: "/legal/consumer-rights",
    },
  ]

  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner />
      <Navbar />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-black mb-6 font-serif text-center">Legal & Privacy</h1>
            <p className="text-xl text-slate-600 mb-12 text-center leading-relaxed">
              Understanding our policies and your rights when using Glaxier Money.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {legalDocs.map((doc, idx) => (
                <Link key={idx} href={doc.href} className="group cursor-pointer">
                  <div className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:border-felix-cyan hover:shadow-lg transition-all h-full">
                    <h3 className="text-xl font-bold mb-2 group-hover:text-felix-dark transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-slate-600">{doc.description}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-12 bg-slate-50 rounded-2xl p-8">
              <h2 className="text-2xl font-bold mb-4 font-serif">Questions about our policies?</h2>
              <p className="text-slate-600 mb-4">
                If you have any questions about our legal policies or how we handle your data, please don't hesitate to
                contact our legal team.
              </p>
              <a href="mailto:legal@Glaxier Money.com" className="text-felix-dark font-bold hover:underline cursor-pointer">
                legal@Glaxier Money.com
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
