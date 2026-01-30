"use client"

export function BusinessLogos() {
    const logos = [
        "Mercado Pago", "Nu", "Kavak", "Libertad", "Spin", "PayJoy", "Walmart"
    ]

    return (
        <section className="bg-felix-dark py-20 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
                <h2 className="text-white/60 font-bold text-xl uppercase tracking-widest text-center">
                    Trusted by forward-thinking companies across the world
                </h2>
                <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-12 opacity-80">
                    {logos.map((logo) => (
                        <div key={logo} className="text-white text-3xl font-black italic tracking-tighter opacity-70 hover:opacity-100 transition-opacity whitespace-nowrap">
                            {logo.toUpperCase()}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
