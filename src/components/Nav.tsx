'use client'
import { useEffect, useState } from 'react'

const links = [
  { href: '#philosophie', label: 'Vision' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#resultats', label: 'Résultats' },
  { href: '#contenu', label: 'Contenu' },
  { href: '#approche', label: 'Approche' },
  { href: '#outils', label: 'Outils' },
]

export default function Nav() {
  const [active, setActive] = useState('philosophie')

  useEffect(() => {
    const handler = () => {
      const ids = links.map(l => l.href.slice(1))
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 80) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className="sticky top-0 z-50 flex overflow-x-auto border-b bg-white px-12"
      style={{ borderColor: 'rgba(30,36,32,0.1)' }}>
      {links.map(l => (
        <a key={l.href} href={l.href}
          className="border-b-2 px-5 py-4 text-xs font-medium tracking-wide transition-all"
          style={{
            borderBottomColor: active === l.href.slice(1) ? '#8BAF8B' : 'transparent',
            color: active === l.href.slice(1) ? '#1E2420' : '#3A4440',
            whiteSpace: 'nowrap',
          }}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}
