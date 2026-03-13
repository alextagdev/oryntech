'use client'

const features = [
  { name: 'CRM & Pipeline Management', replaces: 'HubSpot & Others', cost: '$997/monthly' },
  { name: 'AI Agents', replaces: 'Sintra & Others', cost: '$97/monthly' },
  { name: 'Unlimited Sales Funnels', replaces: 'ClickFunnels & Others', cost: '$297/monthly' },
  { name: 'Website Builder', replaces: 'WordPress, Wix & Others', cost: '$29/monthly' },
  { name: 'Email Marketing', replaces: 'Mailchimp & Others', cost: '$99/monthly' },
  { name: '2-Way SMS Marketing', replaces: 'Twilio & Others', cost: '$99/monthly' },
  { name: 'Booking & Appointments', replaces: 'Calendly & Others', cost: '$29/monthly' },
  { name: 'Workflow Automations', replaces: 'Zapier & Others', cost: '$169/monthly' },
  { name: 'Call Tracking', replaces: 'CallRail & Others', cost: '$49/monthly' },
]

export default function Consolidate() {
  return (
    <section className="py-24 px-6" style={{ background: 'linear-gradient(180deg, #080010 0%, #0a0018 100%)' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="badge-pill mb-6 mx-auto w-fit">
            <span>⚙️</span> Consolidate
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">Kill the Frankenstein.</h2>
          <p className="text-gray-400 text-lg">Save <span className="text-white font-semibold">$1,968/month</span> and get everything you need in one place.</p>
        </div>

        {/* Feature table */}
        <div className="glass rounded-2xl overflow-hidden border border-white/10">
          <table className="w-full feature-table">
            <thead>
              <tr className="text-left border-b border-white/10">
                <th className="px-6 py-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">Features</th>
                <th className="px-6 py-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">Replaces</th>
                <th className="px-6 py-4 text-gray-400 text-xs font-semibold uppercase tracking-wider">Typical Cost</th>
                <th className="px-6 py-4 text-gray-400 text-xs font-semibold uppercase tracking-wider w-12"></th>
              </tr>
            </thead>
            <tbody>
              {features.map((f) => (
                <tr key={f.name}>
                  <td className="px-6 py-3.5 text-white text-sm">{f.name}</td>
                  <td className="px-6 py-3.5 text-gray-400 text-sm">{f.replaces}</td>
                  <td className="px-6 py-3.5 text-gray-400 text-sm">{f.cost}</td>
                  <td className="px-6 py-3.5">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: 'rgba(124,58,237,0.3)' }}>
                      <svg className="w-3.5 h-3.5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
