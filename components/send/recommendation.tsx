"use client"

export function RecommendationSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-[#b3fff5] rounded-[2.5rem] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
           <div className="relative z-10 max-w-xl">
              <h2 className="text-4xl md:text-5xl font-black text-[#003b2f] mb-6 leading-tight">
                El Sargento <br /> recommends it to you
              </h2>
              <p className="text-lg font-bold text-[#003b2f] opacity-80 mb-8">
                The fastest and safest way to send money home, according to the trust of thousands of families.
              </p>
              <button className="bg-[#003b2f] text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm shadow-xl shadow-[#003b2f]/20 hover:scale-105 transition-transform">
                Read review
              </button>
           </div>
           
           <div className="relative z-10 hidden lg:block">
              <div className="w-64 h-64 bg-[#003b2f]/10 rounded-full blur-[60px] absolute inset-0"></div>
              {/* This would be an image of the person recommending */}
              <div className="w-56 h-56 rounded-full bg-emerald-100 border-[12px] border-white shadow-2xl overflow-hidden relative">
                 <div className="w-full h-full bg-gradient-to-br from-emerald-200 to-emerald-400"></div>
              </div>
           </div>
        </div>
      </div>
    </section>
  )
}
