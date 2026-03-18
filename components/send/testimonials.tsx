"use client"

import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Juan R.",
      stars: 5,
      content: "La mejor opción para enviar dinero a México. Súper rápido y seguro.",
      type: "Enviado a México",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
      name: "Maria S.",
      stars: 5,
      content: "Me encanta que no tengo que bajar ninguna app, todo por WhatsApp.",
      type: "Enviado a Colombia",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
      name: "Carlos T.",
      stars: 5,
      content: "Excelente tipo de cambio y servicio al cliente de primera.",
      type: "Enviado a Honduras",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
        name: "Elena P.",
        stars: 5,
        content: "Muy confiable, mi dinero llega en segundos. Recomendado 100%.",
        type: "Enviado a México",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-[#003b2f] text-center mb-16">
          What they say about <span className="text-[#00b09b]">Félix</span>
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#00b67a] text-[#00b67a]" />
                ))}
              </div>
              <p className="text-sm font-bold text-[#003b2f] mb-6">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <img 
                  src={t.image} 
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-black text-[#003b2f]">{t.name}</span>
                  <span className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-tighter">{t.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
