"use client"

import { Button } from "@/components/ui/button"

interface StepsSectionProps {
  onOpenCalculator?: () => void
}

export function StepsSection({ onOpenCalculator }: StepsSectionProps) {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-serif-heading">
              Send money from
              <br />
              the US in just 3 steps
            </h2>
            <Button
              onClick={onOpenCalculator}
              className="bg-felix-dark text-white hover:bg-felix-dark/90 rounded-full px-8 py-6 text-lg font-bold cursor-pointer shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              Start free transaction
            </Button>
          </div>

          <div className="space-y-8">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex gap-6 hover:shadow-md transition-shadow"
              >
                <div className="text-6xl font-black text-slate-900 leading-none shrink-0">{step}</div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {step === 1 && "Start a chat with Pezos on WhatsApp"}
                    {step === 2 && "Answer some information about the transaction"}
                    {step === 3 && "Pay and go! Your money will be sent instantly"}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step === 1 &&
                      "You don't need to download any additional apps and it's easier to use than any other service. You'll only need your WhatsApp."}
                    {step === 2 &&
                      "Start the conversation with Pezos, indicate the amount you want to send, who you want to send it to and the payment method you will use."}
                    {step === 3 &&
                      "The beneficiary receives the money in their local currency immediately to a bank account or the next day for in-store pickup."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Country Route Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#e0ded9] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#d5d3ce] transition-colors group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
              🇰🇪
            </div>
            <span className="text-xl font-bold text-slate-900">Send to Kenya</span>
          </div>
          <div className="bg-[#e0ded9] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#d5d3ce] transition-colors group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
              🇺🇬
            </div>
            <span className="text-xl font-bold text-slate-900">Send to Uganda</span>
          </div>
          <div className="bg-[#e0ded9] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#d5d3ce] transition-colors group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
              🇹🇿
            </div>
            <span className="text-xl font-bold text-slate-900">Send to Tanzania</span>
          </div>
          <div className="bg-[#e0ded9] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#d5d3ce] transition-colors group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
              🇷🇼
            </div>
            <span className="text-xl font-bold text-slate-900">Send to Rwanda</span>
          </div>
          <div className="bg-[#e0ded9] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#d5d3ce] transition-colors group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
              🇪🇹
            </div>
            <span className="text-xl font-bold text-slate-900">Send to Ethiopia</span>
          </div>
          <div className="bg-[#e0ded9] rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-[#d5d3ce] transition-colors group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
              🇸🇸
            </div>
            <span className="text-xl font-bold text-slate-900">Send to South Sudan</span>
          </div>
        </div>
      </div>
    </section>
  )
}
