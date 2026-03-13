'use client'

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6" style={{ background: '#080010' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="badge-pill mb-6 mx-auto w-fit">
            <span>💎</span> Pricing
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">Scale Your Business. Not Your Costs.</h2>
          <p className="text-gray-400">Choose the plan that suits. Start for free.</p>
          <p className="text-gray-500 mt-2 text-sm">from <span className="text-4xl font-bold text-white">$197</span> / month</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: 'Starter',
              price: '$197',
              desc: 'Perfect for solopreneurs and small teams just getting started.',
              features: ['1 Business Location', 'AI Chatbot & Booking', 'Email & SMS Marketing', '5 Automation Workflows', 'CRM (500 contacts)', 'Website Builder', 'Basic Analytics'],
              cta: 'Start Free Trial',
              highlight: false,
            },
            {
              name: 'Growth',
              price: '$397',
              desc: 'The full platform for scaling businesses ready to dominate.',
              features: ['3 Business Locations', 'Advanced AI Agents', 'Unlimited Automations', 'CRM (Unlimited contacts)', 'Sales Funnel Builder', 'Reputation Management', 'Priority Support', 'White-label Options'],
              cta: 'Get Growth →',
              highlight: true,
            },
            {
              name: 'Agency',
              price: '$797',
              desc: 'For agencies managing multiple clients and brands.',
              features: ['Unlimited Locations', 'Resell to Clients', 'Custom Branding', 'Agency Dashboard', 'Dedicated Account Manager', 'API Access', 'Custom Integrations', 'SLA Support'],
              cta: 'Contact Sales',
              highlight: false,
            },
          ].map((plan) => (
            <div key={plan.name} className={`rounded-2xl p-6 ${plan.highlight ? 'liquid-glass border-purple-500/50 relative' : 'glass border border-white/10'}`}>
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 badge-pill text-xs">
                  Most Popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{plan.desc}</p>
                <div className="text-3xl font-bold text-white">{plan.price}<span className="text-gray-500 text-base font-normal">/mo</span></div>
              </div>

              <ul className="space-y-2.5 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-300 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" style={{ color: plan.highlight ? '#a78bfa' : '#6B7280' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-medium transition-all ${plan.highlight ? 'btn-primary justify-center' : 'btn-outline'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-sm mt-8">No contracts. Cancel anytime. 14-day free trial.</p>
      </div>
    </section>
  )
}
