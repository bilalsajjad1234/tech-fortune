import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div data-aos="fade-up" className="min-h-screen" style={{background: 'linear-gradient(135deg, #0a1628 0%, #0a2a3a 50%, #0a1628 100%)'}}>
      <div className="px-6 sm:px-10 md:px-16 py-16 md:py-24">

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 max-w-3xl">
          Your digital growth <br />
          partner in{' '}
          <span className="text-cyan-400">Chicago.</span>
        </h1>

        {/* Subtext */}
        <p className="text-gray-400 text-base md:text-lg mb-10 max-w-md leading-relaxed">
          We help businesses grow online with websites, ads, SEO, and
          social media that actually drive results. Based in Chicago, serving
          clients across the US.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-16 md:mb-24">
          <Link
            to="/contact"
            className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-center"
          >
            Get in Touch →
          </Link>
          <Link
            to="/services"
            className="text-white font-semibold px-8 py-4 rounded-xl border border-gray-600 hover:border-gray-400 transition-all duration-200 text-center"
          >
            Our Services
          </Link>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mb-10 md:mb-12 w-full"></div>

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-8 sm:gap-12 md:gap-16">
          <div>
            <p className="text-cyan-400 text-3xl md:text-4xl font-black mb-1">75+</p>
            <p className="text-gray-400 text-sm">Brands served</p>
          </div>
          <div>
            <p className="text-cyan-400 text-3xl md:text-4xl font-black mb-1">6</p>
            <p className="text-gray-400 text-sm">Core services</p>
          </div>
          <div>
            <p className="text-cyan-400 text-3xl md:text-4xl font-black mb-1">4+</p>
            <p className="text-gray-400 text-sm">Years experience</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Hero