import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t-4 border-black bg-brutalist-yellow mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-black uppercase mb-4">⚡ Iron Oracle</h3>
            <p className="font-bold text-sm">
              AI-POWERED GYM MOTIVATION THAT ACTUALLY GETS YOU TO THE GYM
            </p>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://play.google.com/store" className="font-bold text-sm hover:underline">
                  Download App
                </a>
              </li>
              <li>
                <Link href="/#features" className="font-bold text-sm hover:underline">
                  Features
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="font-bold text-sm hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="font-bold text-sm hover:underline">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black uppercase mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="font-bold text-sm hover:underline">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="mailto:support@ironoracle.in" className="font-bold text-sm hover:underline">
                  support@ironoracle.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t-4 border-black mt-8 pt-8 text-center">
          <p className="font-black uppercase text-sm">&copy; 2026 Iron Oracle. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
