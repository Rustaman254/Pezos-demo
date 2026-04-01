import { TopBanner } from "@/components/top-banner"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Briefcase, MapPin } from "lucide-react"

export default function CareersPage() {
  const openings = [
    {
      title: "Senior Backend Engineer",
      location: "Remote (US/Kenya)",
      type: "Full-time",
      department: "Engineering",
    },
    {
      title: "Product Designer",
      location: "Remote",
      type: "Full-time",
      department: "Design",
    },
    {
      title: "Customer Success Manager",
      location: "Nairobi, Kenya",
      type: "Full-time",
      department: "Customer Success",
    },
    {
      title: "Compliance Officer",
      location: "Remote (US)",
      type: "Full-time",
      department: "Legal & Compliance",
    },
    {
      title: "Marketing Manager",
      location: "Remote",
      type: "Full-time",
      department: "Marketing",
    },
    {
      title: "Data Analyst",
      location: "Remote",
      type: "Full-time",
      department: "Data",
    },
  ]

  return (
    <main className="min-h-screen bg-white font-sans">
      <TopBanner />
      <Navbar />

      <div className="w-full md:w-[80%] mx-auto flex flex-col gap-0 md:my-12">
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-black mb-6 font-serif text-center">Careers at Glaxier Money</h1>
            <p className="text-xl text-slate-600 mb-16 text-center leading-relaxed max-w-3xl mx-auto">
              Join our mission to make money transfers accessible and affordable for millions across East Africa.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { title: "Remote-first", description: "Work from anywhere in the world" },
                { title: "Competitive pay", description: "Market-rate salaries and equity" },
                { title: "Impact", description: "Help millions send money home" },
              ].map((benefit, idx) => (
                <div key={idx} className="bg-slate-50 rounded-2xl p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.description}</p>
                </div>
              ))}
            </div>

            <h2 className="text-4xl font-black mb-8 font-serif">Open Positions</h2>

            <div className="space-y-4">
              {openings.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-white border-2 border-slate-200 rounded-2xl p-6 hover:border-felix-cyan hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-slate-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4" />
                          <span>{job.type}</span>
                        </div>
                        <span className="px-3 py-1 bg-felix-cyan/10 text-felix-dark rounded-full text-sm font-semibold">
                          {job.department}
                        </span>
                      </div>
                    </div>
                    <button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan-hover font-bold rounded-full px-6 py-3 cursor-pointer transition-all shadow-sm hover:shadow-md">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
