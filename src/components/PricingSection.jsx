import { useState } from 'react'
import { Link } from 'react-router-dom'

const pricingData = {
  Website: [
    {
      tier: 'STARTER',
      name: 'Starter Website',
      price: '$499',
      period: 'one-time',
      desc: 'Up to 25 products · 5 pages · 15 business days',
      popular: false,
      features: [
        { text: 'Domain + hosting', star: false },
        { text: 'Website setup & configuration', star: false },
        { text: 'Shipping, payments, taxes', star: false },
        { text: 'Discount codes', star: false },
        { text: 'Logo design', star: true },
        { text: 'Google My Business setup', star: true },
        { text: 'Training & documentation', star: true },
      ]
    },
    {
      tier: 'GROWTH',
      name: 'Growth Website',
      price: '$749',
      period: 'one-time',
      desc: 'Up to 50 products · 10 pages · 30 business days',
      popular: true,
      features: [
        { text: 'Everything in Starter', star: false },
        { text: 'Custom theme design', star: false },
        { text: 'Expanded product & page capacity', star: false },
        { text: 'Logo design', star: true },
        { text: 'Google My Business setup', star: true },
        { text: 'Training & documentation', star: true },
      ]
    },
    {
      tier: 'AUTHORITY',
      name: 'Authority Website',
      price: '$999',
      period: 'one-time',
      desc: 'Up to 75 products · 15 pages · 45 business days',
      popular: false,
      features: [
        { text: 'Everything in Growth', star: false },
        { text: 'Conversion rate optimisation', star: false },
        { text: 'Extended product & page capacity', star: false },
        { text: 'Logo design', star: true },
        { text: 'Google My Business setup', star: true },
        { text: 'Training & documentation', star: true },
      ]
    }
  ],
  'Paid Ads': [
    {
      tier: 'STARTER',
      name: 'Starter Ads',
      price: '$299',
      period: '/mo',
      desc: 'Ad spend up to $900/mo · Google or Meta · Min 6 months',
      popular: false,
      features: [
        { text: 'Ad account setup', star: false },
        { text: 'Conversion tracking', star: false },
        { text: 'Basic audience & keyword research', star: false },
        { text: 'Creative guidance (2 variations)', star: false },
        { text: 'Weekly monitoring', star: false },
        { text: 'Monthly report', star: false },
      ]
    },
    {
      tier: 'GROWTH',
      name: 'Growth Ads',
      price: '$549',
      period: '/mo',
      desc: 'Ad spend $900–$1,800/mo · Google + Meta · Min 6 months',
      popular: true,
      features: [
        { text: 'Everything in Starter', star: false },
        { text: 'Full audience + competitor research', star: false },
        { text: 'A/B testing (4 ad variations)', star: false },
        { text: 'Retargeting setup', star: false },
        { text: 'Weekly optimization', star: false },
        { text: 'Monthly consultation + report', star: false },
      ]
    },
    {
      tier: 'AUTHORITY',
      name: 'Authority Ads',
      price: '$899',
      period: '/mo',
      desc: 'Ad spend $1,800–$3,000/mo · Google + Meta + TikTok · Min 6 months',
      popular: false,
      features: [
        { text: 'Everything in Growth', star: false },
        { text: 'Advanced targeting & retargeting', star: false },
        { text: 'Landing page guidance + CRO', star: false },
        { text: 'Weekly optimization & testing', star: false },
        { text: '1-hour monthly strategy call', star: false },
        { text: 'Advanced ROAS & CPL reporting', star: false },
      ]
    }
  ],
  SEO: [
    {
      tier: 'STARTER',
      name: 'Starter SEO',
      price: '$299',
      period: '/mo',
      desc: 'Up to 10 pages · Local targeting · Min 6 months',
      popular: false,
      features: [
        { text: 'On-page SEO optimization', star: false },
        { text: 'Google Business Profile setup', star: false },
        { text: 'Local keyword targeting', star: false },
        { text: 'Monthly report + 1 revision', star: false },
        { text: 'Content recommendations', star: true },
        { text: 'Training & documentation', star: true },
      ]
    },
    {
      tier: 'GROWTH',
      name: 'Growth SEO',
      price: '$599',
      period: '/mo',
      desc: '20 keywords tracked · Technical SEO · Min 6 months',
      popular: true,
      features: [
        { text: 'Everything in Starter', star: false },
        { text: 'Technical SEO audit & fixes', star: false },
        { text: 'Competitor analysis', star: false },
        { text: 'Content optimization', star: false },
        { text: 'Monthly consultation', star: false },
        { text: 'Content plan recommendations', star: true },
      ]
    },
    {
      tier: 'AUTHORITY',
      name: 'Authority SEO',
      price: '$999',
      period: '/mo',
      desc: '50 keywords · Full strategy + backlinks · Min 6 months',
      popular: false,
      features: [
        { text: 'Everything in Growth', star: false },
        { text: 'Backlink strategy', star: false },
        { text: 'Advanced competitor analysis', star: false },
        { text: 'Content oversight & CRO', star: false },
        { text: 'Full Google Business + citations', star: true },
        { text: 'Advanced content strategy', star: true },
      ]
    }
  ],
  'Social Media': [
    {
      tier: 'STARTER',
      name: 'Starter Social',
      price: '$249',
      period: '/mo',
      desc: '1 platform · 8 posts/mo · Min 6 months',
      popular: false,
      features: [
        { text: '8 branded posts/month', star: false },
        { text: 'Profile optimization', star: false },
        { text: 'Hashtag & audience research', star: false },
        { text: 'Monthly performance report', star: false },
        { text: 'Content templates', star: true },
      ]
    },
    {
      tier: 'GROWTH',
      name: 'Growth Social',
      price: '$449',
      period: '/mo',
      desc: '2 platforms · 12 posts + 4 stories · Min 6 months',
      popular: true,
      features: [
        { text: '12 posts + 4 stories/month', star: false },
        { text: 'Engagement management', star: false },
        { text: 'Audience targeting', star: false },
        { text: 'Monthly analytics + adjustments', star: false },
        { text: 'Template packs', star: true },
        { text: '30-min consultation', star: true },
      ]
    },
    {
      tier: 'AUTHORITY',
      name: 'Authority Social',
      price: '$699',
      period: '/mo',
      desc: '3 platforms · 16 posts + 8 stories · Min 6 months',
      popular: false,
      features: [
        { text: '16 posts + 8 stories/month', star: false },
        { text: 'Content calendar + campaigns', star: false },
        { text: 'Competitor monitoring', star: false },
        { text: 'Monthly strategy call', star: false },
        { text: 'Branded graphics & templates', star: true },
        { text: 'Ad guidance + training', star: true },
      ]
    }
  ],
  'Full-Service': [
    {
      tier: 'STARTER TIER',
      name: '',
      price: '$999',
      period: '/mo',
      desc: 'Everything to launch and start growing. Min 6 months.',
      popular: false,
      dark: true,
      features: [
        { text: 'Starter Website ($499)', star: false },
        { text: 'Starter SEO ($299/mo)', star: false },
        { text: 'Starter Social Media ($249/mo)', star: false },
        { text: 'Starter Ads ($299/mo)', star: false },
        { text: 'Training & documentation', star: true },
        { text: 'Content templates', star: true },
      ]
    },
    {
      tier: 'GROWTH TIER',
      name: '',
      price: '$2,199',
      period: '/mo',
      desc: 'Full growth stack for scaling businesses. Min 6 months.',
      popular: false,
      dark: true,
      features: [
        { text: 'Growth Website ($749)', star: false },
        { text: 'Growth SEO ($599/mo)', star: false },
        { text: 'Growth Social Media ($449/mo)', star: false },
        { text: 'Growth Ads ($549/mo)', star: false },
        { text: '30-min monthly consultation', star: true },
        { text: 'Content templates', star: true },
      ]
    },
    {
      tier: 'AUTHORITY TIER',
      name: '',
      price: '$3,499',
      period: '/mo',
      desc: 'Full-service marketing dominance. Min 6 months.',
      popular: false,
      dark: true,
      features: [
        { text: 'Authority Website ($999)', star: false },
        { text: 'Authority SEO ($999/mo)', star: false },
        { text: 'Authority Social ($699/mo)', star: false },
        { text: 'Authority Ads ($899/mo)', star: false },
        { text: '1-hour monthly strategy call', star: true },
        { text: 'Landing page guidance', star: true },
        { text: 'Advanced reporting', star: true },
        { text: 'VIP onboarding', star: true },
      ]
    }
  ]
}

