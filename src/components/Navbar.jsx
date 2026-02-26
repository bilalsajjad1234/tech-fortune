import { Link } from 'react-router-dom'
import tech from '../assets/tech.png'

function Navbar() {
  return (
    <nav className="border-b-2 border-cyan-500 bg-white px-12 py-3 flex items-center justify-between">
    {/* Logo */}
<div className="flex items-center">
 <Link to="/">
  <img
    src={tech}
    alt="Tech4Tune"
    className="h-16 w-auto"
  />
</Link>
</div>

      {/* Links */}
      <div className="flex items-center gap-8">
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

    </nav>
  )
}

export default Navbar