'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { WHATSAPP_URL } from '../lib/contact'

const navigation = [
  { href: '/#inicio', label: 'Inicio' },
  { href: '/#experiencias', label: 'Experiencias' },
  { href: '/#servicios', label: 'Precios demo' },
  { href: '/#visita', label: 'El plan' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)
  const previousScrollY = useRef(0)

  useEffect(() => {
    previousScrollY.current = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDifference = currentScrollY - previousScrollY.current

      if (Math.abs(scrollDifference) < 6) return

      setHeaderVisible(
        menuOpen || currentScrollY <= 120 || scrollDifference < 0,
      )
      previousScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0b0a]/90 text-white backdrop-blur-xl transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
        headerVisible || menuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <BrandLogo onClick={() => setMenuOpen(false)} />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-bold uppercase tracking-[0.12em] text-neutral-300 transition-colors hover:text-orange-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 bg-orange-500 px-4 py-3 text-xs font-black uppercase tracking-wide text-black transition-colors hover:bg-orange-400 sm:inline-flex"
        >
          <MessageCircle size={15} aria-hidden="true" />
          Contactar por WhatsApp
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-orange-400 hover:text-orange-400 md:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#0b0b0a] px-5 py-5 sm:px-8 md:hidden"
          aria-label="Navegación móvil"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-white/10 py-4 text-sm font-bold uppercase tracking-wider text-neutral-200 transition-colors hover:text-orange-400"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