const tabs = ['Website', 'Paid Ads', 'SEO', 'Social Media', 'Full-Service']

function PricingSection() {
  const [activeTab, setActiveTab] = useState('Website')
  const cards = pricingData[activeTab]

  return (
    <div data-aos="fade-up" className="bg-white px-6 sm:px-10 md:px-16 py-16 md:py-24">

      {/* Label */}
      <p className="text-cyan-500 text-xs font-bold tracking-widest uppercase text-center mb-3">
        Pricing
      </p>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 text-center mb-3">
        Simple, transparent <span className="text-cyan-500">pricing.</span>
      </h2>

      {/* Subtext */}
      <p className="text-gray-400 text-center text-sm mb-8 md:mb-10 max-w-md mx-auto">
        Pick a service or bundle everything together. All plans require a 6-month minimum commitment.
      </p>

      {/* Tabs — scrollable on mobile */}
      <div className="flex justify-center mb-10 md:mb-12">
        <div className="flex bg-gray-100 rounded-full p-1 gap-1 overflow-x-auto max-w-full scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                activeTab === tab
                  ? 'bg-cyan-500 text-white shadow'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Full Service Extra Heading */}
      {activeTab === 'Full-Service' && (
        <div className="text-center mb-8 md:mb-10">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
            Bundle everything. <span className="text-cyan-500">Save more.</span>
          </h3>
          <p className="text-gray-400 text-sm mt-3">
            Website + SEO + Social + Ads — all managed by one team.
          </p>
        </div>
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`relative rounded-2xl p-6 md:p-8 border-2 ${
              card.popular
                ? 'border-cyan-500'
                : card.dark
                ? 'border-transparent'
                : 'border-gray-200'
            } ${card.dark ? 'bg-gray-900' : 'bg-white'} ${
              // On sm (2-col), make the last card full width if it's the 3rd
              cards.length === 3 && i === 2 ? 'sm:col-span-2 md:col-span-1' : ''
            }`}
          >
            {/* Popular Badge */}
            {card.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cyan-500 text-white text-xs font-bold px-4 py-1 rounded-full tracking-widest uppercase">
                Popular
              </div>
            )}

            {/* Tier */}
            <p className={`text-xs font-bold tracking-widest uppercase mb-2 ${card.dark ? 'text-cyan-400' : 'text-cyan-500'}`}>
              {card.tier}
            </p>

            {/* Name */}
            {card.name && (
              <h3 className={`text-xl font-black mb-3 ${card.dark ? 'text-white' : 'text-gray-900'}`}>
                {card.name}
              </h3>
            )}

            {/* Price */}
            <div className="flex items-end gap-1 mb-2">
              <span className={`text-4xl md:text-5xl font-black ${card.dark ? 'text-white' : 'text-gray-900'}`}>
                {card.price}
              </span>
              <span className="text-sm mb-2 text-gray-400">
                {card.period}
              </span>
            </div>

            {/* Desc */}
            <p className="text-gray-400 text-xs mb-4">{card.desc}</p>

            {/* Divider */}
            <div className={`border-t mb-5 ${card.dark ? 'border-gray-700' : 'border-gray-200'}`}></div>

            {/* Features */}
            <ul className="flex flex-col gap-3 mb-8">
              {card.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2">
                  <span className={`text-sm font-semibold flex-shrink-0 ${f.star ? 'text-cyan-500' : ''}`}>
                    {f.star ? '★' : '✓'}
                  </span>
                  <span className={`text-sm ${f.star ? 'text-cyan-500' : card.dark ? 'text-gray-300' : 'text-gray-600'}`}>
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button */}
            <Link
              to="/contact"
              className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                card.popular
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-white'
                  : card.dark
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-white'
                  : 'border border-gray-300 hover:border-gray-500 text-gray-700'
              }`}
            >
              Get Started →
            </Link>
          </div>
        ))}
      </div>

      {/* Bottom Banner */}
      <div className="max-w-5xl mx-auto bg-gray-100 rounded-2xl px-6 md:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-gray-900 font-bold text-base">Need custom development?</p>
          <p className="text-gray-400 text-sm">CMS, app development, full-stack projects — scoped to your needs.</p>
        </div>
        <Link
          to="/contact"
          className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all duration-200 whitespace-nowrap"
        >
          Let's Talk →
        </Link>
      </div>

    </div>
  )
}

export default PricingSection