'use client'

const integrations = [
  {
    name: 'TikTok', color: '#EE1D52',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#EE1D52'}}><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg>,
  },
  {
    name: 'Meta', color: '#0866FF',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#0866FF'}}><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>,
  },
  {
    name: 'Google', color: '#4285F4',
    icon: <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>,
  },
  {
    name: 'Stripe', color: '#635BFF',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#635BFF'}}><path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.91 5.623a20.064 20.064 0 007.199 1.439c2.618 0 4.83-.619 6.328-1.813 1.577-1.242 2.374-3.13 2.374-5.528-.005-4.099-2.498-5.826-6.349-7.237z"/></svg>,
  },
  {
    name: 'Shopify', color: '#96BF48',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#96BF48'}}><path d="M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.116-.192-.213-.192s-1.94-.135-1.94-.135-.946-1.117-1.33-1.173a16.3 16.3 0 00-.443 1.388c-.656-.192-1.388-.289-2.182-.289-.096 0-.192 0-.289.019C13.148.753 11.798 0 10.7 0c-3.107 0-4.602 3.877-5.065 5.853-.981.289-1.656.521-1.733.558-.578.173-.598.193-.676.732C3.168 7.539 1 22.766 1 22.766L15.337 23.98z"/></svg>,
  },
  {
    name: 'Slack', color: '#E01E5A',
    icon: <svg viewBox="0 0 24 24" className="w-6 h-6"><path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52zm1.27 0a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.833 24a2.528 2.528 0 01-2.521-2.522v-6.313z"/><path fill="#36C5F0" d="M8.833 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.833 0a2.528 2.528 0 012.521 2.522v2.52H8.833zm0 1.27a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.833a2.528 2.528 0 012.522-2.521h6.311z"/><path fill="#2EB67D" d="M18.956 8.833a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.833a2.528 2.528 0 01-2.522 2.521h-2.522V8.833zm-1.27 0a2.528 2.528 0 01-2.521 2.521 2.528 2.528 0 01-2.521-2.521V2.522A2.528 2.528 0 0115.165 0a2.528 2.528 0 012.521 2.522v6.311z"/><path fill="#ECB22E" d="M15.165 18.956a2.528 2.528 0 012.521 2.522A2.528 2.528 0 0115.165 24a2.528 2.528 0 01-2.521-2.522v-2.522h2.521zm0-1.27a2.528 2.528 0 01-2.521-2.521 2.528 2.528 0 012.521-2.521h6.312A2.528 2.528 0 0124 15.165a2.528 2.528 0 01-2.523 2.521h-6.312z"/></svg>,
  },
  {
    name: 'Zapier', color: '#FF4A00',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#FF4A00'}}><path d="M11.995 0C5.374.006.006 5.374 0 11.995v.01C.006 18.626 5.374 23.994 11.995 24h.01C18.626 23.994 23.994 18.626 24 12.005v-.01C23.994 5.374 18.626.006 12.005 0h-.01zM12 18.24l-1.03-3.18H7.82l2.698-1.96-1.03-3.18L12 11.88l2.512-1.98-1.03 3.18 2.698 1.96h-3.15L12 18.24z"/></svg>,
  },
  {
    name: 'Instagram', color: '#E1306C',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><defs><linearGradient id="ig2" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#F58529"/><stop offset="50%" stopColor="#DD2A7B"/><stop offset="100%" stopColor="#8134AF"/></linearGradient></defs><path fill="url(#ig2)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
  },
  {
    name: 'LinkedIn', color: '#0A66C2',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#0A66C2'}}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  },
  {
    name: 'HubSpot', color: '#FF7A59',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#FF7A59'}}><path d="M18.164 7.93V5.084a2.198 2.198 0 001.253-1.978V3.04a2.198 2.198 0 00-2.195-2.195h-.067a2.198 2.198 0 00-2.195 2.195v.067a2.198 2.198 0 001.253 1.978V7.93a6.232 6.232 0 00-2.969 1.31L5.49 4.101a2.45 2.45 0 00.083-.628 2.468 2.468 0 10-2.468 2.468c.337 0 .659-.068.955-.19l9.57 5.057A6.24 6.24 0 0012.4 13.54c0 .68.11 1.333.312 1.943l-2.902 1.677a2.077 2.077 0 00-1.347-.493 2.083 2.083 0 10.005 4.166 2.083 2.083 0 002.083-2.083 2.08 2.08 0 00-.024-.33l2.894-1.67A6.23 6.23 0 0018.164 7.93z"/></svg>,
  },
  {
    name: 'Notion', color: '#E2E2E2',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#e2e2e2'}}><path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/></svg>,
  },
  {
    name: 'Twilio', color: '#F22F46',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" style={{color:'#F22F46'}}><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 20.25c-4.549 0-8.25-3.701-8.25-8.25S7.451 3.75 12 3.75 20.25 7.451 20.25 12 16.549 20.25 12 20.25zm3.75-10.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm-6-6a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm0 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"/></svg>,
  },
]

function LogoBadge({ item, idx }: { item: typeof integrations[0]; idx: number }) {
  const speed = 3.5 + (idx % 6) * 0.55
  const hex = item.color.replace('#', '')
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)

  return (
    <div style={{ position: 'relative', padding: '1.5px', borderRadius: 18, overflow: 'hidden', flexShrink: 0, margin: '0 8px' }}>
      {/* Spinning border beam — brand-colored */}
      <div style={{
        position: 'absolute', width: '220%', height: '220%', top: '-60%', left: '-60%',
        borderRadius: '50%',
        background: `conic-gradient(from 0deg, transparent 0deg, rgba(${r},${g},${b},0.7) 35deg, rgba(${r},${g},${b},0.4) 65deg, transparent 100deg, transparent 360deg)`,
        animation: `spinConic ${speed}s linear infinite`,
        pointerEvents: 'none',
      }} />
      {/* Inner badge */}
      <div style={{
        position: 'relative', zIndex: 1, borderRadius: 16.5,
        background: 'rgba(11,5,22,0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '12px 22px',
        display: 'flex', alignItems: 'center', gap: 11,
      }}>
        <div style={{ flexShrink: 0 }}>{item.icon}</div>
        <span style={{ color: '#e8ecf4', fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap', letterSpacing: '-0.01em' }}>
          {item.name}
        </span>
      </div>
    </div>
  )
}

export default function Integrations() {
  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#080010' }}>
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full opacity-[0.07]" style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,1) 0%, transparent 70%)' }} />
      </div>

      {/* Title */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6" style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa' }}>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          Seamless Integrations
        </div>
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4 interactive-heading leading-tight">
          Connect Every Tool You Love
        </h2>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Sync with 100+ apps instantly. No code. No friction.{' '}
          <span className="text-gray-300 font-medium">Just pure automation.</span>
        </p>
      </div>

      {/* ── TILTED STRIP ── */}
      <div style={{
        position: 'relative',
        transform: 'skewY(-4deg)',
        padding: '32px 0',
        background: 'rgba(14,7,28,0.7)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderTop: '1px solid rgba(124,58,237,0.22)',
        borderBottom: '1px solid rgba(124,58,237,0.22)',
        overflow: 'hidden',
      }}>
        {/* Glow bar inside strip */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 120% at 50% 50%, rgba(124,58,237,0.11) 0%, rgba(6,182,212,0.04) 60%, transparent 100%)', pointerEvents: 'none' }} />

        {/* Logos stay tilted with the strip */}
        <div style={{ overflow: 'hidden', position: 'relative' }}>
          {/* Edge fades */}
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 120, zIndex: 10, background: 'linear-gradient(to right, rgba(14,7,28,0.98), transparent)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 120, zIndex: 10, background: 'linear-gradient(to left, rgba(14,7,28,0.98), transparent)', pointerEvents: 'none' }} />

          {/* Single scrolling row */}
          <div className="carousel-track" style={{ animationDuration: '38s' }}>
            {[...integrations, ...integrations].map((item, i) => (
              <LogoBadge key={i} item={item} idx={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-16 relative z-10">
        <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-2xl border border-white/10">
          <div className="flex -space-x-1.5">
            {['#7C3AED', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'].map((c, i) => (
              <div key={i} className="w-5 h-5 rounded-full border border-[#080010]" style={{ background: c }} />
            ))}
          </div>
          <span className="text-gray-400 text-sm">100+ integrations available</span>
          <span className="text-purple-400 text-sm font-medium cursor-pointer hover:text-purple-300 transition-colors">View all →</span>
        </div>
      </div>
    </section>
  )
}
