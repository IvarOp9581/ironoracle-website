import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="border-b-4 border-black bg-white sticky top-0 z-50">
      <div className="container mx-auto px-6 py-6">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-3xl font-black uppercase tracking-tight hover:text-primary transition-colors">
            ⚡ Iron Oracle
          </Link>
          
          <div className="flex gap-6">
            <Link href="/" className="font-bold uppercase text-sm hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/privacy-policy" className="font-bold uppercase text-sm hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="font-bold uppercase text-sm hover:text-primary transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="font-bold uppercase text-sm hover:text-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
