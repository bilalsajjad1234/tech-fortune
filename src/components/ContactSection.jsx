import { useState } from 'react'

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    service: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Message sent!')
  }

  return (
    <div data-aos="fade-up" className="bg-white px-6 sm:px-10 md:px-16 py-16 md:py-24">
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 max-w-6xl mx-auto">

        {/* Left Side */}
        <div className="flex-1">

          {/* Label */}
          <p className="text-cyan-500 text-xs font-bold tracking-widest uppercase mb-3">
            Contact
          </p>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
            Let's talk about your{' '}
            <span className="text-cyan-500">business.</span>
          </h1>

          {/* Subtext */}
          <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-sm">
            Have a question or ready to get started? Reach out and we'll get back to you within 24 hours.
          </p>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-gray-100 w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                📧
              </div>
              <div>
                <p className="text-gray-900 font-bold text-sm">Email</p>
                <p className="text-gray-500 text-sm">hello@tech4tune.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-gray-100 w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                📞
              </div>
              <div>
                <p className="text-gray-900 font-bold text-sm">Phone</p>
                <p className="text-gray-500 text-sm">+1 (312) 555-0147</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-gray-100 w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                📍
              </div>
              <div>
                <p className="text-gray-900 font-bold text-sm">Location</p>
                <p className="text-gray-500 text-sm">Chicago, IL, United States</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-gray-100 w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                💬
              </div>
              <div>
                <p className="text-gray-900 font-bold text-sm">Live Chat</p>
                <p className="text-gray-500 text-sm">Available Mon–Fri, 9am–6pm CT</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side — Form */}
        <div className="flex-1">
          <div className="border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">

            <h2 className="text-gray-900 font-black text-xl mb-1">Send us a message</h2>
            <p className="text-gray-400 text-sm mb-6">We'll get back to you within 24 hours.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Name */}
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Website */}
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Website (optional)</label>
                <input
                  type="text"
                  name="website"
                  placeholder="yoursite.com"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {/* Service */}
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">What are you interested in?</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-500 focus:outline-none focus:border-cyan-400"
                >
                  <option value="">Select a service...</option>
                  <option value="website">Website Development</option>
                  <option value="ads">Paid Advertising</option>
                  <option value="seo">SEO</option>
                  <option value="social">Social Media</option>
                  <option value="email">Email Marketing</option>
                  <option value="fullservice">Full-Service</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-gray-700 text-sm font-medium mb-1 block">Tell us about your project</label>
                <textarea
                  name="message"
                  placeholder="What are you looking for? Any details help us respond better."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-cyan-400 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-white font-semibold py-4 rounded-xl transition-all duration-200 text-sm"
              >
                Send Message →
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ContactSection