import { MessageCircle, Shield, Palette, Zap, Code, Eye } from "lucide-react"

export function WhyPezos() {
  const features = [
    {
      icon: MessageCircle,
      title: "Intuitive",
      description: "A WhatsApp-native experience users already love",
    },
    {
      icon: Shield,
      title: "Secure",
      description: "Built with bank-level security and compliance in every market we serve",
    },
    {
      icon: Palette,
      title: "Customizable",
      description: "Conversational flow adaptable to your brand",
    },
    {
      icon: Zap,
      title: "Fast",
      description: "Transactions in real time and in seconds",
    },
    {
      icon: Code,
      title: "Easy integration",
      description: "Developer-friendly tools to go live in record time.",
    },
    {
      icon: Eye,
      title: "Transparent",
      description: "Full visibility into partnership data and performance",
    },
  ]

  return (
    <section className="py-16 md:py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-balance">Why use Pezos?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl hover:shadow-lg transition-all cursor-pointer group">
              <feature.icon className="h-10 w-10 text-felix-cyan mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
