"use client"

import Link from "next/link"

export function BusinessFooter() {
    return (
        <footer className="bg-felix-dark pt-24 pb-12 px-6 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-1 mb-6">
                            <span className="text-3xl font-black tracking-tighter text-white">Glaxier Money</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Fast-track your global payment infrastructure with Glaxier Money for Enterprise.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 text-xs uppercase tracking-widest">Solutions</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link href="/business" className="hover:text-felix-cyan transition-colors">API Partnerships</Link></li>
                            <li><Link href="/business" className="hover:text-felix-cyan transition-colors">Infrastructure</Link></li>
                            <li><Link href="/business" className="hover:text-felix-cyan transition-colors">Latin America Growth</Link></li>
                            <li><Link href="/business" className="hover:text-felix-cyan transition-colors">Cross-border API</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 text-xs uppercase tracking-widest">Resources</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link href="/api" className="hover:text-felix-cyan transition-colors">API Reference</Link></li>
                            <li><Link href="/developers" className="hover:text-felix-cyan transition-colors">Developer Portal</Link></li>
                            <li><Link href="/blog" className="hover:text-felix-cyan transition-colors">Engineering Blog</Link></li>
                            <li><Link href="/support" className="hover:text-felix-cyan transition-colors">Technical Support</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 text-xs uppercase tracking-widest">Legal</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link href="/legal" className="hover:text-felix-cyan transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/legal" className="hover:text-felix-cyan transition-colors">Terms of Service</Link></li>
                            <li><Link href="/legal" className="hover:text-felix-cyan transition-colors">Compliance</Link></li>
                            <li><Link href="/legal" className="hover:text-felix-cyan transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6 text-xs uppercase tracking-widest">Connect</h4>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-felix-cyan transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-felix-cyan transition-colors">Twitter (X)</a></li>
                            <li><a href="#" className="hover:text-felix-cyan transition-colors">Contact Sales</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-xs text-center md:text-left">
                        © 2025 Glaxier Money Technologies Inc. All rights reserved.
                        <br />
                        Various services provided through our partnership with licensed financial institutions.
                    </p>
                </div>
            </div>
        </footer>
    )
}
