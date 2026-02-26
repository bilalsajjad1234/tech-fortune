const services = [
  {
    icon: '🌐',
    title: 'Website Development',
    desc: 'We build fast, clean, conversion-ready websites. Shopify, WordPress, or custom — every site is mobile-first and built to drive business.',
    included: 'Domain & hosting · Custom design · Product/page setup · Payments & shipping · Tax automation · Discount codes · Logo design · Google Business setup · Training docs'
  },
  {
    icon: '📣',
    title: 'Performance Marketing / Paid Ads',
    desc: 'Meta Ads, Google Ads, TikTok — we run campaigns that find the right people, deliver the right message, and drive conversions.',
    included: 'Ad account setup · Conversion tracking · Audience research · Creative strategy · A/B testing · Retargeting · Weekly optimization · Monthly reports'
  },
  {
    icon: '🔍',
    title: 'Search Engine Optimization',
    desc: 'Get found when people search for what you sell. On-page, technical, content, and backlinks — organic traffic that grows every month.',
    included: 'On-page optimization · Technical audits · Keyword research · Google Business setup · Competitor analysis · Content strategy · Monthly reports & consultations'
  },
  {
    icon: '📱',
    title: 'Social Media Management',
    desc: 'Consistent, branded content across Facebook, Instagram, and LinkedIn. We handle planning, creation, posting, and engagement.',
    included: 'Branded posts & stories · Profile optimization · Hashtag research · Engagement management · Content calendars · Monthly analytics & strategy'
  },
  {
    icon: '📧',
    title: 'Email Marketing',
    desc: 'Automated email flows that nurture leads and drive repeat purchases. Welcome, cart recovery, post-purchase, and more.',
    included: 'Flow setup & automation · Template design · Segmentation · A/B testing · Campaign management · Performance reporting'
  },
  {
    icon: '⚡',
    title: 'Conversion Rate Optimization',
    desc: 'Same traffic, more sales. We analyze your site, identify friction points, and implement changes that turn more visitors into paying customers.',
    included: 'UX audit · Heatmap analysis · A/B testing · Landing page optimization · Checkout flow improvements · Monthly reporting'
  }
]

function ServicesDetail() {
  return (
    <div data-aos="fade-up" className="bg-white px-6 sm:px-10 md:px-16 py-16 md:py-24">

      {/* Label */}
      <p className="text-cyan-500 text-xs font-bold tracking-widest uppercase text-center mb-3">
        Our Services
      </p>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 text-center mb-4">
        Everything you need to <span className="text-cyan-500">grow online.</span>
      </h2>

      {/* Subtext */}
      <p className="text-gray-400 text-center text-base mb-12 md:mb-16 max-w-lg mx-auto leading-relaxed">
        Six core services, each built to help your business attract more customers and drive revenue.
      </p>

      {/* Service Cards */}
      <div className="flex flex-col gap-5 max-w-4xl mx-auto">
        {services.map((service, i) => (
          <div key={i} className="bg-gray-50 rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-5">

            {/* Icon */}
            <div className="bg-cyan-50 w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-2xl md:text-3xl flex-shrink-0">
              {service.icon}
            </div>

            {/* Content */}
            <div>
              <h3 className="text-gray-900 font-black text-lg md:text-xl mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-3">{service.desc}</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                <span className="font-bold text-gray-800">What's included:</span>{' '}
                {service.included}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default ServicesDetail