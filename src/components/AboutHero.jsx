function AboutHero() {
  return (
    <div data-aos="fade-up" className="bg-white px-6 sm:px-10 md:px-16 py-16 md:py-24">
      <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">

        {/* Left Side */}
        <div className="flex-1">

          {/* Label */}
          <p className="text-cyan-500 text-sm font-bold tracking-widest uppercase mb-3">
            About Us
          </p>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
            A Chicago-based{' '}
            digital agency that{' '}
            <span className="text-cyan-500">delivers.</span>
          </h1>

          {/* Paragraphs */}
          <p className="text-gray-600 text-base leading-relaxed mb-4 max-w-md">
            Tech4Tune is a full-service digital marketing agency based in
            Chicago, Illinois. We help small and mid-size businesses build
            their online presence and grow through strategic digital
            marketing.
          </p>
          <p className="text-gray-600 text-base leading-relaxed mb-10 max-w-md">
            From website development to paid advertising, SEO, and social
            media — we offer a complete suite of services designed to drive
            measurable growth for businesses across the United States.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <div>
              <p className="text-cyan-500 text-3xl md:text-4xl font-black mb-1">75+</p>
              <p className="text-gray-400 text-sm">Clients served</p>
            </div>
            <div>
              <p className="text-cyan-500 text-3xl md:text-4xl font-black mb-1">4+</p>
              <p className="text-gray-400 text-sm">Years in business</p>
            </div>
            <div>
              <p className="text-cyan-500 text-3xl md:text-4xl font-black mb-1">6</p>
              <p className="text-gray-400 text-sm">Core services</p>
            </div>
          </div>

        </div>

        {/* Right Side — Image */}
        <div className="flex-1 w-full">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80"
            alt="Office"
            className="rounded-2xl w-full object-cover shadow-lg"
            style={{height: '300px', maxHeight: '420px'}}
          />
        </div>

      </div>
    </div>
  )
}

export default AboutHero