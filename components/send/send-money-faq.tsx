"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
}

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
  faqs: FAQItem[]
}

export function SendMoneyFAQ({ country }: { country: CountryData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const defaultFaqs = [
    {
      question: `How long does it take to send money to ${country.name}?`,
      answer: `Transfers to ${country.name} are typically completed in seconds. Your recipient will receive the money in their mobile wallet or bank account almost instantly.`,
    },
    {
      question: "What are the fees for sending money?",
      answer:
        "Your first transaction is completely free! After that, we charge a transparent fee of $2.99 per transaction with no hidden costs.",
    },
    {
      question: "Is it safe to send money with Glaxier Money?",
      answer:
        "Yes! We use bank-level encryption and security measures to protect your money and personal information. We're fully licensed and regulated.",
    },
    {
      question: "How do I track my transfer?",
      answer:
        "You'll receive real-time updates via WhatsApp about your transfer status. You can also check the status anytime by messaging our WhatsApp number.",
    },
  ]

  const faqs = country.faqs && country.faqs.length > 0 ? country.faqs : defaultFaqs

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-[#003b2f] mb-4">Frequently asked questions</h2>
          <p className="text-xl text-slate-600">
            Everything you need to know about sending money to {country.name}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] border-2 border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="text-xl font-black text-[#003b2f] pr-4">{faq.question}</span>
                <ChevronDown
                  className={`h-6 w-6 text-slate-400 flex-shrink-0 transition-transform duration-300 ${openIndex === idx ? "rotate-180 text-felix-cyan" : ""}`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-8 pb-8 text-lg text-slate-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

