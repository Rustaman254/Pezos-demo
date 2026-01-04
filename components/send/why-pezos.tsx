import { Clock, Shield, DollarSign, Smartphone } from "lucide-react"

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
}

export function WhyPezos({ country }: { country: CountryData }) {
  const features = [
    {
      icon: Clock,
      title: "Instant transfers",
      description: `Send money to ${country.name} in seconds. Your loved ones receive it almost immediately.`,
    },
    {
      icon: Shield,
      title: "Safe and secure",
      description: "Bank-level security with encryption to protect your money and personal information.",
    },
    {
      icon: DollarSign,
      title: "Low fees",
      description: "Transparent pricing with no hidden costs. First transfer is completely free.",
    },
    {
      icon: Smartphone,
      title: "Easy via WhatsApp",
      description: "Send money directly through WhatsApp. No app download required.",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4 font-serif">Why send with Pezos?</h2>
        <p className="text-center text-slate-600 mb-12 text-lg">The fastest way to send money to {country.name}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-felix-cyan/10 mb-4">
                <feature.icon className="w-8 h-8 text-felix-dark" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
