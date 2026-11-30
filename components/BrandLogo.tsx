import Image from 'next/image'
import Link from 'next/link'

type BrandLogoProps = {
  size?: 'header' | 'footer'
  onClick?: () => void
}

export default function BrandLogo({ size = 'header', onClick }: BrandLogoProps) {
  const imageSize = size === 'header' ? 'h-10 w-16 sm:h-12 sm:w-[72px]' : 'h-12 w-[76px]'
  const titleSize = size === 'header' ? 'text-sm sm:text-base' : 'text-base'

  return (
    <Link
      href="/#inicio"
      className="brand-logo group inline-flex items-center gap-3"
      aria-label="Kartódromo Sabaneta, inicio"
      onClick={onClick}
    >
      <span className={`brand-logo-art relative block shrink-0 ${imageSize}`}>
        <Image
          src="/ks-logo.png"
          alt=""
          fill
          sizes={size === 'header' ? '72px' : '76px'}
          className="object-contain"
          priority={size === 'header'}
        />
      </span>
      <span className="leading-none">
        <span className={`block font-black uppercase tracking-[0.08em] ${titleSize}`}>
          Kartódromo
        </span>
        <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.24em] text-orange-400">
          Sabaneta
        </span>
      </span>
    </Link>
  )
}
