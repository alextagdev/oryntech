'use client'

export default function CRM() {
  return (
    <section className="py-24 px-6" style={{ background: '#080010' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="badge-pill mb-6 w-fit">
              <span>👥</span> CRM
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Customer Relationship Magic.</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">Turn data chaos into strategic clarity, giving your sales team a clear path to follow with an enterprise-level system that doesn't break the bank.</p>

            <ul className="space-y-3 mb-8">
              {['Visual Sales Pipelines', 'Integrated Lead Scoring', 'Smart Lists & Segmentation', 'Unified Client History', 'Full Attribution Reporting'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-300">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(124,58,237,0.3)' }}>
                    <svg className="w-3 h-3 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <button className="btn-outline">Get Started with CRM →</button>
          </div>

          {/* Pipeline widget */}
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <span>📊</span> Sales Pipeline
              </h3>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">● Live</span>
            </div>

            {/* Pipeline stages */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {[
                { label: 'New Leads', count: 24, value: '$46K', color: '#3B82F6' },
                { label: 'Qualified', count: 18, value: '$89K', color: '#8B5CF6' },
                { label: 'Proposal', count: 12, value: '$105K', color: '#F59E0B' },
                { label: 'Won', count: 8, value: '$124K', color: '#10B981' },
              ].map((stage) => (
                <div key={stage.label} className="text-center p-3 rounded-xl bg-white/5">
                  <div className="text-lg font-bold mb-0.5" style={{ color: stage.color }}>{stage.count}</div>
                  <div className="text-gray-500 text-xs mb-1">{stage.label}</div>
                  <div className="text-gray-400 text-xs">{stage.value}</div>
                </div>
              ))}
            </div>

            {/* Leads list */}
            <div className="space-y-3 mb-6">
              {[
                { name: 'Sarah Johnson', company: 'TechCorp Inc.', value: '$12,500', status: 92 },
                { name: 'Mike Chen', company: 'StartupXY', value: '$8,200', status: 78 },
                { name: 'Emma Wilson', company: 'Enterprise Co.', value: '$24,000', status: 85 },
              ].map((lead) => (
                <div key={lead.name} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #3B82F6)' }}>
                      {lead.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-white text-sm">{lead.name}</div>
                      <div className="text-gray-500 text-xs">{lead.company}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-white text-sm font-semibold">{lead.value}</span>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'rgba(239,68,68,0.2)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.3)' }}>{lead.status}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom stats */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
              {[
                { value: '$417K', label: 'Pipeline Value' },
                { value: '68%', label: 'Win Rate' },
                { value: '12 days', label: 'Avg. Close' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-white font-bold">{s.value}</div>
                  <div className="text-gray-500 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
