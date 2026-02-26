import { Link } from 'react-router-dom'

const services = [
  {
    icon: '🌐',
    title: 'Website Development',
    desc: 'Fast, clean, conversion-ready websites on Shopify or WordPress. Built to sell, not just look pretty.'
  },
  {
    icon: '📣',
    title: 'Paid Advertising',
    desc: 'Meta Ads, Google Ads, TikTok — we run campaigns that find your ideal customers and drive revenue.'
  },
  {
    icon: '🔍',
    title: 'SEO',
    desc: 'Get found when people search for what you sell. Organic traffic that compounds month after month.'
  },
  {
    icon: '📱',
    title: 'Social Media',
    desc: 'Consistent, branded content across Facebook, Instagram, and LinkedIn. We plan, create, and post.'
  },
  {
    icon: '📧',
    title: 'Email Marketing',
    desc: 'Automated flows for welcome, cart recovery, and post-purchase. Revenue on autopilot.'
  },
  {
    icon: '⚡',
    title: 'CRO',
    desc: 'Same traffic, more sales. We optimize your website to turn more visitors into paying customers.'
  }
]

function ServicesSection() {
  return (
    <div data-aos="fade-up" className="bg-white px-6 sm:px-10 md:px-16 py-16 md:py-24">

      {/* Top Label */}
      <p className="text-cyan-500 text-sm font-bold tracking-widest uppercase mb-3">
        What We Do
      </p>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 max-w-3xl leading-tight">
        Everything your business needs to{' '}
        <span className="text-cyan-500">grow online.</span>
      </h2>

      {/* Subtext */}
      <p className="text-gray-400 text-base md:text-lg mb-10 md:mb-14 max-w-md leading-relaxed">
        From building your website to running your ads — we handle it all under one roof.
      </p>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-12 md:mb-14">
        {services.map((service, index) => (
          <div key={index} className="border border-gray-200 rounded-2xl p-6 md:p-8 hover:shadow-md transition-all duration-200">
            {/* Icon */}
            <div className="bg-cyan-50 w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 md:mb-6">
              {service.icon}
            </div>
            {/* Title */}
            <h3 className="text-gray-900 font-bold text-lg mb-3">
              {service.title}
            </h3>
            {/* Desc */}
            <p className="text-gray-500 text-sm leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="flex justify-center">
        <Link
          to="/pricing"
          className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200"
        >
          View Pricing →
        </Link>
      </div>

    </div>
  )
}

export default ServicesSection