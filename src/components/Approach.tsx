const steps = [
  { n: 1, title: 'Écouter & comprendre', desc: "Identifier les douleurs réelles de l'audience avant de produire le moindre contenu." },
  { n: 2, title: 'Structurer la présence', desc: 'Poser une identité digitale claire, cohérente et rassurante dès le premier jour.' },
  { n: 3, title: 'Créer la confiance', desc: 'Contenus éducatifs, témoignages, lives — nourrir la communauté avant de lui vendre.' },
  { n: 4, title: 'Mesurer & optimiser', desc: 'KPI hebdomadaires, ajustements en temps réel, croissance durable et prévisible.' },
]

export default function Approach() {
  return (
    <section id="approche" className="px-12 py-20"
      style={{ background: 'linear-gradient(135deg, #EFF5EC 0%, #F2E3D4 100%)' }}>
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8BAF8B', letterSpacing: '0.12em' }}>
          Pour votre projet
        </p>
        <h2 className="mb-6 leading-tight" style={{ fontFamily: 'DM Serif Display,serif', fontSize: 'clamp(28px,4vw,42px)', fontWeight: 400 }}>
          Mon approche pour<br />une <em style={{ color: '#C9956A' }}>audience sensible</em>
        </h2>
        <p className="mb-14 max-w-xl text-lg font-light leading-relaxed" style={{ color: '#3A4440' }}>
          Un projet santé & bien-être ne se pilote pas comme une boutique e-commerce.
          La cible est émotionnellement vulnérable. La confiance se construit dans le temps,
          avec des preuves, du sens et une présence humaine constante.
        </p>

        <div className="relative grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* connector line */}
          <div className="absolute left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] top-7 hidden h-px sm:block"
            style={{ background: 'rgba(139,175,139,0.4)' }} />

          {steps.map(s => (
            <div key={s.n} className="relative z-10 text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white"
                style={{ borderColor: '#8BAF8B', fontFamily: 'DM Serif Display,serif', fontSize: 22, color: '#8BAF8B' }}>
                {s.n}
              </div>
              <h4 className="mb-2 text-sm font-medium" style={{ color: '#1E2420' }}>{s.title}</h4>
              <p className="text-xs leading-relaxed" style={{ color: '#3A4440', opacity: 0.7 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
