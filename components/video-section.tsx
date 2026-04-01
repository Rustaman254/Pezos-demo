"use client"

import { Play } from "lucide-react"
import Image from "next/image"

interface VideoSectionProps {
  onOpenCalculator?: () => void
}

export function VideoSection({ onOpenCalculator }: VideoSectionProps) {
  return (
    <section className="bg-white py-24 px-6 border-b border-slate-50">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
        <div className="w-full text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif-heading font-bold text-slate-900 mb-6">Meet the new Glaxier Money</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            We invite you to discover the new image of Glaxier Money, with our champion ambassador, like you've never seen them
            before.
          </p>
          <button
            onClick={onOpenCalculator}
            className="inline-block text-felix-dark font-bold underline decoration-2 underline-offset-4 hover:text-felix-dark-hover mb-4 cursor-pointer"
          >
            Start free transaction
          </button>
        </div>

        <div className="w-full max-w-5xl">
          <div className="relative rounded-3xl overflow-hidden aspect-video bg-gray-900 shadow-xl group cursor-pointer">
            <Image
              src="/placeholder.svg?height=720&width=1280&text=Champion+Ambassador+Video"
              alt="Champion Ambassador Video"
              width={1280}
              height={720}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white group-hover:scale-110 transition-transform">
                <Play className="h-6 w-6 text-white fill-white ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
