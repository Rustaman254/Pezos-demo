import {
  siWesternunion,
  siGooglepay,
  siMoneygram,
  siPaypal,
  siWise,
  siRevolut,
  siAirtel,
  siVisa,
  siMastercard,
  siApplepay,
} from "simple-icons/icons"

export function TrustedCompanies() {
  const companies = [
    { name: "Western Union", icon: siWesternunion, color: "default" },
    { name: "Google Pay", icon: siGooglepay, color: "default" },
    { name: "MoneyGram", icon: siMoneygram, color: "default" },
    { name: "PayPal", icon: siPaypal, color: "default" },
    { name: "Wise", icon: siWise, color: "default" },
    { name: "Revolut", icon: siRevolut, color: "default" },
    { name: "Visa", icon: siVisa, color: "default" },
    { name: "Mastercard", icon: siMastercard, color: "default" },
    { name: "Apple Pay", icon: siApplepay, color: "default" },
    { name: "Airtel", icon: siAirtel, color: "default" },
  ]

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
          Trusted by forward-thinking companies across the world
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {companies.map((company, i) => (
            <div
              key={i}
              className="flex items-center justify-center p-6 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer h-28 group"
            >
              <svg
                role="img"
                viewBox="0 0 24 24"
                className="h-10 w-10 fill-slate-400 group-hover:fill-slate-900 transition-colors"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d={company.icon.path} />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
