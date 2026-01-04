import { Button } from "@/components/ui/button"
import { ArrowRight, Code2 } from "lucide-react"

export function ApiSection() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-felix-dark to-felix-dark/90">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <Code2 className="h-16 w-16 text-felix-cyan mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 text-balance">
          Explore the Pezos API and start building today
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
          Built for speed and flexibility, the Pezos API lets you embed remittance flows with minimal effort, so you can
          launch, scale, and iterate faster.
        </p>
        <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-8 py-6 text-lg cursor-pointer transition-all shadow-lg hover:shadow-xl">
          View API Docs <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  )
}
