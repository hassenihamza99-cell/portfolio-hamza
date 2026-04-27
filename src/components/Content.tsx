import Link from 'next/link'

const reels = [
  {
    platform: 'facebook',
    url: 'https://www.facebook.com/reel/802915492805105',
    views: '~1.2M',
    comments: 115,
    shares: 153,
    interactions: '8,1K',
  },
  {
    platform: 'facebook',
    url: 'https://www.facebook.com/reel/1874609056595820',
    views: '~600K',
    comments: 267,
    shares: 132,
    interactions: '4,1K',
  },
  {
    platform: 'instagram',
    url: 'https://www.instagram.com/1for1_learning/reel/DLf5vR0B9IE/',
    views: '~1M',
    comments: 804,
    shares: 90,
    interactions: '2,7K',
  },
  {
    platform: 'instagram',
    url: 'https://www.instagram.com/1for1_learning/reel/DOhMWWkk0ff/',
    views: '~400K',
    comments: 50,
    shares: 70,
    interactions: '130',
  },
]

const podcastStats = [
  { label: 'Objectif principal', value: 'Confiance & autorité' },
  { label: 'Impact mesurable', value: 'Moins de résistance commerciale' },
  { label: 'Qualité prospects', value: 'Meilleure qualification' },
  { label: 'Exemple', value: 'Podcast Mr. Laaroussi Gari' },
  { label: 'Thème', value: 'Confiance & gestion du stress' },
]

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12,5 19,12 12,19" />
    </svg>
  )
}

export default function Content() {
  return (
    <section id="contenu" className="mx-auto max-w-6xl px-12 py-20">
      <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
        Création de contenu
      </p>
      <h2 className="mb-10 leading-tight" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 'clamp(28px,4vw,42px)', fontWeight: 400 }}>
        Du contenu qui<br /><em style={{ color: '#C9956A' }}>génère</em> de l&apos;impact
      </h2>

      {/* Reels grid */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {reels.map((reel, i) => {
          const isFb = reel.platform === 'facebook'
          return (
            <Link key={i} href={reel.url} target="_blank" rel="noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-xl"
              style={{ background: 'white', borderColor: 'rgba(30,36,32,0.1)' }}>

              {/* Card header */}
              <div style={{ background: '#1E2420' }} className="px-6 pb-5 pt-5">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ background: isFb ? '#1877F2' : 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' }}>
                      {isFb ? <FacebookIcon /> : <InstagramIcon />}
                    </div>
                    <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      {isFb ? 'Facebook Reel' : 'Instagram Reel'}
                    </span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15,3 21,3 21,9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </div>
                <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: 32, color: '#C8DBBF', lineHeight: 1 }}>
                  {reel.views}
                </div>
                <div className="mt-1 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>vues organiques</div>
              </div>

              {/* Stats */}
              <div className="flex-1 px-6 py-4">
                <div className="flex gap-4 text-sm" style={{ color: '#3A4440' }}>
                  <span>💬 {reel.comments} commentaires</span>
                  <span>↗ {reel.shares} partages</span>
                </div>
                <div className="mt-2 text-xs" style={{ color: '#3A4440', opacity: 0.6 }}>
                  {reel.interactions} interactions totales
                </div>
              </div>

              {/* Footer link */}
              <div className="flex items-center gap-1.5 border-t px-6 py-3 text-xs font-medium"
                style={{ borderColor: 'rgba(30,36,32,0.1)', color: isFb ? '#8BAF8B' : '#C9956A' }}>
                {isFb ? 'Voir sur Facebook' : 'Voir sur Instagram'}
                <ExternalIcon />
              </div>
            </Link>
          )
        })}
      </div>

      {/* Podcast card */}
      <div className="overflow-hidden rounded-2xl border" style={{ borderColor: 'rgba(30,36,32,0.1)' }}>
        <div className="px-7 py-6" style={{ background: '#F2E3D4' }}>
          <h3 className="mb-1 text-base font-medium" style={{ color: '#1E2420' }}>Podcasts & Lives Stratégiques</h3>
          <p className="text-sm" style={{ color: '#3A4440', opacity: 0.7 }}>Autorité, confiance, nurturing des leads froids</p>
        </div>
        <div className="divide-y bg-white px-7" style={{ borderColor: 'rgba(30,36,32,0.08)' }}>
          {podcastStats.map(s => (
            <div key={s.label} className="flex items-center justify-between py-4">
              <span className="text-sm" style={{ color: '#3A4440', opacity: 0.7 }}>{s.label}</span>
              <span className="text-sm font-medium" style={{ color: '#1E2420' }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
