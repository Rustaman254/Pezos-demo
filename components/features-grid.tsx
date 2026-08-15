"use client"

import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FeaturesGridProps {
  onOpenCalculator?: () => void
}

export function FeaturesGrid({ onOpenCalculator }: FeaturesGridProps) {
  return (
    <section className="bg-slate-50/50 py-24 px-6 border-y border-slate-100">
      <div className="max-w-[95%] mx-auto space-y-8">
        {/* Row 1: Ambassador Recommendation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-purple-600 relative min-h-[400px] rounded-3xl overflow-hidden flex items-end p-8 group cursor-pointer">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent z-10" />

            <img
              src="/smiling-black-man-portrait.jpg"
              alt="Ambassador"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="relative z-20 w-full">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 text-purple-600 shadow-lg">
                <Play className="h-5 w-5 fill-current" />
              </div>
            </div>
          </div>

          <div className="bg-felix-cyan p-12 rounded-3xl flex flex-col justify-center items-start">
            <h3 className="text-4xl md:text-5xl font-black text-felix-dark mb-6 leading-tight font-serif-heading">
              The Captain
              <br />
              recommends it
            </h3>
            <p className="text-felix-dark/80 text-lg mb-8 max-w-md font-medium">
              More than 300,000 African migrants use Glaxier Money to send money home.
            </p>
            <Button
              onClick={onOpenCalculator}
              className="bg-felix-dark text-white hover:bg-felix-dark/90 rounded-full px-8 py-6 text-lg font-bold cursor-pointer shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Start free transaction
            </Button>
          </div>
        </div>

        {/* Row 2: Speed + WhatsApp */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-white rounded-3xl p-10 flex flex-col justify-between border border-slate-100 relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="relative z-10 w-full md:w-3/4">
              <h3 className="text-3xl font-black text-slate-900 mb-4 font-serif-heading">
                Your money
                <br />
                arrives in
                <br />
                seconds
              </h3>
              <p className="text-slate-600 font-medium">
                Like magic, your deposits are immediately reflected in the beneficiary's account
              </p>
            </div>
            <div className="mt-8 relative z-10">
              <Button
                onClick={onOpenCalculator}
                variant="secondary"
                className="rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold cursor-pointer transition-colors"
              >
                Start free transaction
              </Button>
            </div>
            {/* Top Right Decorative Image */}
            <div className="absolute top-6 right-2 md:-right-2 w-32 h-32 md:w-48 md:h-48 transition-transform group-hover:scale-105 duration-500">
              <img src="/images/money-transfer-phones.png" alt="Money transfer" className="w-full h-full object-contain" />
            </div>
          </div>

          <div className="lg:col-span-3 bg-felix-green rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between relative overflow-hidden group">
            <div className="flex-1 relative z-10">
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-serif-heading">
                Everything
                <br />
                through
                <br />
                WhatsApp
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                  alt="WhatsApp"
                  className="inline-block w-8 h-8 ml-2 mb-1"
                />
              </h3>
              <p className="text-slate-800/80 font-medium mb-8 max-w-xs">
                As fast as sending a message, you don't need to line up or download apps
              </p>
              <Button className="bg-felix-dark text-white hover:bg-felix-dark/90 rounded-full px-8 font-bold cursor-pointer shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Send via WhatsApp
              </Button>
            </div>
            {/* Phone Mockup Placeholder */}
            <div className="w-64 h-[400px] bg-white rounded-[2rem] border-8 border-slate-900 shadow-xl relative mt-8 md:mt-0 md:absolute md:-right-8 md:-bottom-20 rotate-[-5deg] transition-transform group-hover:rotate-0 duration-500">
              <div className="bg-slate-100 h-full w-full rounded-[1.5rem] p-4 flex flex-col gap-3">
                <div className="bg-green-100 p-2 rounded-lg self-end max-w-[80%] text-xs">
                  I need to send 200 USD to Kenya 🇰🇪
                </div>
                <div className="bg-white p-2 rounded-lg self-start max-w-[80%] text-xs shadow-sm">
                  That will be 25,900 KES. Who is the recipient?
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: 24/7 + Pay as you want */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-felix-dark rounded-3xl p-10 flex flex-col md:flex-row items-center overflow-hidden relative group">
            <div className="flex-1 z-10">
              <h3 className="text-3xl md:text-4xl font-black text-white mb-4 font-serif-heading">
                Available 24/7 for
                <br />
                you
              </h3>
              <p className="text-slate-300 font-medium mb-8">
                Our service is available 24 hours a day with personalized attention when you need it
              </p>
              <Button
                onClick={onOpenCalculator}
                className="bg-transparent border border-white text-white hover:bg-white hover:text-felix-dark rounded-full px-8 font-bold cursor-pointer transition-colors"
              >
                Start free transaction
              </Button>
            </div>
            <div className="w-full md:w-1/2 mt-8 md:mt-0 flex justify-center relative">
              <div className="w-48 h-48 md:w-64 md:h-64 transition-transform group-hover:scale-105 duration-500">
                <img src="/images/support-24-7.png" alt="24/7 Support" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          <div className="bg-[#e6dcc8] rounded-3xl p-10 flex flex-col md:flex-row items-center overflow-hidden relative group">
            <div className="flex-1 z-10">
              <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-serif-heading">
                Pay as you
                <br />
                want
              </h3>
              <p className="text-slate-700 font-medium mb-8">
                With card or cash, online or in thousands of physical stores
              </p>
              <Button
                onClick={onOpenCalculator}
                className="bg-felix-dark text-white hover:bg-felix-dark/90 rounded-full px-8 font-bold cursor-pointer shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                Start free transaction
              </Button>
            </div>
            <div className="w-full md:w-1/2 mt-8 md:mt-0 flex justify-center relative">
              <div className="w-48 h-48 md:w-64 md:h-64 transition-transform group-hover:scale-105 duration-500">
                <img src="/images/pay-as-you-want.png" alt="Pay as you want" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
