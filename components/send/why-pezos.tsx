import { MessageCircle, CreditCard, Send } from "lucide-react"

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
}

export function WhyGlaxier Money({ country }: { country: CountryData }) {
  const steps = [
    {
      number: "1",
      title: "Tell us the amount and who receives it",
      description: `Simply send a message to us on WhatsApp to start your transfer to ${country.name}.`,
    },
    {
      number: "2",
      title: "Complete payment in the browser",
      description: "Pay for your transfer using your debit card or bank account securely.",
    },
    {
      number: "3",
      title: "Money is delivered instantly",
      description: "Your money is delivered instantly to your recipient's favorite payout method.",
    },
  ]

  return (
    <section className="py-24 bg-[#ede8e1]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-black text-[#003b2f] mb-6 leading-tight">
              Send money from the United States to {country.name} in <br />
              <span className="text-[#00b09b]">Just 3 steps</span>
            </h2>
            <button className="bg-[#003b2f] text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest mt-4">
              How it works
            </button>
          </div>

          <div className="lg:w-2/3 space-y-6 w-full">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start shadow-sm border border-slate-100 group hover:shadow-lg transition-all">
                <div className="text-5xl font-black text-[#003b2f]/10 group-hover:text-[#00b09b]/20 transition-colors">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#003b2f] mb-3">{step.title}</h3>
                  <p className="text-lg text-slate-500 font-medium leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


