'use client'
import { useEffect, useRef, useState } from 'react'

// ─── Typewriter hook ───────────────────────────────────────────
function useTypewriter(phrases: string[], speed = 60, pauseMs = 1800, resetKey = 0) {
  const [display, setDisplay] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  // Reset when screen changes
  useEffect(() => {
    setDisplay('')
    setPhraseIdx(0)
    setCharIdx(0)
    setDeleting(false)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey])

  useEffect(() => {
    const current = phrases[phraseIdx] ?? ''
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pauseMs)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else {
      setDeleting(false)
      setPhraseIdx(i => (i + 1) % phrases.length)
    }

    setDisplay(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, phraseIdx, phrases, speed, pauseMs])

  return display
}

// ─── SVG icons ────────────────────────────────────────────────
const IcoGlobe    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
const IcoLink     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.1-1.1m-.757-4.9a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
const IcoCalendar = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
const IcoMail     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
const IcoGrid     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
const IcoChat     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
const IcoFilter   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 8h10M11 12h2"/></svg>
const IcoBranch   = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M6 8v8M6 8c3 0 6 2 6 4s3 4 6 4"/></svg>
const IcoStar     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
const IcoSparkle  = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>
const IcoChart    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M4 20V10m4 10V4m4 16v-8m4 8v-6"/></svg>
const IcoCard     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>

const TOOLBAR_ICONS = [IcoGlobe, IcoLink, IcoCalendar, IcoMail, IcoGrid, IcoChat, IcoFilter, IcoBranch, IcoStar, IcoSparkle, IcoChart, IcoCard]

