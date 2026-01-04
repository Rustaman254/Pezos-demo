export function TrustedCompanies() {
  const companies = [
    { name: "M-Pesa", logo: "/logos/mpesa.jpg" },
    { name: "Equity Bank", logo: "/logos/equity.jpg" },
    { name: "KCB", logo: "/logos/kcb.jpg" },
    { name: "Airtel Money", logo: "/logos/airtel.jpg" },
    { name: "Safaricom", logo: "/logos/safaricom.jpg" },
    { name: "NCBA", logo: "/logos/ncba.jpg" },
  ]

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">
          Trusted by forward-thinking companies across the world
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {companies.map((company, i) => (
            <div
              key={i}
              className="flex items-center justify-center p-6 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer h-28"
            >
              <img
                src={company.logo || "/placeholder.svg"}
                alt={`${company.name} logo`}
                className="h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
