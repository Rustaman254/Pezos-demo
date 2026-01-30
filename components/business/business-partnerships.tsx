"use client"

import { useState } from "react"
import Image from "next/image"
import { CheckIcon } from "@heroicons/react/24/outline"

export function BusinessPartnerships() {
    const [activeTab, setActiveTab] = useState('api')

    const tabs = [
        { id: 'api', label: 'API Partnerships' },
        { id: 'latin', label: 'Latin Partnerships' },
        { id: 'infra', label: 'Infrastructure Partnerships' }
    ]

    const content = {
        api: {
            title: "Embed cross-border payments directly into your product",
            desc: "Felix provides a set of highly secure and robust RESTful APIs that allow fintechs and financial institutions to integrate our technology into their existing user interface smoothly and effortlessly.",
            benefits: [
                "Embed and transparent experience",
                "Offer highly competitive exchange rates",
                "Fastest way to start sending money",
                "Single point of access to multiple banks",
                "Maximize your revenue through fees"
            ]
        }
    }

    return (
        <section className="bg-felix-dark py-32 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-white text-center">
                    Ways to partner with Félix
                </h2>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 bg-white/5 p-2 rounded-full border border-white/10">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === tab.id
                                    ? "bg-felix-cyan text-felix-dark shadow-lg shadow-felix-cyan/20 scale-105"
                                    : "text-white/60 hover:text-white"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Box */}
                <div className="w-full bg-white rounded-[3rem] p-8 lg:p-16 grid lg:grid-cols-2 gap-16 items-center shadow-2xl">
                    <div className="relative">
                        <Image
                            src="/home/masterchiefff/.gemini/antigravity/brain/9659edc5-38e2-4dcc-b485-4e7611b8cd85/partnership_api_illustration_1769763557645.png"
                            alt="API Integration"
                            width={600}
                            height={500}
                            className="w-full h-auto object-contain rounded-2xl"
                        />
                    </div>
                    <div className="flex flex-col gap-8">
                        <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 leading-tight">
                            {content.api.title}
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed">
                            {content.api.desc}
                        </p>
                        <div className="space-y-4">
                            {content.api.benefits.map((benefit) => (
                                <div key={benefit} className="flex items-center gap-3">
                                    <div className="w-5 h-5 bg-felix-dark/5 rounded-full flex items-center justify-center text-felix-dark">
                                        <CheckIcon className="w-3.5 h-3.5 stroke-[3px]" />
                                    </div>
                                    <span className="font-bold text-slate-700">{benefit}</span>
                                </div>
                            ))}
                        </div>
                        <button className="bg-felix-dark text-white font-bold px-8 py-4 rounded-full mt-4 self-start hover:bg-felix-dark/90 transition-colors">
                            Get in touch
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
