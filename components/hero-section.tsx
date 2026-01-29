"use client"

import { Calculator } from "./calculator"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useCountryStore } from "@/lib/country-store"

export function HeroSection() {
  const [currentCountryIndex, setCurrentCountryIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const { countryIndex, setCountryIndex, destCountries, fetchDestCountries } = useCountryStore()

  useEffect(() => {
    setMounted(true)
    fetchDestCountries()
  }, [fetchDestCountries])

  useEffect(() => {
    if (countryIndex !== undefined) {
      setCurrentCountryIndex(countryIndex)
    }
  }, [countryIndex])

  useEffect(() => {
    const interval = setInterval(() => {
      if (destCountries.length > 0) {
        const nextIndex = (currentCountryIndex + 1) % destCountries.length
        setCurrentCountryIndex(nextIndex)
        setCountryIndex(nextIndex)
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [currentCountryIndex, setCountryIndex, destCountries.length])

  if (!mounted) {
    return null
  }

  const safeIndex = (destCountries.length > 0) ? (currentCountryIndex % destCountries.length) : 0
  const currentCountry = destCountries[safeIndex] || { code: 'ke', name: 'Kenya' }

  return (
    <section className="bg-felix-dark relative overflow-hidden min-h-screen flex flex-col">
      {/* Background gradient effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-teal-900/40 via-transparent to-transparent opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-12 lg:gap-20 relative z-10 w-full flex-grow !pt-[12px]">

        {/* Left Content - Text & Image */}
        <div className="w-full lg:w-1/2 text-white relative flex flex-col justify-start h-full lg:mb-0">

          <div className="mb-auto">
            {/* Header Info */}
            <div className="flex items-center gap-4 mb-2">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-lg">
                <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6 md:w-8 md:h-8">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <ArrowRight className="text-white/60 h-6 w-6 md:h-8 md:w-8" />
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-4 border-white/10 flex items-center justify-center bg-white shadow-lg relative">
                <img
                  src={`https://flagicons.lipis.dev/flags/4x3/${currentCountry.code}.svg`}
                  alt={currentCountry.name}
                  className="w-full h-full object-cover transform scale-110"
                />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Send money instantly to{' '}
              <span
                key={currentCountry.code}
                className="animate-in slide-in-from-bottom-6 fade-in duration-500 inline-block text-[#3dfbe2]"
              >
                {currentCountry.name}.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-lg mb-8 leading-relaxed">
              Send money in seconds with just a WhatsApp message. Safe, secure, and instant.
            </p>
          </div>

          {/* Hero Image - Flush Bottom */}
          <div className="w-full relative z-0 flex justify-center lg:justify-start">
            <Image
              src="/images/image.png"
              width={800}
              height={500}
              alt="Pezos Team"
              className="w-full lg:w-[110%] max-w-none h-auto object-cover object-top -ml-4 lg:-ml-10"
              priority
            />
          </div>
        </div>

        {/* Right Content - Calculator */}
        <div className="w-full lg:w-[480px] relative z-20 flex justify-center lg:justify-end pb-10 lg:pb-32">
          <Calculator />
        </div>

      </div>
    </section>
  )
}
