'use client'

const googleReviews = [
  {
    name: 'Alexandru M.',
    rating: 5,
    date: '2 weeks ago',
    text: 'Oryntech transformed our lead generation completely. Within 30 days we had a full pipeline. The AI tools are incredible.',
    verified: true,
    avatar: 'AM',
  },
  {
    name: 'Irina P.',
    rating: 5,
    date: '1 month ago',
    text: 'Best investment I made for my business. The automated follow-ups work better than any sales rep I\'ve ever hired.',
    verified: true,
    avatar: 'IP',
  },
  {
    name: 'George T.',
    rating: 5,
    date: '3 weeks ago',
    text: 'Outstanding platform. Replaced 7 different tools and my monthly costs dropped by $1,800. Incredible support team.',
    verified: true,
    avatar: 'GT',
  },
  {
    name: 'Maria C.',
    rating: 5,
    date: '2 months ago',
    text: 'The AI agents handle customer inquiries 24/7. My team finally has time to focus on high-value work.',
    verified: true,
    avatar: 'MC',
  },
  {
    name: 'Andrei B.',
    rating: 5,
    date: '1 month ago',
    text: 'Went from missing 40% of leads to 0%. The speed-to-lead automation is a competitive superpower.',
    verified: true,
    avatar: 'AB',
  },
  {
    name: 'Elena R.',
    rating: 5,
    date: '3 months ago',
    text: 'Seamless onboarding, fantastic results. Our conversion rate went from 12% to 31% in 60 days.',
    verified: true,
    avatar: 'ER',
  },
  {
    name: 'Radu F.',
    rating: 5,
    date: '2 weeks ago',
    text: 'The sales pipeline management is world-class. I can see exactly where every deal stands at any time.',
    verified: true,
    avatar: 'RF',
  },
  {
    name: 'Cristina N.',
    rating: 5,
    date: '5 weeks ago',
    text: 'Best decision I made all year. My calendar is full, my team is focused, and revenue is up 3x.',
    verified: true,
    avatar: 'CN',
  },
]

export default function GoogleReviews() {
  return (
    <section className="py-24 overflow-hidden" style={{ background: 'linear-gradient(180deg, #080010 0%, #0a0018 100%)' }}>
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              {/* Google logo */}
              <div className="flex items-center gap-1 text-sm">
                <span style={{ color: '#4285F4' }}>G</span>
                <span style={{ color: '#EA4335' }}>o</span>
                <span style={{ color: '#FBBC05' }}>o</span>
                <span style={{ color: '#4285F4' }}>g</span>
                <span style={{ color: '#34A853' }}>l</span>
                <span style={{ color: '#EA4335' }}>e</span>
              </div>
              <span className="text-gray-400 text-sm">Business Reviews</span>
              <div className="flex items-center gap-1 bg-green-500/10 border border-green-500/30 px-2 py-0.5 rounded-full">
                <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-green-400 text-xs font-medium">Verified</span>
              </div>
            </div>
            <h2 className="text-4xl font-bold text-white">What Our Clients Say.</h2>
          </div>

          <div className="liquid-glass rounded-2xl px-6 py-4 text-center">
            <div className="text-4xl font-bold text-white">4.9</div>
            <div className="text-yellow-400 text-lg">★★★★★</div>
            <div className="text-gray-500 text-xs mt-1">Based on 200+ reviews</div>
          </div>
        </div>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10" style={{ background: 'linear-gradient(to right, #080010, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10" style={{ background: 'linear-gradient(to left, #080010, transparent)' }} />

        <div className="carousel-track" style={{ animationDuration: '55s' }}>
          {[...googleReviews, ...googleReviews].map((review, i) => (
            <div key={i} className="w-72 flex-shrink-0 mx-3">
              <div className="glass rounded-2xl p-5 border border-white/10 hover:border-purple-700/30 transition-all">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, #4285F4, #34A853)' }}>
                      {review.avatar}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{review.name}</div>
                      <div className="text-gray-500 text-xs">{review.date}</div>
                    </div>
                  </div>
                  {review.verified && (
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Stars */}
                <div className="text-yellow-400 text-sm mb-2">{'★'.repeat(review.rating)}</div>

                {/* Review text */}
                <p className="text-gray-400 text-xs leading-relaxed">"{review.text}"</p>

                {/* Google badge */}
                <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-1.5">
                  <span className="text-xs font-bold" style={{ background: 'linear-gradient(135deg, #4285F4, #34A853)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Google</span>
                  <span className="text-gray-600 text-xs">Business Profile</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
