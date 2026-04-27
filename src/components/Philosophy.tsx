export default function Philosophy() {
  const pillars = [
    { icon: '🎯', title: 'Objectif business d\'abord', desc: 'Chaque action est ancrée dans un KPI clair et un résultat mesurable.' },
    { icon: '🤝', title: 'Confiance avant conversion', desc: 'Les communautés sensibles nécessitent une approche douce, progressive et authentique.' },
    { icon: '📊', title: 'Data + Émotion', desc: "L'analyse des données guide la stratégie, l'intelligence émotionnelle guide le contenu." },
    { icon: '⚡', title: '70% exécution, 30% analyse', desc: 'Tester vite, apprendre vite, ajuster sans perdre de momentum.' },
  ]

  return (
    <section id="philosophie" style={{ background: '#EFF5EC' }} className="px-12 py-20">
      <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
        Ma vision
      </p>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <div className="space-y-5">
          <p className="text-lg font-light leading-relaxed" style={{ color: '#3A4440' }}>
            Le marketing n&apos;est pas du contenu.<br />
            <strong style={{ fontWeight: 500, color: '#1E2420' }}>Le marketing est un levier humain.</strong>
          </p>
          <p className="text-lg font-light leading-relaxed" style={{ color: '#3A4440' }}>
            Dans les projets à forte dimension humaine — santé, bien-être, accompagnement — la confiance est la vraie monnaie.
            Je construis des stratégies qui créent du lien avant de créer de la conversion.
          </p>
          <p className="text-lg font-light leading-relaxed" style={{ color: '#3A4440' }}>
            Chaque communauté a une sensibilité propre. Ma méthode : écouter d&apos;abord, structurer ensuite, mesurer toujours.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {pillars.map(p => (
            <div key={p.title} className="flex items-start gap-4 rounded-xl border bg-white p-5"
              style={{ borderColor: 'rgba(139,175,139,0.2)' }}>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
                style={{ background: '#EFF5EC' }}>
                {p.icon}
              </div>
              <div>
                <h4 className="mb-1 text-sm font-medium" style={{ color: '#1E2420' }}>{p.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: '#3A4440', opacity: 0.75 }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
