"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function PartnershipTabs() {
  const [activeTab, setActiveTab] = useState<"us" | "latam" | "infrastructure">("us")

  const tabs = [
    { id: "us" as const, label: "US Partnerships" },
    { id: "latam" as const, label: "East Africa Partnerships" },
    { id: "infrastructure" as const, label: "Infrastructure Partnerships" },
  ]

  const content = {
    us: {
      title: "Embed cross-border payments directly into your product",
      description:
        "Pezos enables financial institutions and fintech platforms in the U.S. to offer cross-border remittances natively within their apps. By integrating the Pezos Send button, users can send money to East Africa through WhatsApp securely and in seconds. We handle messaging, compliance, and delivery so you can focus on engagement and retention.",
      benefits: [
        "Drive user engagement and stickiness",
        "Offer high-value features with low lift",
        "Keep users in your ecosystem",
        "Unlock new monetization opportunities",
        "Seamless WhatsApp experience",
      ],
    },
    latam: {
      title: "Let users request remittances directly from your platform",
      description:
        "Pezos partners with financial platforms in East Africa to embed a Request button that lets users initiate a request for remittances from the U.S. through an intuitive, chat-based experience. We handle the full transaction rail, from reception to delivery and KYC sender settlement while you strengthen user relationships.",
      benefits: [
        "Enable cross-border inflows",
        "Add value and stickiness to your app",
        "Provide users with a secure and intuitive request flow",
        "Boost wallet or account funding",
        "In-between collaboration to growth",
      ],
    },
    infrastructure: {
      title: "Support the rails behind every transaction",
      description:
        "Pezos partners with infrastructure providers to power the full remittance flow, from payments and delivery to settlement and compliance. We connect partners to scalable remittance flows with reliable integration points and expanding distribution across Africa.",
      benefits: [
        "Access to recurring cross-border transaction volume",
        "Seamless integration with modern APIs",
        "Expansion opportunities across partner networks",
        "Strong use cases and proven demand",
        "Collaboration across compliance, payments, and delivery",
      ],
    },
  }

  const currentContent = content[activeTab]

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-balance">Ways to partner with Pezos</h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-felix-dark text-white shadow-lg"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-slate-50 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">{currentContent.title}</h3>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">{currentContent.description}</p>

          <div className="mb-8">
            <p className="font-semibold text-slate-900 mb-4">Benefits:</p>
            <ul className="space-y-3">
              {currentContent.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-felix-cyan flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-8 py-6 text-lg cursor-pointer transition-all shadow-lg hover:shadow-xl">
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  )
}
