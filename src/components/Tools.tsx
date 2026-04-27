const tools = [
  { name: 'Meta Ads Manager', clay: false },
  { name: 'TikTok Ads', clay: false },
  { name: 'Google Ads', clay: false },
  { name: 'Google Analytics', clay: false },
  { name: 'Microsoft Clarity', clay: true },
  { name: 'Notion (KPI Dashboard)', clay: true },
  { name: 'ClickUp / Trello', clay: true },
  { name: 'Canva', clay: true },
  { name: 'SEO / SEA', clay: false },
  { name: 'Motion Design', clay: false },
  { name: 'Reels / Podcast', clay: false },
  { name: 'Brief Créatif', clay: false },
]

export default function Tools() {
  return (
    <section id="outils" className="mx-auto max-w-6xl px-12 py-20">
      <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
        Stack technique
      </p>
      <h2 className="mb-10 leading-tight" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 'clamp(28px,4vw,42px)', fontWeight: 400 }}>
        Les outils que<br />je <em style={{ color: '#C9956A' }}>maîtrise</em>
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {tools.map(t => (
          <div key={t.name} className="flex items-center gap-2.5 rounded-xl border bg-white px-4 py-3.5 text-sm font-medium"
            style={{ borderColor: 'rgba(30,36,32,0.1)', color: '#3A4440' }}>
            <span className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: t.clay ? '#C9956A' : '#8BAF8B' }} />
            {t.name}
          </div>
        ))}
      </div>
    </section>
  )
}
