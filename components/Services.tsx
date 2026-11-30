import Image from 'next/image'
import { experiences } from '../lib/experiences'
import KartTrackMap from './KartTrackMap'

const cardAccents = [
  'from-orange-500/30',
  'from-red-500/25',
  'from-amber-500/20',
  'from-orange-400/20',
  'from-rose-500/20',
]

export default function Services() {
  return (
    <section id="experiencias" className="bg-[#f0eee8] py-20 text-neutral-950 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div id="servicios" className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-orange-700">
              Una pista para cada plan
            </p>
            <h2 className="text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] sm:text-6xl">
              Cinco formas de
              <span className="block text-orange-600">vivir la adrenalina.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-neutral-600 sm:text-base">
            Velocidad, estrategia y momentos para compartir. ¿Con cuál empieza
            tu día en Sabaneta?
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {experiences.map((experience, index) => {
            const Icon = experience.icon
            const isGoKarts = experience.id === 'go-karts'

            return (
              <article
                key={experience.id}
                id={experience.id}
                className={`overflow-hidden rounded-sm border border-neutral-300/80 bg-white ${
                  index < 2 ? 'xl:col-span-3' : 'xl:col-span-2'
                }`}
              >
                <div className="relative flex h-48 items-end overflow-hidden bg-neutral-900 p-5 sm:h-56">
                  {isGoKarts ? (
                    <KartTrackMap />
                  ) : experience.image ? (
                    <Image
                      src={experience.image.src}
                      alt={experience.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${cardAccents[index]} via-neutral-900 to-neutral-950`} />
                  )}
                  <div className={`absolute inset-0 ${isGoKarts ? 'bg-gradient-to-t from-black/55 via-transparent to-black/25' : 'bg-gradient-to-t from-black/80 via-black/10 to-black/20'}`} />
                  <span className="relative z-10 inline-flex items-center gap-2 rounded-sm border border-white/25 bg-black/35 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                    <Icon size={14} aria-hidden="true" />
                    {experience.tagline}
                  </span>
                  <span className="absolute right-5 top-5 z-10 font-mono text-xs text-white/75">
                    0{index + 1} / 05
                  </span>
                  <Icon
                    size={index < 2 ? 40 : 36}
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="absolute bottom-5 right-5 z-10 text-white/80"
                  />
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="text-2xl font-black uppercase tracking-tight text-neutral-950 sm:text-3xl">
                    {experience.name}
                  </h3>
                  <p className="mt-3 min-h-12 max-w-lg text-sm leading-6 text-neutral-600">
                    {experience.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
        <p className="mt-6 text-xs leading-5 text-neutral-500">
          Precios provisionales de demostración. Escríbenos por WhatsApp para consultar tarifas.
        </p>
      </div>
    </section>
  )
}
