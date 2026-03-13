'use client'

export default function Platform() {
  return (
    <section className="py-24 px-6" style={{ background: '#080010' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="badge-pill mb-6 mx-auto w-fit">
            <span>✦</span> Platform
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">Your Story In, Your Revenue Out.</h2>
          <p className="text-gray-400 max-w-lg mx-auto">Turn any lead into a loyal customer — captured, nurtured, and converted. Automatically.</p>
        </div>

        {/* Feature video mockup */}
        <div className="glass rounded-2xl overflow-hidden border border-white/10 mb-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/20 p-12 text-center">
            <h3 className="text-white text-2xl font-bold mb-2">The Oryntech OS</h3>
            <p className="text-gray-400 text-sm">All your revenue tools in one place</p>
            <div className="mt-8 glass rounded-xl p-4 max-w-2xl mx-auto">
              <div className="bg-white/5 rounded-lg p-3 text-left text-xs text-gray-400 space-y-1">
                <div className="flex items-center gap-2"><span className="text-green-400">●</span> Lead captured — Sarah Johnson</div>
                <div className="flex items-center gap-2"><span className="text-purple-400">●</span> AI qualification running...</div>
                <div className="flex items-center gap-2"><span className="text-blue-400">●</span> Personalized response sent (0.8s)</div>
                <div className="flex items-center gap-2"><span className="text-yellow-400">●</span> Meeting booked for Thursday 2pm</div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: '🎯', title: 'Get More Clients', desc: 'A 24/7 lead capture engine that qualifies prospects before they book a call.' },
            { icon: '💫', title: 'Keep Clients Longer', desc: 'Automated nurture sequences and review requests that build ironclad trust.' },
            { icon: '⚡', title: 'Scale Your Firm', desc: 'Workflow automation that removes the admin burden from your billable staff.' },
          ].map((card) => (
            <div key={card.title} className="feature-card rounded-xl p-6 text-center">
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-white font-semibold mb-2">{card.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
