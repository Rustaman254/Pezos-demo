import { Star } from "lucide-react"

const reviews = [
  {
    name: "Jaime Luna",
    initial: "J",
    bg: "bg-green-100",
    text: "Very fast and safe, I like the confidence it makes you feel in each shipment and offers a better payment per dollar.",
  },
  {
    name: "Norma Quezada",
    image: "/placeholder.svg?height=40&width=40&text=NQ",
    text: "Sending money through Felix Pago is a very simple process, the instructions are easy to understand and the cost for shipments is good.",
  },
  {
    name: "Jose Cuevas",
    initial: "J",
    bg: "bg-gray-100",
    text: "The first shipment was Very easy, I was surprised, the second shipment I tried to make, I found many obstacles asking for more information...",
  },
  {
    name: "Oscar Ramos",
    initial: "O",
    bg: "bg-orange-100",
    text: "It is very good because it makes it easy for me to make a quick and safe shipment from anywhere I am without the need to visit an agency.",
  },
  {
    name: "Grace Mutua",
    initial: "G",
    bg: "bg-blue-100",
    text: "The best exchange rate I have found! My family in Nairobi received the M-Pesa transfer instantly. Asante sana Felix!",
  },
]

export function ReviewsSection() {
  return (
    <section className="bg-white py-20 overflow-hidden border-b border-slate-50">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-4xl md:text-5xl font-serif-heading font-bold text-center text-slate-900">
          What they say about
          <br />
          Pezos
        </h2>
      </div>

      <div className="relative w-full">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling container */}
        <div className="flex animate-scroll hover:pause gap-6 w-max px-6">
          {[...reviews, ...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="w-[350px] bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col flex-shrink-0 cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {review.image ? (
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <img
                        src={review.image || "/placeholder.svg"}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-slate-600 font-bold ${review.bg}`}
                    >
                      {review.initial}
                    </div>
                  )}
                  <span className="font-medium text-slate-900">{review.name}</span>
                </div>
                <Star className="h-5 w-5 text-felix-dark fill-felix-dark" />
              </div>

              <div className="flex gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed flex-grow">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
