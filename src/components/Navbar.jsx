import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import tech from '../assets/tech.png'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  // Close menu on route change or outside click
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <nav className="border-b-2 border-cyan-500 bg-white px-6 md:px-12 py-3 flex items-center justify-between relative z-50">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" onClick={closeMenu}>
            <img
              src={tech}
              alt="Tech4Tune"
              className="h-16 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/about" className="text-gray-500 hover:text-gray-900 text-sm font-medium">About</Link>
          <Link to="/services" className="text-gray-500 hover:text-gray-900 text-sm font-medium">Services</Link>
          <Link to="/pricing" className="text-gray-500 hover:text-gray-900 text-sm font-medium">Pricing</Link>
          <Link
            to="/contact"
            className="bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold px-6 py-2 rounded-md border-2 border-cyan-500 transition-all duration-200"
          >
            Get in Touch →
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] w-6 bg-gray-800 rounded-full transition-all duration-300 origin-center ${
              isOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-gray-800 rounded-full transition-all duration-300 ${
              isOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-gray-800 rounded-full transition-all duration-300 origin-center ${
              isOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={closeMenu}
        />

        {/* Slide-down Menu Panel */}
        <div
          className={`absolute top-[82px] left-0 right-0 bg-white border-b-2 border-cyan-500 shadow-xl transition-all duration-300 ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="flex flex-col px-6 py-4 gap-1">
            <Link
              to="/about"
              onClick={closeMenu}
              className="text-gray-600 hover:text-cyan-600 hover:bg-cyan-50 text-sm font-medium py-3 px-4 rounded-lg transition-colors duration-150"
            >
              About
            </Link>
            <Link
              to="/services"
              onClick={closeMenu}
              className="text-gray-600 hover:text-cyan-600 hover:bg-cyan-50 text-sm font-medium py-3 px-4 rounded-lg transition-colors duration-150"
            >
              Services
            </Link>
            <Link
              to="/pricing"
              onClick={closeMenu}
              className="text-gray-600 hover:text-cyan-600 hover:bg-cyan-50 text-sm font-medium py-3 px-4 rounded-lg transition-colors duration-150"
            >
              Pricing
            </Link>
            <div className="pt-2 pb-1">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="block text-center bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold px-6 py-3 rounded-md border-2 border-cyan-500 transition-all duration-200"
              >
                Get in Touch →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar