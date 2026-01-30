"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

export function BusinessHero() {
    return (
        <section className="bg-felix-dark pt-32 pb-20 px-6 overflow-hidden min-h-[80vh] flex items-center">
            <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col gap-8">
                    <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
                        Félix partners with platforms building the future of global payments
                    </h1>
                    <p className="text-xl text-slate-300 max-w-xl">
                        We help digital wallets and financial institutions fast-track their entrance to the US. Our technology allows you to send money from the US to Latin America quickly, safely, and effortlessly.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-8 py-6 text-lg">
                            Get in touch
                        </Button>
                        <Button variant="outline" className="border-white text-white hover:bg-white/10 font-bold rounded-full px-8 py-6 text-lg">
                            View documentation
                        </Button>
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute inset-0 bg-felix-cyan/20 blur-[100px] rounded-full scale-150 transform -translate-y-20"></div>
                    <Image
                        src="/home/masterchiefff/.gemini/antigravity/brain/9659edc5-38e2-4dcc-b485-4e7611b8cd85/enterprise_hero_illustration_1769763540241.png"
                        alt="Enterprise Payments Illustration"
                        width={700}
                        height={700}
                        className="relative z-10 w-full h-auto object-contain"
                        priority
                    />
                </div>
            </div>
        </section>
    )
}
