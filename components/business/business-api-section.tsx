"use client"

import { Button } from "@/components/ui/button"

export function BusinessApiSection() {
    return (
        <section className="bg-felix-dark py-32 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-12 text-center">
                <h2 className="text-5xl lg:text-7xl font-bold text-white max-w-4xl leading-tight">
                    Explore the Glaxier Money API and start building today
                </h2>
                <p className="text-xl text-slate-300 max-w-2xl">
                    Build responsive and flexible products with our API. Learn about our solutions and access our technical documentation.
                </p>
                <Button className="bg-felix-cyan text-felix-dark hover:bg-felix-cyan/90 font-bold rounded-full px-12 py-8 text-xl shadow-xl shadow-felix-cyan/20">
                    View API Docs
                </Button>
            </div>
        </section>
    )
}
