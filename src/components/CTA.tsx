import Link from 'next/link'

export default function CTA() {
  return (
    <section className="border-t px-12 py-20 text-center" style={{ borderColor: 'rgba(30,36,32,0.1)', background: 'white' }}>
      <div className="mx-auto max-w-xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
          Prochaine étape
        </p>
        <h2 className="mb-5 leading-tight" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 40, fontWeight: 400 }}>
          Construisons<br />quelque chose<br />qui compte.
        </h2>
        <p className="mb-10 text-lg font-light" style={{ color: '#3A4440', opacity: 0.7 }}>
          Je suis disponible pour un échange rapide afin de voir si nous sommes alignés sur la vision du projet.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="mailto:Hassenihamza99@gmail.com"
            className="rounded-full px-8 py-3.5 text-sm font-medium text-white transition-colors"
            style={{ background: '#1E2420' }}>
            Écrire un email
          </Link>
          <Link href="https://www.linkedin.com/in/hamza-hasseni-1a7725195" target="_blank" rel="noreferrer"
            className="rounded-full border px-8 py-3.5 text-sm font-medium transition-all hover:bg-sage-xlight"
            style={{ color: '#1E2420', borderColor: 'rgba(30,36,32,0.2)' }}>
            Voir LinkedIn
          </Link>
        </div>
      </div>
    </section>
  )
}
