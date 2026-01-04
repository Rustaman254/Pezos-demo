"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

interface CountryData {
  name: string
  currency: string
  currencyCode: string
  rate: number
  flagEmoji: string
}

export function SendMoneyFAQ({ country }: { country: CountryData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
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
      question: "How do I track my transfer?",
      answer:
        "You'll receive real-time updates via WhatsApp about your transfer status. You can also check the status anytime by messaging our WhatsApp number.",
    },
    {
      question: "Is it safe to send money with Pezos?",
      answer:
        "Yes! We use bank-level encryption and security measures to protect your money and personal information. We're fully licensed and regulated.",
    },
    {
      question: `What do I need to send money to ${country.name}?`,
      answer:
        "You just need your WhatsApp number and your recipient's mobile number or bank account details. No app download required!",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl font-black text-center mb-4 font-serif">Frequently asked questions</h2>
        <p className="text-center text-slate-600 mb-12">
          Everything you need to know about sending money to {country.name}
        </p>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="font-bold text-slate-900 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-600 flex-shrink-0 transition-transform ${openIndex === idx ? "rotate-180" : ""}`}
                />
              </button>

              {openIndex === idx && <div className="px-6 pb-5 text-slate-600 leading-relaxed">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
