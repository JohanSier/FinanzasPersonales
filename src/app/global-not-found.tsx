import type { Metadata } from 'next'
import './(frontend)/styles.css'
import { NotFoundScene } from '@/components/claro/NotFoundScene'

export const metadata: Metadata = {
  title: 'Página no encontrada',
}

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <NotFoundScene />
      </body>
    </html>
  )
}
