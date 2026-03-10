import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/app_icon.png" alt="Iron Oracle" width={32} height={32} className="rounded-xl" />
              <span className="text-lg font-black text-white">Iron Oracle</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              The AI fitness coach that doesn&apos;t let you make excuses. Built for people who actually want to change.
            </p>
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-sm font-semibold px-4 py-2.5 rounded-lg transition-all"
            >
              Download on Google Play →
            </a>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/privacy-policy" className="text-gray-500 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-500 hover:text-white text-sm transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="text-gray-500 hover:text-white text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="mailto:support@ironoracle.in" className="text-gray-500 hover:text-white text-sm transition-colors">
                  support@ironoracle.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">&copy; 2026 Iron Oracle. All rights reserved.</p>
          <p className="text-gray-700 text-xs">Made for grinders, by grinders.</p>
        </div>
      </div>
    </footer>
  )
}
