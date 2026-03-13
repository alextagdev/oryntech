'use client'

export default function Growth() {
  return (
    <section className="py-24 px-6" style={{ background: '#080010' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="badge-pill mb-6 w-fit">
              <span>📈</span> Growth
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">The Shortest Path from Lead to Loyal Client.</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">Automatically capture and nurture every prospect until they are part of your practice.</p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['▶ Create', '📅 Schedule', '💬 Engage', '📊 Analyze', '⚡ Automate'].map((item) => (
                <button key={item} className="glass px-4 py-2 rounded-full text-sm text-gray-300 hover:text-white hover:border-purple-500/50 transition-all border border-white/10">
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '$29k+', label: 'annual stack saving' },
              { value: '24/7', label: 'response time' },
              { value: '0%', label: 'leads missed again' },
            ].map((stat) => (
              <div key={stat.value} className="liquid-glass rounded-2xl p-5 text-center">
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
