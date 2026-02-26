function WhyUs() {
  return (
    <div data-aos="fade-up" className="bg-gray-100 px-6 sm:px-10 md:px-16 py-16 md:py-24 text-center">

      {/* Label */}
      <p className="text-cyan-500 text-xs font-bold tracking-widest uppercase mb-3">
        Why Tech4Tune
      </p>

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-10 md:mb-14">
        What makes us <span className="text-cyan-500">different.</span>
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

        <div className="bg-white rounded-2xl p-8 text-left">
          <div className="bg-cyan-50 w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6">
            📊
          </div>
          <h3 className="text-gray-900 font-bold text-lg mb-3">Data-Driven</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Every decision backed by data. We test, measure, and optimize — no guessing games.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 text-left">
          <div className="bg-cyan-50 w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6">
            🤝
          </div>
          <h3 className="text-gray-900 font-bold text-lg mb-3">Transparent</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            You see everything — every dollar spent, every result earned. Full visibility, always.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 text-left sm:col-span-2 md:col-span-1">
          <div className="bg-cyan-50 w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6">
            🎯
          </div>
          <h3 className="text-gray-900 font-bold text-lg mb-3">Results-Focused</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            We don't chase vanity metrics. Everything we do ties back to real business growth.
          </p>
        </div>

      </div>
    </div>
  )
}

export default WhyUs