import {
  Bike,
  Crosshair,
  Flag,
  Utensils,
  Users,
  type LucideIcon,
} from 'lucide-react'

export type Experience = {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  currency: 'MXN'
  icon: LucideIcon
  image?: {
    src: string
    alt: string
  }
}

export const experiences: Experience[] = [
  {
    id: 'go-karts',
    name: 'Go Karts',
    tagline: 'Toma la salida',
    description:
      'Encuentra tu trazada, pisa el acelerador y disfruta cada vuelta en la pista.',
    price: 0,
    currency: 'MXN',
    icon: Flag,
  },
  {
    id: 'motodromo',
    name: 'Motódromo',
    tagline: 'Dos ruedas. Una pista.',
    description:
      'Un espacio para disfrutar el motociclismo, sentir cada curva y compartir la pasión por rodar.',
    price: 0,
    currency: 'MXN',
    icon: Bike,
    image: {
      src: '/ksmo3.jpg',
      alt: 'Motociclista recorriendo la pista',
    },
  },
  {
    id: 'gotcha',
    name: 'Gotcha',
    tagline: 'Arma tu estrategia',
    description:
      'Cambia la velocidad por la estrategia: coordina a tu equipo y lánzate al desafío.',
    price: 0,
    currency: 'MXN',
    icon: Crosshair,
    image: {
      src: '/gotcha3.jpg',
      alt: 'Mascara marcada',
    },
  },
  {
    id: 'restaurante',
    name: 'Restaurante',
    tagline: 'Recarga entre carreras',
    description:
      'Haz una pausa, comparte algo rico y recarga energía para seguir disfrutando el día.',
    price: 0,
    currency: 'MXN',
    icon: Utensils,
  },
  {
    id: 'zona-infantil',
    name: 'Zona para niños',
    tagline: 'Diversión para todos',
    description:
      'Un espacio para que los más pequeños jueguen y disfruten mientras comparten el plan en familia.',
    price: 0,
    currency: 'MXN',
    icon: Users,
  },
]

export function formatPrice(amount: number, currency: Experience['currency']) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}
