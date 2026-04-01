import Link from "next/link"
import { FooterBanner } from "@/components/footer-banner"

export function Footer() {
  return (
    <footer className="bg-felix-dark rounded-3xl mt-8 overflow-hidden">
      <FooterBanner />

      <div className="pt-16 pb-8 px-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-1 mb-6">
                <span className="text-3xl font-black tracking-tighter text-white">Glaxier Money</span>
              </Link>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Money transfers</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link href="/send/kenya" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Send money to Kenya
                  </Link>
                </li>
                <li>
                  <Link href="/send/uganda" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Send money to Uganda
                  </Link>
                </li>
                <li>
                  <Link href="/send/tanzania" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Send money to Tanzania
                  </Link>
                </li>
                <li>
                  <Link href="/send/rwanda" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Send money to Rwanda
                  </Link>
                </li>
                <li>
                  <Link href="/send/ethiopia" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Send money to Ethiopia
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Company</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link href="/about" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="/business" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Enterprise
                  </Link>
                </li>
                <li>
                  <Link href="/newsroom" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Newsroom
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <Link href="/blog" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/legal" className="hover:text-felix-cyan cursor-pointer transition-colors">
                    Legal and Privacy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 text-xs uppercase tracking-wider">Follow us</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-felix-cyan cursor-pointer transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-felix-cyan cursor-pointer transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-felix-cyan cursor-pointer transition-colors"
                  >
                    Linkedin
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-felix-cyan cursor-pointer transition-colors"
                  >
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-xs">© 2025 Glaxier Money. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}