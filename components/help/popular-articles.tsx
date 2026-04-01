import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function PopularArticles() {
  const articles = [
    {
      title: "How do I send money with Glaxier Money?",
      category: "Sending Money",
      href: "/help/articles/how-to-send-money",
    },
    {
      title: "What are the fees for sending money?",
      category: "Sending Money",
      href: "/help/articles/fees",
    },
    {
      title: "How long does a transfer take?",
      category: "Sending Money",
      href: "/help/articles/transfer-time",
    },
    {
      title: "Is Glaxier Money safe and secure?",
      category: "About Glaxier Money",
      href: "/help/articles/security",
    },
    {
      title: "What do I need to verify my identity?",
      category: "Verification",
      href: "/help/articles/verification-documents",
    },
    {
      title: "How do I track my transfer?",
      category: "Sending Money",
      href: "/help/articles/track-transfer",
    },
    {
      title: "What payment methods can I use?",
      category: "Payment Methods",
      href: "/help/articles/payment-methods",
    },
    {
      title: "How do I contact Glaxier Money support?",
      category: "About Glaxier Money",
      href: "/help/articles/contact-support",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-12 font-serif">Popular articles</h2>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {articles.map((article, idx) => (
            <Link key={idx} href={article.href} className="group cursor-pointer">
              <div className="bg-white rounded-xl border-2 border-slate-200 p-6 hover:border-felix-cyan hover:shadow-lg transition-all flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-felix-dark mb-1 uppercase tracking-wider">{article.category}</p>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-felix-dark transition-colors">
                    {article.title}
                  </h3>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-felix-dark group-hover:translate-x-1 transition-all flex-shrink-0 ml-4" />
              </div>
            </Link>
          ))}
        </div>

        {/* Contact Support CTA */}
        <div className="mt-16 text-center bg-felix-dark rounded-3xl p-12">
          <h3 className="text-3xl font-black text-white mb-4 font-serif">Still need help?</h3>
          <p className="text-white/90 mb-6 text-lg">Our support team is available 24/7 to assist you</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://wa.me/1234567890"
              className="inline-flex items-center justify-center bg-felix-cyan text-felix-dark hover:bg-felix-cyan-hover font-bold rounded-full px-8 py-4 cursor-pointer transition-all shadow-lg hover:shadow-xl"
            >
              Chat on WhatsApp
            </Link>
            <Link
              href="mailto:support@Glaxier Money.com"
              className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white/10 font-bold rounded-full px-8 py-4 cursor-pointer transition-all"
            >
              Email Support
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
