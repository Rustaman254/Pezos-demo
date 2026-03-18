"use client"

interface Partner {
  name: string
  logo?: string
}

interface CountryData {
  name: string
  partners: Partner[]
  receivingPlaces?: string
}

export function PayoutPartners({ country }: { country: CountryData }) {
  if (!country.partners || country.partners.length === 0) return null

  const displayPartners = country.partners

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] p-12 md:p-16 shadow-xl border border-slate-100">
            <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-[#003b2f] mb-4">
                More than <span className="text-[#00b09b]">{country.receivingPlaces || "50,000"}</span> places to <br /> receive money in {country.name}
            </h2>
            <p className="text-lg text-slate-400 font-medium">Choose where your loved ones will receive their money</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {displayPartners.map((partner, idx) => (
                <div
                key={idx}
                className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-[#00b09b]/30 transition-all group"
                >
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-black text-[#003b2f] opacity-30">
                        {partner.name.substring(0, 1)}
                    </span>
                </div>
                <span className="font-black text-[#003b2f] text-xs uppercase tracking-tighter truncate">
                    {partner.name}
                </span>
                </div>
            ))}
            </div>
            
            <div className="mt-12 text-center">
                <button className="bg-[#00b09b] text-white font-black px-8 py-3 rounded-full text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-[#00b09b]/20">
                    See more
                </button>
            </div>
        </div>
      </div>
    </section>
  )
}

