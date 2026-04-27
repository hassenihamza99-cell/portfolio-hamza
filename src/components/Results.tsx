const metrics = [
  { value: '+1.2M', label: 'Vues sur\nun seul Reel' },
  { value: '$0.11', label: 'Coût par\nconversation' },
  { value: '2,640', label: 'Conversations\ngénérées' },
  { value: '411K', label: 'Prospects\ntouchés' },
]

const campaigns = [
  { name: 'Interactions Pack', cpa: '$0.41', unit: 'par conversation' },
  { name: 'Interactions Baha 2', cpa: '$0.40', unit: 'par conversation' },
  { name: 'Trafic Notoriété', cpa: '$0.15', unit: 'pour 1000 personnes' },
  { name: 'Leads Form 25/12', cpa: '$0.40', unit: 'par lead formulaire' },
]

export default function Results() {
  return (
    <section id="resultats" style={{ background: '#1E2420' }} className="px-12 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
          Preuves concrètes
        </p>
        <h2 className="mb-12 leading-tight" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 'clamp(28px,4vw,42px)', fontWeight: 400 }}>
          Résultats <em style={{ color: '#C8DBBF' }}>mesurables</em><br />chez 1for1 Learning
        </h2>

        <div className="mb-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {metrics.map(m => (
            <div key={m.value} className="rounded-2xl border p-7 text-center"
              style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.1)' }}>
              <div className="mb-2 leading-none" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 40, color: '#C8DBBF' }}>
                {m.value}
              </div>
              <div className="text-xs leading-snug" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {m.label.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
              </div>
            </div>
          ))}
        </div>

        <p className="mb-4 text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em' }}>
          Campagnes sélectionnées
        </p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {campaigns.map(c => (
            <div key={c.name} className="flex items-center justify-between rounded-xl border px-6 py-5"
              style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.08)' }}>
              <span className="text-sm font-light" style={{ color: 'rgba(255,255,255,0.7)' }}>{c.name}</span>
              <div className="text-right">
                <span style={{ fontFamily: 'DM Serif Display,serif', fontSize: 20, color: '#C8DBBF' }}>{c.cpa}</span>
                <span className="block text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{c.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
