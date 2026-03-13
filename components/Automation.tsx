'use client'

export default function Automation() {
  return (
    <section className="py-24 px-6" style={{ background: 'linear-gradient(180deg, #080010 0%, #0a0018 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Speed to Lead widget */}
          <div className="liquid-glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <span>⚡</span> Speed to Lead
              </h3>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">Active</span>
            </div>

            <div className="text-center py-6 border border-white/10 rounded-xl mb-4 bg-white/5">
              <div className="text-5xl font-bold text-white">1.2<span className="text-2xl font-normal text-gray-400">sec</span></div>
              <div className="text-gray-500 text-sm mt-1">Average Response Time</div>
              <div className="flex justify-between text-xs text-gray-600 mt-2 px-4">
                <span>Industry Avg: 47 hours</span>
                <span className="text-green-400">141,000x faster</span>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { step: 'Lead Captured', time: '0s', done: true, color: '#EF4444' },
                { step: 'AI Qualification', time: '0.5s', done: true, color: '#F59E0B' },
                { step: 'Personalized Response', time: '1.2s', done: true, color: '#3B82F6' },
                { step: 'Meeting Booked', time: '4m', done: false, color: '#8B5CF6' },
              ].map((item) => (
                <div key={item.step} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: `${item.color}22` }}>
                      <span className="text-xs">📋</span>
                    </div>
                    <span className="text-gray-300 text-sm">{item.step}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-xs">{item.time}</span>
                    {item.done && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.2)' }}>
                        <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 rounded-xl border text-sm text-center" style={{ background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.3)', color: '#F59E0B' }}>
              🏆 78% of customers buy from the first to reply
            </div>
          </div>

          {/* Text content */}
          <div>
            <div className="badge-pill mb-6 w-fit">
              <span>⚙️</span> Automate
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Never Lose a Lead Again.</h2>
            <p className="text-gray-400 mb-4 leading-relaxed font-medium">78% of customers buy from the first to reply. Speed isn't just a metric; it's your biggest competitive advantage.</p>

            <ul className="space-y-3 mb-8">
              {['Speed to Lead, Automated Nurturing Engine', 'Visual Sales Pipeline', 'Booking & Scheduling', 'Workflow Automation', 'Centralized Communication'].map((item) => (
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

            <button className="btn-outline">Activate Speed to Lead →</button>
          </div>
        </div>
      </div>
    </section>
  )
}
