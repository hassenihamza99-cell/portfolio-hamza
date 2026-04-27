const cards = [
  {
    icon: '📣', color: 'green',
    title: 'Acquisition & Paid Media',
    desc: 'Campagnes performance sur Meta, TikTok et Google. Optimisation quotidienne du CPA et du ROAS pour maximiser chaque euro investi.',
    tags: ['Meta Ads', 'TikTok Ads', 'Google Ads', 'CPA'],
    tagColor: false,
  },
  {
    icon: '🎬', color: 'clay',
    title: 'Contenu & Social Media',
    desc: 'Stratégie Reels, scripts orientés problème/solution, hooks puissants. Storytelling adapté culturellement pour toucher l\'audience juste.',
    tags: ['Reels', 'Scripts', 'Storytelling', 'Lives'],
    tagColor: true,
  },
  {
    icon: '🏗️', color: 'dark',
    title: 'Structuration & Lancement',
    desc: 'Construction d\'une présence digitale cohérente de zéro — stratégie, calendrier, funnels et coordination des équipes.',
    tags: ['Stratégie', 'Funnels', 'Lead Gen', 'KPI'],
    tagColor: false,
  },
  {
    icon: '👥', color: 'green',
    title: 'Community Building',
    desc: 'Création de communautés engagées autour d\'une marque. Podcasts, lives, contenus éducatifs pour renforcer l\'autorité et la confiance.',
    tags: ['Podcast', 'Autorité', 'Engagement', 'Confiance'],
    tagColor: false,
  },
  {
    icon: '📈', color: 'clay',
    title: 'Analyse & Performance',
    desc: 'Lecture stratégique des données, dashboards KPI, réallocation budgétaire en temps réel. La data au service de la décision.',
    tags: ['Analytics', 'Dashboard', 'ROI', 'Reporting'],
    tagColor: true,
  },
  {
    icon: '🧭', color: 'dark',
    title: 'Leadership & Coordination',
    desc: 'Pilotage d\'équipe (graphiste, monteur, CM, créateur de contenu, commerciaux). Brief créatif, suivi et validation en autonomie.',
    tags: ['Management', 'Brief Créatif', 'Coordination'],
    tagColor: false,
  },
]

const iconBg: Record<string, string> = {
  green: '#EFF5EC',
  clay: '#F2E3D4',
  dark: 'rgba(30,36,32,0.06)',
}

export default function Expertise() {
  return (
    <section id="expertise" className="mx-auto max-w-6xl px-12 py-20">
      <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
        Compétences clés
      </p>
      <h2 className="mb-12 leading-tight" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 'clamp(28px,4vw,42px)', fontWeight: 400 }}>
        Ce que j&apos;apporte<br />à votre <em style={{ color: '#C9956A' }}>projet</em>
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(card => (
          <div key={card.title}
            className="rounded-2xl border bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl"
            style={{ borderColor: 'rgba(30,36,32,0.1)' }}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
              style={{ background: iconBg[card.color] }}>
              {card.icon}
            </div>
            <h3 className="mb-2 text-base font-medium" style={{ color: '#1E2420' }}>{card.title}</h3>
            <p className="mb-4 text-sm leading-relaxed" style={{ color: '#3A4440', opacity: 0.7 }}>{card.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {card.tags.map(tag => (
                <span key={tag} className="rounded-full px-2.5 py-1 text-xs font-medium"
                  style={card.tagColor
                    ? { background: '#F2E3D4', color: '#7A4A28' }
                    : { background: '#EFF5EC', color: '#4A6B4A' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
