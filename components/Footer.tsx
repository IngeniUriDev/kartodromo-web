import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { WHATSAPP_URL } from '../lib/contact'

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0a] text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-14">
        <div>
          <BrandLogo size="footer" />
          <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-400">
            Velocidad, aventura y buenos momentos. Elige cómo quieres vivir el
            día.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold uppercase tracking-wider text-neutral-300">
          <Link href="/#experiencias" className="transition-colors hover:text-orange-400">
            Experiencias
          </Link>
          <Link href="/#visita" className="transition-colors hover:text-orange-400">
            El plan
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-400 transition-colors hover:text-orange-300"
          >
            <MessageCircle size={14} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-[10px] uppercase tracking-wider text-neutral-500 sm:px-8 md:flex-row md:justify-between lg:px-14">
          <p>© {new Date().getFullYear()} Kartódromo Sabaneta</p>
          <p>Precios de demostración · $0 MXN</p>
        </div>
      </div>
    </footer>
  )
}
