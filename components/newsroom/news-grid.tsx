import Image from "next/image"
import Link from "next/link"

export function NewsGrid() {
  const articles = [
    {
      title: "Glaxier Money Fintech Innovation Summit 2025",
      description:
        "Glaxier Money, a leading fintech in East African remittances, featured at the Innovation Summit showcasing groundbreaking mobile money integration and instant transfers transforming the global financial sector.",
      image: "/blog-stripe-tour.jpg",
      author: "Sarah Wanjiru",
      date: "Jan 2025",
      slug: "innovation-summit-2025",
      featured: true,
    },
    {
      title: "M-Pesa Partnership Expansion",
      description:
        "Glaxier Money expands its partnership with M-Pesa to provide seamless money transfers across East Africa with instant delivery and competitive rates.",
      image: "/blog-mpesa-partnership.jpg",
      author: "James Omondi",
      date: "Dec 2024",
      slug: "mpesa-partnership",
    },
    {
      title: "Equity Bank Integration",
      description:
        "New direct integration with Equity Bank enables faster deposits and withdrawals for customers sending money to Kenya and Uganda.",
      image: "/blog-equity-bank.jpg",
      author: "Mary Kamau",
      date: "Nov 2024",
      slug: "equity-bank-integration",
    },
    {
      title: "Monthly News - November 2024",
      description:
        "Catch up on all the latest updates, features, and improvements we rolled out in November to make your money transfers even better.",
      image: "/blog-november-news.jpg",
      author: "Peter Mwangi",
      date: "Nov 2024",
      slug: "nov24",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Featured Article */}
      {articles[0] && (
        <Link href={`/newsroom/${articles[0].slug}`} className="block group cursor-pointer">
          <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-3xl overflow-hidden p-8 md:p-12">
            <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden">
              <Image
                src={articles[0].image || "/placeholder.svg"}
                alt={articles[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-black mb-4 group-hover:text-felix-cyan transition-colors">
                {articles[0].title}
              </h2>
              <p className="text-white/90 mb-6 leading-relaxed">{articles[0].description}</p>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-full bg-white/20" />
                <span className="font-medium">{articles[0].author}</span>
                <span className="text-white/60">-</span>
                <span className="text-white/60">{articles[0].date}</span>
              </div>
            </div>
          </div>
        </Link>
      )}

      {/* Grid of Articles */}
      <div className="grid md:grid-cols-3 gap-6">
        {articles.slice(1).map((article) => (
          <Link key={article.slug} href={`/newsroom/${article.slug}`} className="group cursor-pointer">
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-felix-dark transition-colors">
                  {article.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4 line-clamp-3">{article.description}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="w-6 h-6 rounded-full bg-slate-200" />
                  <span className="font-medium text-slate-700">{article.author}</span>
                  <span>-</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
