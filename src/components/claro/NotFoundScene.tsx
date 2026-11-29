import Link from 'next/link'
import { ArrowLeft, Sprout } from 'lucide-react'

export function NotFoundScene() {
  const coins = [
    { left: '8%', size: 38, delay: '0s', duration: '8s' },
    { left: '16%', size: 26, delay: '2.2s', duration: '9.5s' },
    { left: '86%', size: 34, delay: '1.1s', duration: '8.6s' },
    { left: '92%', size: 24, delay: '3.4s', duration: '10s' },
    { left: '78%', size: 20, delay: '5s', duration: '11s' },
  ]
  const leaves = [
    { left: '22%', delay: '0.8s', duration: '7.5s' },
    { left: '68%', delay: '2.8s', duration: '8.8s' },
    { left: '48%', delay: '4.5s', duration: '9.2s' },
    { left: '12%', delay: '5.6s', duration: '10.5s' },
    { left: '94%', delay: '1.9s', duration: '7.8s' },
  ]
  return (
    <main className="nf-scene relative mx-auto flex min-h-[85dvh] max-w-2xl flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <span className="nf-big" aria-hidden="true">
        404
      </span>
      {coins.map((c, i) => (
        <span
          key={`c${i}`}
          className="nf-coin"
          aria-hidden="true"
          style={{
            left: c.left,
            width: c.size,
            height: c.size,
            animationDelay: c.delay,
            animationDuration: c.duration,
          }}
        >
          $
        </span>
      ))}
      {leaves.map((l, i) => (
        <span
          key={`l${i}`}
          className="nf-leaf"
          aria-hidden="true"
          style={{ left: l.left, animationDelay: l.delay, animationDuration: l.duration }}
        />
      ))}
      <span className="nf-eyebrow">BONSAI / 404</span>
      <div className="nf-bonsai-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bonsai.png" alt="Un bonsái perdido buscando la página" className="nf-bonsai" />
        <span className="nf-pot" aria-hidden="true" />
      </div>
      <h1 className="nf-title">Esta página no está en tu mapa.</h1>
      <p className="nf-copy">
        El bonsái la buscó con toda la paciencia del mundo y no la encontró. Tranquilo: tu dinero,
        tus metas y tus próximos pagos siguen intactos.
      </p>
      <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
        <Link
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#267953] px-6 py-3 text-xs font-medium text-white transition hover:bg-[#1f6846]"
          href="/"
        >
          <ArrowLeft size={16} />
          Volver a mi espacio
        </Link>
        <Link
          className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#dfe7d3] bg-white/70 px-6 py-3 text-xs font-medium text-[#3f6b4f] transition hover:bg-[#eef4e6]"
          href="/"
        >
          <Sprout size={16} />
          Revisar mis próximos pagos
        </Link>
      </div>
      <p className="nf-foot">
        Consejo de bonsai: lo que se poda con cariño, crece con más fuerza. Vuelve al inicio y sigue
        cuidando tu plata.
      </p>
    </main>
  )
}
