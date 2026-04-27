'use client'

export default function Hero() {
  return (
    <div
      style={{ background: '#1E2420' }}
      className="relative overflow-hidden px-12 pb-16 pt-20 text-white"
    >
      {/* glow blobs */}
      <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(139,175,139,0.15) 0%, transparent 70%)' }} />
      <div className="pointer-events-none absolute -bottom-20 left-1/4 h-60 w-60 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(201,149,106,0.12) 0%, transparent 70%)' }} />

      {/* Badge */}
      <div className="mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-widest"
        style={{ background: 'rgba(139,175,139,0.2)', borderColor: 'rgba(139,175,139,0.4)', color: '#C8DBBF', letterSpacing: '0.08em' }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#8BAF8B' }} />
        Portfolio Digital · 2026
      </div>

      {/* Name */}
      <h1 className="mb-5 leading-none" style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(42px,6vw,68px)', fontWeight: 400 }}>
        Hamza<br />
        <em style={{ color: '#C8DBBF' }}>Hassani</em>
      </h1>

      <p className="mb-12 max-w-lg text-lg font-light leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
        Responsable Marketing Digital spécialisé dans la construction de communautés engagées,
        la croissance mesurable et l&apos;impact humain réel.
      </p>

      {/* Contacts */}
      <div className="flex flex-wrap gap-6">
        <a href="mailto:Hassenihamza99@gmail.com" className="flex items-center gap-2 text-sm transition-colors hover:text-sage-light"
          style={{ color: 'rgba(255,255,255,0.5)' }}>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2" y="4" width="20" height="16" rx="2" /><polyline points="2,4 12,13 22,4" />
          </svg>
          Hassenihamza99@gmail.com
        </a>
        <a href="tel:+21655629126" className="flex items-center gap-2 text-sm transition-colors hover:text-sage-light"
          style={{ color: 'rgba(255,255,255,0.5)' }}>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.4 10.86 19.79 19.79 0 01.32 2.18 2 2 0 012.31 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
          </svg>
          +216 55 629 126
        </a>
        <a href="https://www.linkedin.com/in/hamza-hasseni-1a7725195" target="_blank" rel="noreferrer"
          className="flex items-center gap-2 text-sm transition-colors hover:text-sage-light"
          style={{ color: 'rgba(255,255,255,0.5)' }}>
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
            <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
          </svg>
          LinkedIn
        </a>
      </div>
    </div>
  )
}
