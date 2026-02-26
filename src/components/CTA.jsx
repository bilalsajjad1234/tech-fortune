import { Link } from 'react-router-dom'

function CTA() {
  return (
    <div data-aos="fade-up" className="py-16 md:py-24 px-6 sm:px-10 md:px-16 text-center" style={{background: 'linear-gradient(135deg, #0a1628 0%, #0a2a3a 50%, #0a1628 100%)'}}>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
        Ready to grow your business{' '}
        <span className="text-cyan-400">online?</span>
      </h2>

      {/* Subtext */}
      <p className="text-gray-400 text-base md:text-lg mb-10 max-w-md mx-auto">
        Let's talk about what you need. No pressure, no obligations.
      </p>

      {/* Button */}
      <Link
        to="/contact"
        className="bg-cyan-500 hover:bg-cyan-400 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 inline-block"
      >
        Get in Touch →
      </Link>

    </div>
  )
}

export default CTA