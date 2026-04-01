"use client"

import {
    PuzzlePieceIcon,
    ShieldCheckIcon,
    PaintBrushIcon,
    BoltIcon,
    CommandLineIcon,
    EyeIcon
} from "@heroicons/react/24/outline"

export function BusinessFeatures() {
    const features = [
        {
            title: "Intuitive",
            desc: "Built with the end-user in mind.",
            icon: PuzzlePieceIcon
        },
        {
            title: "Secure",
            desc: "Multi-layered security and compliance in every transaction.",
            icon: ShieldCheckIcon
        },
        {
            title: "Customizable",
            desc: "Conversation flows tailored to your brand.",
            icon: PaintBrushIcon
        },
        {
            title: "Fast",
            desc: "Transactions settled in seconds.",
            icon: BoltIcon
        },
        {
            title: "Easy Integration",
            desc: "Developer-friendly APIs that get you live in no time.",
            icon: CommandLineIcon
        },
        {
            title: "Transparent",
            desc: "Full visibility on liquidity and pricing performance.",
            icon: EyeIcon
        }
    ]

    return (
        <section className="bg-felix-dark py-32 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-white text-center">
                    Why use Glaxier Money?
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                    {features.map((f) => (
                        <div key={f.title} className="bg-white/5 border border-white/10 p-8 rounded-3xl group hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 bg-felix-cyan rounded-xl flex items-center justify-center mb-6 text-felix-dark">
                                <f.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-white font-bold text-2xl mb-3">{f.title}</h3>
                            <p className="text-slate-400 leading-relaxed text-lg">
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