const SIDEBAR_ITEMS = [
  { label: 'Conversations', icon: IcoChat },
  { label: 'Calendars', icon: IcoCalendar },
  { label: 'Contacts', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20H7a2 2 0 01-2-2V6a2 2 0 012-2h7l5 5v9a2 2 0 01-2 2z"/></svg> },
  { label: 'Opportunities', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg> },
  { label: 'Payments', icon: IcoCard, dividerAfter: true },
  { label: 'AI Agents', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2"/></svg> },
  { label: 'Marketing', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg> },
  { label: 'Automation', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> },
  { label: 'Sites', icon: IcoGlobe, dividerAfter: false },
  { label: 'Memberships', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg> },
  { label: 'Media Storage', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg> },
  { label: 'Reputation', icon: IcoStar },
  { label: 'Reporting', icon: IcoChart },
  { label: 'App Market', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>, dividerAfter: true },
  { label: 'Settings', icon: () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3"/></svg> },
]

const TEMPLATES = [
  { name: 'Lead Capture',   type: 'Forms',   typeColor: '#3B82F6', bgFrom: '#1a1050', bgTo: '#0d082a', accent: 'rgba(59,130,246,0.45)',   rating: '4.9', users: '2.4k' },
  { name: 'Welcome Email',  type: 'Email',   typeColor: '#10B981', bgFrom: '#0a2018', bgTo: '#051510', accent: 'rgba(16,185,129,0.4)',    rating: '4.7', users: '1.8k' },
  { name: 'Sales Funnel',   type: 'Funnels', typeColor: '#8B5CF6', bgFrom: '#18103a', bgTo: '#0e0820', accent: 'rgba(139,92,246,0.45)',   rating: '4.8', users: '3.1k' },
  { name: 'Webinar Page',   type: 'Landing', typeColor: '#F59E0B', bgFrom: '#201505', bgTo: '#130e00', accent: 'rgba(245,158,11,0.4)',    rating: '4.6', users: '1.5k' },
  { name: 'Follow-up SMS',  type: 'SMS',     typeColor: '#EF4444', bgFrom: '#200a0a', bgTo: '#130505', accent: 'rgba(239,68,68,0.4)',     rating: '4.5', users: '980'  },
  { name: 'Booking Form',   type: 'Forms',   typeColor: '#06B6D4', bgFrom: '#051820', bgTo: '#030f14', accent: 'rgba(6,182,212,0.4)',     rating: '4.8', users: '2.1k' },
]

// ─── Screen configs ────────────────────────────────────────────
const SCREENS = [
  {
    tabIdx:       10,  // IcoChart
    sidebarIdx:   12,  // Reporting
    tabTitle:     'Command Center',
    tabSub:       'Track what works',
    searchPhrases: ['Search leads...', 'John Smith', 'TechCorp Inc', 'Sarah Davis'],
  },
  {
    tabIdx:       4,   // IcoGrid
    sidebarIdx:   8,   // Sites
    tabTitle:     'Pre Built Templates',
    tabSub:       'Ready to Convert',
    searchPhrases: ['Search templates...', 'Lead Capture', 'Welcome Email', 'Sales Funnel'],
  },
  {
    tabIdx:       3,   // IcoMail
    sidebarIdx:   6,   // Marketing
    tabTitle:     'Email Campaigns',
    tabSub:       'Plan, Schedule, Publish',
    searchPhrases: ['Search campaigns...', 'Black Friday', 'Welcome Series', 'Re-engagement'],
  },
]

const TOP_LEADS = [
  { name: 'Sarah Mitchell', company: 'TechCorp Inc',   value: '$12,500', status: 'Hot',    statusColor: '#ef4444' },
  { name: 'James Rivera',   company: 'Growth Labs',    value: '$8,200',  status: 'Warm',   statusColor: '#f59e0b' },
  { name: 'Emma Chen',      company: 'Scale Media',    value: '$15,000', status: 'Hot',    statusColor: '#ef4444' },
  { name: 'David Park',     company: 'Apex Solutions', value: '$6,400',  status: 'New',    statusColor: '#06B6D4' },
]

const CAMPAIGNS = [
  { name: 'Black Friday Promo',    status: 'Active',    opens: '48.2%', clicks: '9.4%',  color: '#4ade80', sent: '12.4K' },
  { name: 'Welcome Series #3',     status: 'Active',    opens: '61.5%', clicks: '14.2%', color: '#4ade80', sent: '3.8K'  },
  { name: 'Re-engagement Flow',    status: 'Scheduled', opens: '—',     clicks: '—',     color: '#fbbf24', sent: '5.1K'  },
  { name: 'Product Launch Teaser', status: 'Draft',     opens: '—',     clicks: '—',     color: '#6b7280', sent: '—'     },
]

const CHART_BARS = [
  { label: 'Mon', h: 55, v: '$8.2K' }, { label: 'Tue', h: 70, v: '$10.4K' },
  { label: 'Wed', h: 48, v: '$7.1K' }, { label: 'Thu', h: 88, v: '$13.1K' },
  { label: 'Fri', h: 72, v: '$10.7K'}, { label: 'Sat', h: 60, v: '$8.9K'  },
  { label: 'Sun', h: 95, v: '$14.2K'},
]

export default function Hero() {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // ── Active screen (0 = Command Center, 1 = Templates, 2 = Email) ──
  const [activeScreen, setActiveScreen] = useState(0)
  const [cardHover, setCardHover]       = useState<number | null>(null)
  const [liveMetrics, setLiveMetrics]   = useState({ leads: 2847, revenue: 48.2, active: 3, converted: 47 })
  const [toast, setToast]               = useState<string | null>(null)

  const screen = SCREENS[activeScreen]

  const TOASTS = [
    '🎯 New lead: Sarah from TechCorp',
    '💰 Deal closed: $12,500',
    '⚡ Automation triggered: Follow-up SMS',
    '📈 Conversion rate +2.1%',
    '✅ Meeting booked: Thursday 2pm',
    '🤖 AI replied in 0.8s to Mike C.',
  ]

  // Live metrics ticker
  useEffect(() => {
    let idx = 0
    const t = setInterval(() => {
      setLiveMetrics(prev => ({
        leads:     prev.leads + Math.floor(Math.random() * 3 + 1),
        revenue:   parseFloat((prev.revenue + Math.random() * 0.5 + 0.1).toFixed(1)),
        active:    Math.floor(Math.random() * 2) + 2,
        converted: prev.converted + Math.floor(Math.random() * 2),
      }))
      const msg = TOASTS[idx % TOASTS.length]; idx++
      setToast(msg)
      setTimeout(() => setToast(null), 2800)
    }, 4200)
    return () => clearInterval(t)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Cycle through screens every 5s
  useEffect(() => {
    const t = setInterval(() => {
      setActiveScreen(prev => (prev + 1) % SCREENS.length)
    }, 5000)
    return () => clearInterval(t)
  }, [])

  // Typewriter — resets on screen change via resetKey
  const typedSearch = useTypewriter(screen.searchPhrases, 55, 1600, activeScreen)

  // ── Canvas: stars + shooting stars covering full section ──
  useEffect(() => {
    const canvas  = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setSize = () => {
      canvas.width  = section.offsetWidth
      canvas.height = section.offsetHeight
    }
    const ro = new ResizeObserver(setSize)
    ro.observe(section)
    setSize()

    const stars: { x: number; y: number; r: number; alpha: number; spd: number }[] = []
    const initStars = () => {
      stars.length = 0
      for (let i = 0; i < 280; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.3 + 0.2,
          alpha: Math.random() * 0.65 + 0.2,
          spd: Math.random() * 0.35 + 0.05,
        })
      }
    }
    initStars()

    const shooters: {
      x: number; y: number; len: number; spd: number
      angle: number; op: number; active: boolean; t: number; delay: number
    }[] = []
    for (let i = 0; i < 7; i++) {
      shooters.push({
        x: 0, y: 0,
        len:   Math.random() * 150 + 80,
        spd:   Math.random() * 8 + 5,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        op: 0, active: false, t: 0,
        delay: Math.random() * 180 + i * 90,
      })
    }

    let frame = 0, animId: number

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const s of stars) {
        const tw = Math.sin(frame * s.spd * 0.017 + s.x * 0.01) * 0.35 + 0.65
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.alpha * tw})`
        ctx.fill()
      }

      for (const ss of shooters) {
        if (frame < ss.delay) continue
        if (!ss.active) {
          ss.active = true
          ss.x = Math.random() * canvas.width * 0.75 + canvas.width * 0.1
          ss.y = Math.random() * canvas.height * 0.55
          ss.t = 0
        }
        ss.t++
        const dur = 95
        if (ss.t < dur) {
          const p  = ss.t / dur
          ss.op = p < 0.25 ? p / 0.25 : p > 0.65 ? (1 - p) / 0.35 : 1
          const tailLen = ss.len * Math.min(p * 4, 1)
          const tx = ss.x - Math.cos(ss.angle) * tailLen
          const ty = ss.y - Math.sin(ss.angle) * tailLen
          const hx = ss.x + Math.cos(ss.angle) * ss.spd * ss.t
          const hy = ss.y + Math.sin(ss.angle) * ss.spd * ss.t
          const g  = ctx.createLinearGradient(tx, ty, hx, hy)
          g.addColorStop(0,   'rgba(255,255,255,0)')
          g.addColorStop(0.5, `rgba(196,181,253,${ss.op * 0.55})`)
          g.addColorStop(1,   `rgba(255,255,255,${ss.op})`)
          ctx.beginPath()
          ctx.moveTo(tx, ty)
          ctx.lineTo(hx, hy)
          ctx.strokeStyle = g
          ctx.lineWidth = 1.8
          ctx.stroke()
          ctx.beginPath()
          ctx.arc(hx, hy, 2.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255,255,255,${ss.op * 0.9})`
          ctx.fill()
        } else {
          ss.active = false
          ss.delay  = frame + Math.random() * 160 + 70
        }
      }

      const cx = canvas.width / 2
      ;[
        { x: cx - 200, y: canvas.height * 0.22, r: 500, c: 'rgba(88,28,135,0.22)' },
        { x: cx + 280, y: canvas.height * 0.14, r: 380, c: 'rgba(124,58,237,0.13)' },
      ].forEach(({ x, y, r, c }) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r)
        g.addColorStop(0, c)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      })

      frame++
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => { cancelAnimationFrame(animId); ro.disconnect() }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg,#07000f 0%,#0d0020 32%,#090015 66%,#080010 100%)' }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />

      {/* Constellation */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ zIndex: 1 }}>
        <svg width="100%" height="60%">
          <line x1="8%" y1="18%" x2="22%" y2="32%" stroke="rgba(124,58,237,0.5)" strokeWidth="0.6"/>
          <line x1="22%" y1="32%" x2="38%" y2="22%" stroke="rgba(124,58,237,0.5)" strokeWidth="0.6"/>
          <line x1="72%" y1="12%" x2="84%" y2="28%" stroke="rgba(124,58,237,0.5)" strokeWidth="0.6"/>
          <line x1="84%" y1="28%" x2="91%" y2="17%" stroke="rgba(124,58,237,0.5)" strokeWidth="0.6"/>
          <circle cx="8%"  cy="18%" r="2.5" fill="rgba(167,139,250,0.55)"/>
          <circle cx="22%" cy="32%" r="2"   fill="rgba(167,139,250,0.45)"/>
          <circle cx="38%" cy="22%" r="1.8" fill="rgba(167,139,250,0.4)"/>
          <circle cx="72%" cy="12%" r="2.5" fill="rgba(167,139,250,0.55)"/>
          <circle cx="84%" cy="28%" r="2"   fill="rgba(167,139,250,0.45)"/>
          <circle cx="91%" cy="17%" r="2.5" fill="rgba(167,139,250,0.5)"/>
        </svg>
      </div>

      {/* ── HERO TEXT ──────────────────────────────────────── */}
      <div className="relative text-center max-w-4xl mx-auto px-6 pt-44 pb-20" style={{ zIndex: 2 }}>
        <div className="badge-pill mb-8 mx-auto w-fit">
          <span>✦</span> ORYNTECH — AI AUTOMATION AGENCY
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold leading-[1.08] mb-6 tracking-tight">
          <span className="text-white">Print Money Like A</span>
          <br/>
          <span className="gradient-text">F*cking Machine.</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Leads slipping. Replies late. Follow-ups skipped. Your competitors are automating.{' '}
          <span className="text-white font-semibold">One payment. 30+ AI tools.</span>{' '}
          A business that runs without you.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[['⚡','One-time payment'],['🤖','AI running 24/7'],['🔒','Zero hidden fees']].map(([icon, text]) => (
            <div key={text} className="glass px-4 py-2 rounded-full text-sm text-gray-300 flex items-center gap-2 border border-purple-800/30">
              <span>{icon}</span>{text}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <button className="btn-primary text-base px-8 py-4">Get Started Free →</button>
          <button className="btn-outline text-base px-8 py-4">Watch Demo ▶</button>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {['#7C3AED','#06B6D4','#10B981','#F59E0B'].map((c,i)=>(
                <div key={i} className="w-7 h-7 rounded-full border-2 border-[#07000f]" style={{background:c}}/>
              ))}
            </div>
            <span>500+ businesses scaled</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-yellow-400">★★★★★</span><span>4.9/5 rating</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400"/>
            <span>Live support 24/7</span>
          </div>
        </div>
      </div>

      {/* ── DASHBOARD MOCKUP ─────────────────────────── */}
      <div className="relative max-w-6xl mx-auto px-6 pb-0" style={{ zIndex: 2 }}>
        <div className="absolute inset-x-0 top-0 h-48 pointer-events-none" style={{background:'radial-gradient(ellipse 60% 40% at 50% 0%,rgba(124,58,237,0.32) 0%,transparent 100%)'}}/>

        {/* ── ROTATING BORDER WRAPPER ── */}
        <div className="rotating-border-wrap" style={{boxShadow:'0 0 80px rgba(107,33,168,0.3),0 40px 80px rgba(0,0,0,0.7)'}}>
          <div className="rotating-beam"/>
          <div className="rotating-border-inner">

            {/* ── TOOLBAR ── */}
            <div
              className="flex items-center gap-3 px-5 py-3.5 border-b border-white/8"
              style={{background:'rgba(255,255,255,0.03)'}}
            >
              <div className="flex items-center gap-2">
                {TOOLBAR_ICONS.map((Icon, i) => (
                  <div
                    key={i}
                    className="relative transition-all duration-500 rounded-md p-1"
                    style={{
                      color:      i === screen.tabIdx ? '#fff' : 'rgba(107,114,128,0.7)',
                      background: i === screen.tabIdx ? 'rgba(124,58,237,0.18)' : 'transparent',
                      filter:     i === screen.tabIdx ? 'drop-shadow(0 0 6px rgba(167,139,250,0.9))' : 'none',
                      transform:  i === screen.tabIdx ? 'scale(1.15)' : 'scale(1)',
                    }}
                  >
                    <Icon />
                    {i === screen.tabIdx && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400"/>
                    )}
                  </div>
                ))}
              </div>

              <div className="w-px h-5 bg-white/10 mx-1 flex-shrink-0"/>

              {/* Animated tab label */}
              <div className="flex items-center gap-1.5 overflow-hidden">
                <span
                  key={`title-${activeScreen}`}
                  className="text-sm font-semibold text-white whitespace-nowrap"
                  style={{animation:'fadeSlideIn 0.35s ease'}}
                >
                  {screen.tabTitle}
                </span>
                <span
                  key={`sub-${activeScreen}`}
                  className="text-sm text-gray-500 whitespace-nowrap"
                  style={{animation:'fadeSlideIn 0.4s ease 0.05s both'}}
                >
                  {screen.tabSub}
                </span>
              </div>

              {/* Screen indicator dots */}
              <div className="flex-1"/>
              <div className="flex items-center gap-1.5 mr-2">
                {SCREENS.map((_, i) => (
                  <div
                    key={i}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width:  i === activeScreen ? 16 : 5,
                      height: 5,
                      background: i === activeScreen ? 'rgba(124,58,237,0.9)' : 'rgba(255,255,255,0.15)',
                    }}
                  />
                ))}
              </div>

              <style>{`
                @keyframes fadeSlideIn { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:translateY(0)} }
                @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
                @keyframes liqCardAnim { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
                @keyframes screenFade { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
              `}</style>
            </div>

            {/* ── LIVE METRICS STRIP ── */}
            <div className="flex items-center gap-4 px-5 py-2 overflow-hidden border-b border-white/5" style={{background:'rgba(124,58,237,0.04)'}}>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div style={{width:6,height:6,borderRadius:'50%',background:'#4ade80',animation:'livePulse 1.4s ease-in-out infinite'}}/>
                <span style={{color:'#4ade80',fontSize:9,fontWeight:700,letterSpacing:'0.12em'}}>LIVE</span>
              </div>
              <div className="w-px h-3 bg-white/10 flex-shrink-0"/>
              {[
                {label:'Leads',    value:liveMetrics.leads.toLocaleString(), color:'#a78bfa', up:true},
                {label:'MRR',      value:`$${liveMetrics.revenue}K`,         color:'#06B6D4', up:true},
                {label:'Flows',    value:`${liveMetrics.active} active`,     color:'#4ade80', up:false},
                {label:'Today',    value:`${liveMetrics.converted} converted`,color:'#fbbf24', up:true},
              ].map((m,i) => (
                <div key={i} className="flex items-center gap-1 flex-shrink-0">
                  <span style={{color:'rgba(156,163,175,0.5)',fontSize:9}}>{m.label}</span>
                  <span key={m.value} style={{color:m.color,fontSize:9,fontWeight:700,animation:'metricPop 0.5s ease'}}>{m.value}</span>
                  {m.up && <span style={{color:'#4ade80',fontSize:8}}>↑</span>}
                </div>
              ))}
              <div className="flex-1"/>
              <div className="overflow-hidden max-w-48">
                {toast && (
                  <span key={toast} style={{color:'rgba(196,181,253,0.7)',fontSize:9,animation:'fadeSlideIn 0.3s ease'}}>{toast}</span>
                )}
              </div>
            </div>

            {/* ── APP BODY ── */}
            <div className="flex" style={{minHeight:'540px'}}>

              {/* Sidebar */}
              <div className="w-56 border-r border-white/8 p-4 flex-shrink-0" style={{background:'rgba(255,255,255,0.015)'}}>
                <div className="flex items-center gap-2.5 mb-5 px-1">
                  <img src="https://oryntech-seven.vercel.app/assets/logo.svg" alt="" className="w-7 h-7"/>
                  <span className="text-white text-sm font-semibold">Oryntech OS</span>
                </div>

                <div className="mb-4 px-1">
                  <div className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-lg px-2.5 py-1.5">
                    <svg className="w-3 h-3 text-gray-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <span className="text-gray-500 text-xs">Se...</span>
                  </div>
                </div>

                {SIDEBAR_ITEMS.map((item, i) => {
                  const isActive = i === screen.sidebarIdx
                  const Icon = item.icon
                  return (
                    <div key={item.label}>
                      <div
                        className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg mb-0.5 text-xs transition-all duration-500 text-left"
                        style={{
                          background:   isActive ? 'rgba(107,33,168,0.3)'  : 'transparent',
                          color:        isActive ? '#fff' : 'rgba(107,114,128,0.9)',
                          border:       isActive ? '1px solid rgba(124,58,237,0.35)' : '1px solid transparent',
                          boxShadow:    isActive ? '0 0 12px rgba(124,58,237,0.15)' : 'none',
                        }}
                      >
                        <span style={{color: isActive ? '#a78bfa' : 'rgba(107,114,128,0.7)'}}><Icon/></span>
                        <span className="flex-1">{item.label}</span>
                        {item.label === 'Conversations' && !isActive && (
                          <span style={{background:'rgba(239,68,68,0.2)',color:'#f87171',fontSize:8,padding:'1px 5px',borderRadius:8,fontWeight:700}}>12</span>
                        )}
                        {item.label === 'AI Agents' && !isActive && (
                          <span style={{background:'rgba(124,58,237,0.25)',color:'#a78bfa',fontSize:8,padding:'1px 5px',borderRadius:8,fontWeight:700}}>3</span>
                        )}
                        {item.label === 'Marketing' && !isActive && (
                          <span style={{background:'rgba(6,182,212,0.2)',color:'#67e8f9',fontSize:7,padding:'1px 4px',borderRadius:6,fontWeight:700}}>NEW</span>
                        )}
                        {isActive && <div className="w-1 h-5 rounded-sm" style={{background:'linear-gradient(to bottom,#7C3AED,#5B21B6)'}}/>}
                      </div>
                      {item.dividerAfter && <div className="my-2 border-t border-white/5"/>}
                    </div>
                  )
                })}
              </div>

              {/* Main content — switches per screen */}
              <div className="flex-1 flex flex-col">
                {/* App header */}
                <div className="flex items-center justify-between px-6 py-3 border-b border-white/8" style={{background:'rgba(255,255,255,0.02)'}}>
                  <div className="flex-1 max-w-sm mx-6">
                    <div className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl px-3 py-1.5">
                      <svg className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                      <span className="text-gray-400 text-xs">
                        {typedSearch}
                        <span className="inline-block w-0.5 h-3 bg-purple-400 ml-0.5 align-middle" style={{animation:'blink 1s step-end infinite'}}/>
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                      <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full"/>
                    </div>
                    <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3"/></svg>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{background:'linear-gradient(135deg,#7C3AED,#06B6D4)'}}>JD</div>
                    <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                  </div>
                </div>

                {/* ── SCREEN CONTENT ── */}
                <div
                  key={activeScreen}
                  className="flex-1 p-5 overflow-hidden"
                  style={{animation:'screenFade 0.45s ease'}}
                >

                  {/* ─── SCREEN 0: COMMAND CENTER ─── */}
                  {activeScreen === 0 && (
                    <>
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-white font-semibold text-base">Command Center</h3>
                          <p className="text-gray-500 text-xs mt-0.5">Live overview · Updated just now</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-xs text-gray-400 border border-white/10 px-2.5 py-1 rounded-lg">This week ▾</div>
                          <button className="text-xs text-purple-400 border border-purple-500/30 px-2.5 py-1 rounded-lg hover:bg-purple-500/10 transition-colors">Export</button>
                        </div>
                      </div>

                      {/* Metric cards */}
                      <div className="grid grid-cols-4 gap-3 mb-4">
                        {[
                          { label: 'Total Leads',   value: liveMetrics.leads.toLocaleString(), sub: '+12 today',      color: '#a78bfa', Icon: IcoFilter  },
                          { label: 'Revenue',        value: `$${liveMetrics.revenue}K`,         sub: '+$1.2K today',  color: '#06B6D4', Icon: IcoChart   },
                          { label: 'Conv. Rate',     value: '24.8%',                            sub: '+0.3% this wk', color: '#4ade80', Icon: IcoSparkle },
                          { label: 'Active Deals',   value: '156',                              sub: '8 closing soon',color: '#fbbf24', Icon: IcoBranch  },
                        ].map((m, i) => (
                          <div key={i} className="rounded-xl p-3 border" style={{background:'rgba(255,255,255,0.025)',borderColor:'rgba(255,255,255,0.07)'}}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-gray-500" style={{fontSize:10}}>{m.label}</span>
                              <span style={{color:m.color,opacity:0.7}}><m.Icon/></span>
                            </div>
                            <div key={m.value} className="font-bold text-lg mb-0.5" style={{color:m.color,animation:'metricPop 0.5s ease'}}>{m.value}</div>
                            <div style={{color:'rgba(74,222,128,0.65)',fontSize:9}}>{m.sub} ↑</div>
                          </div>
                        ))}
                      </div>

                      {/* Chart + Leads */}
                      <div className="grid grid-cols-2 gap-3" style={{height:210}}>
                        {/* Revenue bar chart */}
                        <div className="rounded-xl border p-3.5 flex flex-col" style={{background:'rgba(255,255,255,0.02)',borderColor:'rgba(255,255,255,0.06)'}}>
                          <p className="text-white text-xs font-semibold mb-3">Revenue This Week</p>
                          <div className="flex-1 flex items-end gap-1.5 pb-1">
                            {CHART_BARS.map((b, i) => (
                              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                <div
                                  className="w-full rounded-t-md transition-all duration-700"
                                  style={{
                                    height: `${b.h}%`,
                                    background: i === 6
                                      ? 'linear-gradient(to top,#7C3AED,#a78bfa)'
                                      : 'linear-gradient(to top,rgba(124,58,237,0.3),rgba(124,58,237,0.5))',
                                    boxShadow: i === 6 ? '0 0 10px rgba(124,58,237,0.4)' : 'none',
                                  }}
                                />
                                <span style={{color:'rgba(107,114,128,0.6)',fontSize:8}}>{b.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Top leads */}
                        <div className="rounded-xl border p-3.5 flex flex-col" style={{background:'rgba(255,255,255,0.02)',borderColor:'rgba(255,255,255,0.06)'}}>
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-white text-xs font-semibold">Top Leads</p>
                            <span style={{color:'#a78bfa',fontSize:9,cursor:'pointer'}}>View all →</span>
                          </div>
                          <div className="space-y-2 flex-1">
                            {TOP_LEADS.map((lead, i) => (
                              <div key={i} className="flex items-center gap-2.5">
                                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{background:`linear-gradient(135deg,#7C3AED,#06B6D4)`,color:'#fff'}}>
                                  {lead.name[0]}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-white text-xs font-medium truncate">{lead.name}</p>
                                  <p className="text-gray-600 truncate" style={{fontSize:9}}>{lead.company}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                  <p className="text-white text-xs font-semibold">{lead.value}</p>
                                  <span className="text-xs font-semibold" style={{color:lead.statusColor,fontSize:9}}>{lead.status}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* ─── SCREEN 1: TEMPLATES ─── */}
                  {activeScreen === 1 && (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-white font-semibold text-base">Templates</h3>
                          <p className="text-gray-500 text-xs mt-0.5">156 ready to use</p>
                        </div>
                        <button className="flex items-center gap-1.5 text-xs text-gray-400 border border-white/10 px-3 py-1.5 rounded-xl hover:bg-white/5 transition-colors">
                          <IcoFilter/> Filter
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {TEMPLATES.map((tpl, i) => (
                          <div
                            key={tpl.name}
                            className="rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300"
                            style={{
                              background: `linear-gradient(160deg,${tpl.bgFrom} 0%,${tpl.bgTo} 60%,${tpl.bgFrom} 100%)`,
                              backgroundSize: '200% 200%',
                              animation: `liqCardAnim ${9 + i * 1.8}s ease infinite`,
                              borderColor: cardHover === i ? `${tpl.typeColor}60` : 'rgba(255,255,255,0.08)',
                              transform:   cardHover === i ? 'translateY(-3px) scale(1.018)' : 'none',
                              boxShadow:   cardHover === i ? `0 14px 36px ${tpl.typeColor}30, 0 0 0 1px ${tpl.typeColor}30` : 'none',
                            }}
                            onMouseEnter={() => setCardHover(i)}
                            onMouseLeave={() => setCardHover(null)}
                          >
                            <div className="relative h-28">
                              <div className="absolute inset-0" style={{background:`radial-gradient(ellipse 80% 55% at 50% 10%,${tpl.accent} 0%,transparent 100%)`}}/>
                              <div className="absolute top-3 right-3">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{color:tpl.typeColor,opacity:0.85}}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                                </svg>
                              </div>
                            </div>
                            <div className="px-3.5 py-3 border-t border-white/6">
                              <p className="text-white text-xs font-semibold mb-2">{tpl.name}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs px-2 py-0.5 rounded-lg font-semibold" style={{background:`${tpl.typeColor}28`,color:tpl.typeColor,border:`1px solid ${tpl.typeColor}45`}}>{tpl.type}</span>
                                <div className="flex items-center gap-1">
                                  <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                                  <span className="text-yellow-400 text-xs">{tpl.rating}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* ─── SCREEN 2: EMAIL CAMPAIGNS ─── */}
                  {activeScreen === 2 && (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-white font-semibold text-base">Email Campaigns</h3>
                          <p className="text-gray-500 text-xs mt-0.5">4 campaigns · 24.8K emails sent</p>
                        </div>
                        <button className="flex items-center gap-1.5 text-xs text-white border border-purple-500/40 px-3 py-1.5 rounded-xl transition-colors" style={{background:'rgba(124,58,237,0.15)'}}>
                          + New Campaign
                        </button>
                      </div>

                      {/* Email stats */}
                      <div className="grid grid-cols-4 gap-3 mb-4">
                        {[
                          { label: 'Sent',        value: '24.8K', color: '#a78bfa', Icon: IcoMail    },
                          { label: 'Open Rate',   value: '42.5%', color: '#06B6D4', Icon: IcoSparkle },
                          { label: 'Click Rate',  value: '8.7%',  color: '#4ade80', Icon: IcoLink    },
                          { label: 'Subscribers', value: '5.8K',  color: '#fbbf24', Icon: IcoStar    },
                        ].map((m, i) => (
                          <div key={i} className="rounded-xl p-3 border" style={{background:'rgba(255,255,255,0.025)',borderColor:'rgba(255,255,255,0.07)'}}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-gray-500" style={{fontSize:10}}>{m.label}</span>
                              <span style={{color:m.color,opacity:0.7}}><m.Icon/></span>
                            </div>
                            <div className="font-bold text-lg" style={{color:m.color}}>{m.value}</div>
                          </div>
                        ))}
                      </div>

                      {/* Campaign list */}
                      <div className="rounded-xl border overflow-hidden" style={{borderColor:'rgba(255,255,255,0.07)'}}>
                        <div className="grid px-4 py-2 border-b border-white/6" style={{gridTemplateColumns:'1fr 80px 70px 70px 70px',background:'rgba(255,255,255,0.02)'}}>
                          {['Campaign', 'Status', 'Sent', 'Opens', 'Clicks'].map(h => (
                            <span key={h} className="text-gray-600 font-medium" style={{fontSize:9}}>{h}</span>
                          ))}
                        </div>
                        {CAMPAIGNS.map((c, i) => (
                          <div
                            key={i}
                            className="grid px-4 py-2.5 border-b border-white/4 items-center transition-colors hover:bg-white/3"
                            style={{gridTemplateColumns:'1fr 80px 70px 70px 70px'}}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{background:c.color}}/>
                              <span className="text-white text-xs font-medium">{c.name}</span>
                            </div>
                            <span
                              className="text-xs font-semibold px-1.5 py-0.5 rounded-md w-fit"
                              style={{
                                background: c.status === 'Active' ? 'rgba(74,222,128,0.12)' : c.status === 'Scheduled' ? 'rgba(251,191,36,0.12)' : 'rgba(107,114,128,0.12)',
                                color: c.status === 'Active' ? '#4ade80' : c.status === 'Scheduled' ? '#fbbf24' : '#6b7280',
                              }}
                            >
                              {c.status}
                            </span>
                            <span className="text-gray-400 text-xs">{c.sent}</span>
                            <span className="text-xs" style={{color: c.opens === '—' ? '#374151' : '#06B6D4'}}>{c.opens}</span>
                            <span className="text-xs" style={{color: c.clicks === '—' ? '#374151' : '#4ade80'}}>{c.clicks}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                </div>{/* /screen content */}
              </div>{/* /main content */}
            </div>{/* /app body */}

            {/* ── FLOATING TOAST ── */}
            {toast && (
              <div
                key={toast}
                style={{
                  position:'absolute', bottom:20, right:20, zIndex:30,
                  background:'rgba(14,6,32,0.96)',
                  border:'1px solid rgba(124,58,237,0.45)',
                  borderRadius:12, padding:'8px 14px',
                  animation:'notifSlideUp 0.35s ease',
                  boxShadow:'0 8px 32px rgba(0,0,0,0.5),0 0 20px rgba(124,58,237,0.15)',
                  backdropFilter:'blur(12px)',
                  maxWidth:230,
                }}
              >
                <div className="flex items-center gap-2">
                  <div style={{width:5,height:5,borderRadius:'50%',background:'#a78bfa',flexShrink:0,animation:'livePulse 1.2s ease-in-out infinite'}}/>
                  <span style={{color:'#c4b5fd',fontSize:11,lineHeight:1.4}}>{toast}</span>
                </div>
              </div>
            )}
          </div>{/* /rotating-border-inner */}
        </div>{/* /rotating-border-wrap */}

        {/* Fade into next section */}
        <div className="h-24 -mt-1" style={{background:'linear-gradient(to bottom,transparent,#080010)'}}/>
      </div>
    </section>
  )
}
