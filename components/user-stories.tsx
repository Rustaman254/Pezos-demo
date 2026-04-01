import { Play } from "lucide-react"

const stories = [
  {
    name: "Christian R.",
    location: "Nairobi, KE",
    code: "ke",
    image: "/young-black-man-portrait.jpg",
    quote: "We send money to my mom every month without fail.",
  },
  {
    name: "Abebe B.",
    location: "Addis Ababa, ET",
    code: "et",
    image: "/smiling-black-man-portrait.jpg",
    quote: "The fastest way to send money back home to Ethiopia.",
  },
  {
    name: "John D.",
    location: "Lagos, NG",
    code: "ng",
    image: "/smiling-black-woman.png",
    quote: "Glaxier Money is incredibly reliable for my business transfers.",
  },
  {
    name: "Joselito O.",
    location: "Kampala, UG",
    code: "ug",
    image: "/young-black-woman-portrait.jpg",
    quote: "Easy to use, and the rates are always the best.",
  },
  {
    name: "Manolo D.",
    location: "Dar es Salaam, TZ",
    code: "tz",
    image: "/young-black-man-portrait.jpg",
    quote: "Great customer support and instant transfers.",
  },
]

export function UserStories() {
  return (
    <section className="bg-slate-50/50 pb-24 pt-16 overflow-hidden">
      <div className="flex gap-6 overflow-x-auto px-12 pb-12 no-scrollbar snap-x">
        {stories.map((story, i) => (
          <div
            key={i}
            className={`
              relative w-[280px] h-[380px] rounded-3xl overflow-hidden flex-shrink-0 snap-center cursor-pointer group
              ${i === 2 ? "w-[320px]" : ""} 
            `}
          >
            <img
              src={story.image || "/placeholder.svg"}
              alt={story.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Flag Badge */}
            <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-full overflow-hidden flex items-center justify-center shadow-lg z-20 border-2 border-white">
              <img
                src={`https://flagicons.lipis.dev/flags/4x3/${story.code}.svg`}
                alt={story.location}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-20">
              {i === 2 ? (
                // Highlighted Center Card Content
                <div className="bg-felix-cyan text-felix-dark p-6 rounded-2xl -mx-2 -mb-2 shadow-xl">
                  <h3 className="text-2xl font-black leading-tight mb-2">{story.quote}</h3>
                  <div className="font-bold text-sm">
                    {story.name} <span className="font-normal opacity-70 ml-1">{story.location}</span>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold mb-1">{story.name}</h3>
                  <p className="text-sm opacity-80 mb-2">{story.location}</p>
                </>
              )}
            </div>

            {/* Play Button Overlay if it's a video story */}
            {i !== 2 && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                  <Play className="h-5 w-5 fill-white text-white" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
