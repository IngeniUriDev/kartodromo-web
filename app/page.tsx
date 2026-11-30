import Link from 'next/link'
import { ArrowDown, ArrowRight, Flag, MoveUpRight } from 'lucide-react'
import Footer from '../components/Footer'
import FloatingWhatsApp from '../components/FloatingWhatsApp'
import Services from '../components/Services'
import { WHATSAPP_URL } from '../lib/contact'

export default function Home() {
  return (
    <>
      <main>
      <section
        id="inicio"
        className="relative flex min-h-[min(900px,100svh)] items-end overflow-hidden bg-neutral-950 pb-16 pt-32 sm:pb-20"
      >
        <div className="hero-video absolute inset-0" aria-hidden="true" />
        <div className="hero-overlay absolute inset-0" aria-hidden="true" />
        <div className="hero-grid absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="absolute -right-36 top-1/4 h-96 w-96 rounded-full bg-orange-600/20 blur-[120px]" aria-hidden="true" />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:px-14">
          <div className="max-w-4xl">
            <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-neutral-300 sm:text-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-500/60 bg-black/30 text-orange-400">
                <Flag size={15} aria-hidden="true" />
              </span>
              Tu próxima gran carrera
              <span className="h-px w-9 bg-orange-500" aria-hidden="true" />
              La emoción empieza aquí
            </div>

            <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.92] tracking-[-0.055em] text-white sm:text-7xl md:text-8xl xl:text-[104px]">
            Kartódromo Sabaneta
            </h1>

            <div className="mt-8 flex max-w-2xl flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-md text-base leading-7 text-neutral-300 sm:text-lg">
                Velocidad, aventura y buenos momentos en un solo destino.
                Encuentra tu próxima experiencia y ven a vivirla a tu ritmo.
              </p>
              <Link
                href="#experiencias"
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-sm bg-orange-500 px-6 py-4 text-sm font-black uppercase tracking-wide text-black transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              >
                Explorar experiencias
                <MoveUpRight size={17} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <aside className="hidden border-l border-white/25 pl-7 lg:block">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-orange-400">
              Un día, mil maneras
            </span>
            <p className="text-3xl font-black uppercase leading-tight text-white">
              Elige tu
              <br />
              propia pista.
            </p>
            <Link
              href="#servicios"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-neutral-300 transition-colors hover:text-white"
            >
              Conoce el lugar
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </aside>
        </div>

        <Link
          href="#experiencias"
          className="absolute bottom-7 right-6 z-10 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-300 md:flex"
        >
          Baja a la pista
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35">
            <ArrowDown size={15} aria-hidden="true" />
          </span>
        </Link>
      </section>

      <section className="border-y border-white/10 bg-[#11110f]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-14">
          {[
            { title: 'Acelera', detail: 'Encuentra tu ritmo en la pista' },
            { title: 'Desafía', detail: 'Pon a prueba tu estrategia' },
            { title: 'Comparte', detail: 'Disfruta el plan con los tuyos' },
          ].map(({ title, detail }) => (
            <div key={title} className="py-5 sm:px-6 sm:py-7 first:sm:pl-0 last:sm:pr-0">
              <h2 className="text-sm font-black uppercase tracking-wider text-white">{title}</h2>
              <p className="mt-1 text-xs text-neutral-400">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <Services />

      <section id="visita" className="relative overflow-hidden bg-[#171715] py-20 sm:py-28">
        <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-orange-600/10 blur-[120px]" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[1440px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-14">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
              Tu siguiente plan
            </p>
            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
              De la primera vuelta
              <span className="block text-orange-500">a la última sonrisa.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-neutral-300">
              Ven por la velocidad, quédate por todo lo que puedes vivir.
              Explora las experiencias y arma un día a tu manera.
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-3 border-b border-orange-500 pb-3 text-sm font-black uppercase tracking-wide text-white transition-colors hover:text-orange-400"
          >
            Escríbenos por WhatsApp
            <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 hidden select-none font-black uppercase leading-none text-white/[0.025] lg:block lg:text-[220px]" aria-hidden="true">
          SABANETA
        </div>
      </section>

      <section className="bg-orange-500 px-5 py-5 text-center text-xs font-bold uppercase tracking-wide text-black sm:px-8">
        Consulta tarifas por WhatsApp.
      </section>
      </main>
      <FloatingWhatsApp />
      <Footer />
    </>
  )
}
