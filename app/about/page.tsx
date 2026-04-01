import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner />
      <Navbar />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-black mb-6 font-serif text-center">About Glaxier Money</h1>
            <p className="text-xl text-slate-600 mb-12 text-center leading-relaxed">
              Making money transfers to East Africa fast, affordable, and accessible for everyone.
            </p>

            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-4 font-serif">Our Mission</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  At Glaxier Money, we believe that sending money to your loved ones in East Africa should be simple, fast, and
                  affordable. We're building the future of remittances by leveraging technology to eliminate unnecessary
                  fees and delays that have plagued the industry for decades.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 font-serif">Why We Exist</h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Millions of people work hard to support their families back home in Kenya, Uganda, Tanzania, and
                  beyond. Traditional money transfer services charge high fees and take days to process transfers. We
                  built Glaxier Money to change that by offering instant transfers at transparent, low costs through the
                  platform you already use: WhatsApp.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-4 font-serif">Our Values</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Transparency",
                      description: "No hidden fees, no surprises. You always know exactly what you're paying.",
                    },
                    {
                      title: "Speed",
                      description: "Money arrives in seconds, not days. Your family gets support when they need it.",
                    },
                    {
                      title: "Security",
                      description: "Bank-level encryption and compliance to keep your money and data safe.",
                    },
                    {
                      title: "Accessibility",
                      description: "Send money through WhatsApp - no app download, no complicated processes.",
                    },
                  ].map((value, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-2xl p-6">
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-slate-600">{value.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-felix-dark rounded-3xl p-12 text-center text-white">
                <h2 className="text-3xl font-bold mb-4 font-serif">Join Our Team</h2>
                <p className="text-lg mb-6 text-white/90">
                  We're always looking for talented people who share our mission of making remittances accessible.
                </p>
                <a
                  href="/careers"
                  className="inline-block bg-felix-cyan text-felix-dark hover:bg-felix-cyan-hover font-bold rounded-full px-8 py-4 cursor-pointer transition-all shadow-lg hover:shadow-xl"
                >
                  View Open Positions
                </a>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
