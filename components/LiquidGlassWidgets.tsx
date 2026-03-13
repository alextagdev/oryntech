'use client'

export default function LiquidGlassWidgets() {
  return (
    <section className="py-24 px-6 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #080010 0%, #0a0018 100%)' }}>
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.6) 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="badge-pill mb-6 mx-auto w-fit">
            <span>📊</span> Command Center
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">Your Business Dashboard</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Real-time insights across every channel. One view to rule your entire revenue operation.</p>
        </div>

        {/* Liquid Glass Widgets Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Widget 1: Leads */}
          <div className="liquid-glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(124,58,237,0.3)' }}>
                <span className="text-lg">👥</span>
              </div>
              <span className="text-green-400 text-xs font-medium bg-green-400/10 px-2 py-0.5 rounded-full">+12.5%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">2,847</div>
            <div className="text-gray-400 text-sm">Active Leads</div>
            <div className="mt-3 h-1 bg-white/10 rounded-full">
              <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-violet-500" style={{ width: '72%' }} />
            </div>
          </div>

          {/* Widget 2: Revenue */}
          <div className="liquid-glass-cyan rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(6,182,212,0.3)' }}>
                <span className="text-lg">💰</span>
              </div>
              <span className="text-green-400 text-xs font-medium bg-green-400/10 px-2 py-0.5 rounded-full">+8.2%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">$48.2K</div>
            <div className="text-gray-400 text-sm">Monthly Revenue</div>
            <div className="mt-3 h-1 bg-white/10 rounded-full">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" style={{ width: '85%' }} />
            </div>
          </div>

          {/* Widget 3: Conversion */}
          <div className="liquid-glass rounded-2xl p-5" style={{ borderColor: 'rgba(245,158,11,0.3)', background: 'linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(239,68,68,0.06) 100%)' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.3)' }}>
                <span className="text-lg">🎯</span>
              </div>
              <span className="text-red-400 text-xs font-medium bg-red-400/10 px-2 py-0.5 rounded-full">-2.1%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">24.8%</div>
            <div className="text-gray-400 text-sm">Conversion Rate</div>
            <div className="mt-3 h-1 bg-white/10 rounded-full">
              <div className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-orange-500" style={{ width: '55%' }} />
            </div>
          </div>

          {/* Widget 4: Deals */}
          <div className="liquid-glass-green rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.3)' }}>
                <span className="text-lg">🤝</span>
              </div>
              <span className="text-green-400 text-xs font-medium bg-green-400/10 px-2 py-0.5 rounded-full">+5.7%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">156</div>
            <div className="text-gray-400 text-sm">Closed Deals</div>
            <div className="mt-3 h-1 bg-white/10 rounded-full">
              <div className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-500" style={{ width: '63%' }} />
            </div>
          </div>
        </div>

        {/* Large widgets row */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Revenue chart widget */}
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Revenue</h3>
              <span className="text-gray-500 text-sm">Monthly</span>
            </div>
            {/* Mini bar chart */}
            <div className="flex items-end gap-1.5 h-24 mb-4">
              {[40, 55, 45, 60, 52, 70, 65, 75, 60, 80, 70, 95].map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm transition-all" style={{ height: `${h}%`, background: i === 11 ? 'linear-gradient(to top, rgba(59,130,246,0.8), rgba(99,102,241,0.9))' : 'rgba(255,255,255,0.12)' }} />
              ))}
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500" />Revenue</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-white/30" />Target</div>
            </div>
          </div>

          {/* Top Leads widget */}
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Top Leads</h3>
              <button className="text-purple-400 text-xs hover:text-purple-300">All →</button>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Sarah Johnson', email: 's.johnson', value: '$12.5K', status: 'Hot', color: '#EF4444' },
                { name: 'Mike Chen', email: 'm.chen', value: '$8.2K', status: 'Warm', color: '#F59E0B' },
                { name: 'Emily Davis', email: 'emily.d', value: '$24K', status: 'Hot', color: '#EF4444' },
              ].map((lead) => (
                <div key={lead.name} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/8 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}>
                      {lead.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{lead.name}</div>
                      <div className="text-gray-500 text-xs">{lead.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm font-semibold">{lead.value}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: `${lead.color}22`, color: lead.color }}>{lead.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
