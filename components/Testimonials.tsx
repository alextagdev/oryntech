'use client'

const testimonials = [
  { name: 'James R.', role: 'Insurance Agency Owner', text: 'We went from 10-15 leads a week to 60+. The AI follow-up is insane — clients book before I even know they inquired.' },
  { name: 'Maria S.', role: 'Real Estate Broker', text: 'I closed 3 deals in the first month purely from the automated nurture sequences. This pays for itself 100x over.' },
  { name: 'David K.', role: 'Marketing Consultant', text: 'Replaced $2,400/month worth of tools with one platform. The ROI is something I still can\'t wrap my head around.' },
  { name: 'Sarah T.', role: 'Dental Practice Owner', text: 'Our no-show rate dropped from 35% to 8% with automated reminders. Game-changing for our practice.' },
  { name: 'Mike L.', role: 'E-commerce Founder', text: 'The AI agents handle customer support 24/7. We scaled from $50K to $200K MRR without adding headcount.' },
  { name: 'Emma W.', role: 'Law Firm Partner', text: 'Client intake is fully automated now. New clients sign retainer agreements without us lifting a finger.' },
  { name: 'Chris B.', role: 'Fitness Studio Owner', text: 'Membership renewals are on autopilot. The system follows up, offers deals, and handles objections better than my staff.' },
  { name: 'Lisa M.', role: 'Financial Advisor', text: 'My calendar fills itself. Prospects go through a full qualification flow and book only when they\'re ready to buy.' },
]

export default function Testimonials() {
  return (
    <section className="py-24 overflow-hidden" style={{ background: '#080010' }}>
      <div className="max-w-6xl mx-auto px-6 mb-12 text-center">
        <div className="badge-pill mb-6 mx-auto w-fit">
          <span>💬</span> Testimonials
        </div>
        <h2 className="text-5xl font-bold text-white mb-4">Success Stories.</h2>
        <p className="text-gray-400">See how businesses like yours are transforming their revenue with Oryntech.</p>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10" style={{ background: 'linear-gradient(to right, #080010, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10" style={{ background: 'linear-gradient(to left, #080010, transparent)' }} />

        <div className="carousel-track" style={{ animationDuration: '60s' }}>
          {[...testimonials, ...testimonials].map((t, i) => (
            <div key={i} className="w-80 flex-shrink-0 mx-3">
              <div className="glass rounded-2xl p-6 border border-white/10 h-full hover:border-purple-700/40 transition-all">
                <div className="text-yellow-400 text-sm mb-3">★★★★★</div>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
