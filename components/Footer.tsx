'use client'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16 px-6" style={{ background: '#060010' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="https://oryntech-seven.vercel.app/assets/logo.svg" alt="Oryntech" className="w-8 h-8" />
              <span className="text-white font-semibold text-lg">Oryntech</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">AI automation systems built to scale your revenue. One platform. 30+ tools. Zero excuses.</p>
            <div className="flex gap-3">
              {['𝕏', 'in', '📘', '▶'].map((icon, i) => (
                <button key={i} className="w-9 h-9 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors border border-white/10 hover:border-purple-500/40 text-sm font-bold">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Platform', links: ['AI Agents', 'CRM', 'Automations', 'Email & SMS', 'Funnels', 'Websites'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Partners', 'Press'] },
            { title: 'Support', links: ['Documentation', 'Help Center', 'Community', 'Status', 'Contact'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2024 Oryntech. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-gray-600 hover:text-gray-400 text-sm transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
