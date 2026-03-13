'use client'

export default function DashboardPreview() {
  return (
    <section className="py-8 px-6" style={{ background: '#0a0012' }}>
      <div className="max-w-5xl mx-auto">
        {/* Browser mockup */}
        <div className="glass rounded-2xl overflow-hidden border border-purple-800/30 purple-glow">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            {/* Tab icons */}
            <div className="flex items-center gap-4 ml-4 overflow-x-auto">
              {['🌐','🔗','📅','✉️','📋','🔔','⭐','⚙️','🎯','✨','📊','💳','🔧'].map((icon, i) => (
                <span key={i} className={`text-xs cursor-pointer ${i === 0 ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>{icon}</span>
              ))}
              <span className="text-xs text-gray-400 ml-2 whitespace-nowrap font-medium">Pre Built Templates <span className="text-gray-500">Ready to Convert</span></span>
            </div>
          </div>

          {/* App content */}
          <div className="flex" style={{ minHeight: '400px', background: 'rgba(15,5,30,0.9)' }}>
            {/* Sidebar */}
            <div className="w-52 border-r border-white/10 p-4 flex-shrink-0">
              <div className="flex items-center gap-2 mb-6">
                <img src="https://oryntech-seven.vercel.app/assets/logo.svg" alt="" className="w-6 h-6" />
                <span className="text-white text-sm font-semibold">Oryntech OS</span>
              </div>
              <div className="relative mb-4">
                <input className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-gray-400 placeholder-gray-600" placeholder="Search..." />
              </div>
              {[
                { icon: '💬', label: 'Conversations' },
                { icon: '📅', label: 'Calendars' },
                { icon: '👥', label: 'Contacts' },
                { icon: '🎯', label: 'Opportunities' },
                { icon: '💳', label: 'Payments' },
                { icon: '🤖', label: 'AI Agents' },
                { icon: '📣', label: 'Marketing' },
                { icon: '⚡', label: 'Automation' },
                { icon: '🌐', label: 'Sites', active: true },
                { icon: '👑', label: 'Memberships' },
                { icon: '📁', label: 'Media Storage' },
                { icon: '⭐', label: 'Reputation' },
              ].map((item) => (
                <div key={item.label} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg mb-0.5 cursor-pointer text-xs transition-colors ${item.active ? 'bg-purple-900/40 text-white border border-purple-700/40' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}>
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400" />}
                </div>
              ))}
            </div>

            {/* Main content */}
            <div className="flex-1 p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold">Templates</h3>
                  <p className="text-gray-500 text-xs">156 ready to use</p>
                </div>
                <button className="text-xs text-gray-400 border border-white/10 px-3 py-1 rounded-lg hover:bg-white/5">
                  ⚙ Filter
                </button>
              </div>

              {/* Template grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Lead Capture', type: 'Forms', color: 'rgba(124,58,237,0.2)', rating: '4.9', users: '2.4k' },
                  { name: 'Welcome Email', type: 'Email', color: 'rgba(16,185,129,0.2)', rating: '4.7', users: '1.8k' },
                  { name: 'Sales Funnel', type: 'Funnels', color: 'rgba(59,130,246,0.2)', rating: '4.8', users: '3.1k' },
                  { name: 'Webinar Page', type: 'Landing', color: 'rgba(245,158,11,0.2)', rating: '4.6', users: '1.5k' },
                  { name: 'Follow-up SMS', type: 'SMS', color: 'rgba(239,68,68,0.2)', rating: '4.5', users: '980' },
                  { name: 'Booking Form', type: 'Forms', color: 'rgba(6,182,212,0.2)', rating: '4.8', users: '2.1k' },
                ].map((tpl) => (
                  <div key={tpl.name} className="rounded-xl border border-white/10 overflow-hidden cursor-pointer hover:border-purple-700/40 transition-all group">
                    <div className="h-20 flex items-center justify-center text-2xl" style={{ background: tpl.color }}>
                      📄
                    </div>
                    <div className="p-2">
                      <span className="text-xs text-gray-400">{tpl.name}</span>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs px-1.5 py-0.5 rounded bg-white/10 text-gray-400">{tpl.type}</span>
                        <span className="text-xs text-yellow-400">★ {tpl.rating}</span>
                      </div>
                      <div className="text-xs text-gray-600 mt-0.5">↓ {tpl.users} · Converts</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
