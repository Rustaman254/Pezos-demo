"use client"

import { Calculator } from "./calculator"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useCountryStore } from "@/lib/country-store"

const countries = [
  { code: "mx", name: "Mexico" },
  { code: "ke", name: "Kenya" },
  { code: "ph", name: "Philippines" },
  { code: "in", name: "India" },
  { code: "br", name: "Brazil" },
  { code: "gb", name: "United Kingdom" },
  { code: "co", name: "Colombia" },
  { code: "ng", name: "Nigeria" },
]

export function HeroSection() {
  const [currentCountryIndex, setCurrentCountryIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [animationState, setAnimationState] = useState<'entering' | 'exiting' | 'stable'>('stable')
  const { setCountryIndex, destCountries, isInteracting } = useCountryStore()

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      // Skip rotation if user is interacting with the calculator
      if (isInteracting) return

      setAnimationState("exiting")

      setTimeout(() => {
        setCurrentCountryIndex((prev) => {
          const nextIndex = (prev + 1) % countries.length
          // Try to sync with store if possible, but keep local state for hero visuals
          const storeIndex = destCountries.findIndex((c) => c.code === countries[nextIndex].code)
          if (storeIndex !== -1) setCountryIndex(storeIndex)
          return nextIndex
        })
        setAnimationState("entering")

        setTimeout(() => {
          setAnimationState("stable")
        }, 500)
      }, 500)
    }, 4000)
    return () => clearInterval(interval)
  }, [setCountryIndex, destCountries, isInteracting])

  if (!mounted) {
    return null
  }

  const currentCountry = countries[currentCountryIndex]

  // Animation classes for vertical slide (bottom to top)
  const getAnimationClasses = () => {
    switch (animationState) {
      case 'entering':
        return 'opacity-0 translate-y-4' // Start from bottom
      case 'stable':
        return 'opacity-100 translate-y-0 transition-all duration-500 ease-out'
      case 'exiting':
        return 'opacity-0 -translate-y-4 transition-all duration-500 ease-in' // Go to top
      default:
        return ''
    }
  }

  return (
    <section className="bg-[#00241B] relative overflow-hidden min-h-[90vh] flex flex-col pt-16">
      {/* Background gradient effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-teal-900/40 via-transparent to-transparent opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start justify-between gap-12 relative z-10 flex-1 w-full pb-20">
        {/* Left Content */}
        <div className="lg:w-[55%] text-white relative flex flex-col items-center lg:items-start text-center lg:text-left pt-8">
          {/* Top Icons */}
          <div className="flex items-center gap-6 mb-10 transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.4)]">
              <svg viewBox="0 0 24 24" fill="white" className="w-9 h-9">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <ArrowRight className="text-white h-10 w-10 opacity-80" />
            <div className={`w-16 h-16 rounded-full overflow-hidden border-4 border-white/10 flex items-center justify-center bg-white shadow-xl ${getAnimationClasses()}`}>
              <img
                key={currentCountry.code}
                src={`https://flagicons.lipis.dev/flags/4x3/${currentCountry.code}.svg`}
                alt={currentCountry.name}
                className="w-full h-full object-cover scale-150"
              />
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1] max-w-3xl drop-shadow-sm min-h-[3.3em] lg:min-h-[2.2em]">
            Sending love to <br />
            <span className={`inline-block ${getAnimationClasses()}`} style={{ color: '#3DFBE2' }}>
              {currentCountry.name}
            </span>
            <br className="lg:hidden" /> and the world.
          </h1>

          <p className="text-xl md:text-2xl text-white/80 max-w-xl mb-12 leading-relaxed font-medium">
            Send money anywhere in the world in seconds with just a WhatsApp message
          </p>

          {/* Athletes Image with Sponsor */}
          <div className="hidden lg:flex flex-col items-center mt-auto self-start relative -mb-28">
            <Image
              src="/images/image.png"
              width={700}
              height={450}
              alt="Glaxier Money Team Athletes"
              className="w-full h-auto object-contain"
              priority
            />
            <div className="flex items-center gap-4 mt-2 absolute bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/20 backdrop-blur-sm py-2 px-4 rounded-full border border-white/10">
              <span className="text-[10px] text-white font-bold uppercase tracking-[0.2em]">Official Sponsor</span>
              <div className="w-12 h-8 relative">
                <Image
                  src="/placeholder.svg"
                  alt="Sponsor Logo"
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Content - Calculator */}
        <div className="lg:w-[420px] w-full relative z-20 pt-8 flex justify-center">
          <Calculator />
        </div>
      </div>

      {/* Athletes Image - Mobile Only */}
      <div className="lg:hidden w-full relative h-[300px] mt-8 overflow-hidden">
        <Image
          src="/images/image.png"
          fill
          alt="Glaxier Money Team Athletes"
          className="object-cover object-top"
        />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/40 backdrop-blur-md py-2 px-4 rounded-full border border-white/10 whitespace-nowrap">
          <span className="text-[10px] text-white font-bold uppercase tracking-wider">Official Sponsor</span>
          <div className="w-10 h-6 relative">
            <Image
              src="/placeholder.svg"
              alt="Sponsor Logo"
              fill
              className="object-contain brightness-0 invert"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
