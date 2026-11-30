import type { Metadata } from 'next'
import './globals.css'
import Header from '../components/Header'

//  Importar el proveedor de toasts
// Toaster es el componente que "renderiza" todas las notificaciones
// Debe estar presente UNA sola vez en toda la app (por eso va en layout.tsx)
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Kartódromo Sabaneta | Adrenalina, pista y aventura',
  description:
    'Descubre Go Karts, Motódromo, Gotcha, restaurante y zona para niños en Kartódromo Sabaneta.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <Header />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#18181b',
              color: '#fff',
              border: '1px solid #3f3f46',
            },
            success: {
              iconTheme: {
                primary: '#22c55e',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />

        {children}
      </body>
    </html>
  )
}