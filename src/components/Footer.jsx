import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer style={{background: '#0a1628'}}>
      
      {/* Main Footer */}
      <div className="px-6 sm:px-10 md:px-16 py-12 md:py-16 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Col 1 — Logo + Info */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-cyan-500 text-white font-bold text-sm px-2 py-1 rounded-lg">
              T4
            </div>
            <span className="font-bold text-white text-lg">Tech4Tune</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            Chicago-based digital marketing agency. We help businesses grow online with websites, ads, SEO, and social media.
          </p>
          <div className="flex flex-col gap-2">
            <span className="text-gray-400 text-sm">✉️ hello@tech4tune.com</span>
            <span className="text-gray-400 text-sm">📞 +1 (312) 555-0147</span>
            <span className="text-gray-400 text-sm">📍 Chicago, IL</span>
          </div>
        </div>

        {/* Col 2 — Company */}
        <div>
          <p className="text-white text-xs font-bold tracking-widest uppercase mb-6">Company</p>
          <div className="flex flex-col gap-4">
            <Link to="/about" className="text-gray-400 hover:text-white text-sm transition">About</Link>
            <Link to="/services" className="text-gray-400 hover:text-white text-sm transition">Services</Link>
            <Link to="/pricing" className="text-gray-400 hover:text-white text-sm transition">Pricing</Link>
            <Link to="/contact" className="text-gray-400 hover:text-white text-sm transition">Contact</Link>
          </div>
        </div>

        {/* Col 3 — Services */}
        <div>
          <p className="text-white text-xs font-bold tracking-widest uppercase mb-6">Services</p>
          <div className="flex flex-col gap-4">
            <span className="text-white text-sm font-semibold">Website Development</span>
            <span className="text-gray-400 text-sm">Paid Advertising</span>
            <span className="text-gray-400 text-sm">SEO</span>
            <span className="text-gray-400 text-sm">Social Media</span>
            <span className="text-gray-400 text-sm">Email Marketing</span>
          </div>
        </div>

        {/* Col 4 — Get Started */}
        <div>
          <p className="text-white text-xs font-bold tracking-widest uppercase mb-6">Get Started</p>
          <div className="flex flex-col gap-4">
            <Link to="/contact" className="text-gray-400 hover:text-white text-sm transition">Contact Us</Link>
            <Link to="/pricing" className="text-gray-400 hover:text-white text-sm transition">View Pricing</Link>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 px-6 sm:px-10 md:px-16 py-5 md:py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-gray-500 text-sm">© 2026 Tech4Tune. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="text-gray-500 hover:text-white text-sm cursor-pointer transition">Privacy</span>
          <span className="text-gray-500 hover:text-white text-sm cursor-pointer transition">Terms</span>
        </div>
      </div>

    </footer>
  )
}

export default Footer