import Link from "next/link"
import { Shield, Send, Info, CreditCard, FileText, Users } from "lucide-react"

export function HelpCategories() {
  const categories = [
    {
      icon: Shield,
      title: "Fraud and risk",
      description: "All about risk and fraud protection",
      articleCount: "12 articles",
      href: "/help/categories/fraud-and-risk",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: Send,
      title: "Help with sending money",
      description: "All about transfers to Kenya, Uganda, and Tanzania",
      articleCount: "24 articles",
      href: "/help/categories/sending-money",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Info,
      title: "All about Glaxier Money",
      description: "Get all your questions about Glaxier Money answered",
      articleCount: "18 articles",
      href: "/help/categories/about-Glaxier Money",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: CreditCard,
      title: "Payment methods",
      description: "Learn about different ways to send money",
      articleCount: "10 articles",
      href: "/help/categories/payment-methods",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FileText,
      title: "Verification & Documents",
      description: "Identity verification and required documents",
      articleCount: "8 articles",
      href: "/help/categories/verification",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Users,
      title: "Account & Profile",
      description: "Managing your Glaxier Money account",
      articleCount: "15 articles",
      href: "/help/categories/account",
      color: "from-teal-500 to-blue-500",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-12 font-serif">Browse by category</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, idx) => (
            <Link key={idx} href={category.href} className="group cursor-pointer">
              <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 hover:border-felix-cyan hover:shadow-xl transition-all">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} mb-4`}
                >
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-felix-dark transition-colors">
                  {category.title}
                </h3>
                <p className="text-slate-600 mb-3 leading-relaxed">{category.description}</p>
                <p className="text-sm font-semibold text-felix-dark">{category.articleCount} →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
