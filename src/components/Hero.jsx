export default function Hero() {
  return (
    <section className="relative bg-white pt-28 pb-20 overflow-hidden">
      {/* Top-left gradient blob */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-teal-200 via-teal-100 to-transparent rounded-full opacity-50 blur-3xl pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-4">

        {/* Mobile layout */}
        <div className="flex flex-col items-center text-center md:hidden w-full max-w-sm mx-auto">
          <div className="relative w-48 h-48 mb-8 mt-4">
            <div
              className="absolute -inset-4 bg-gradient-to-br from-teal-400 to-teal-100 blob-shake"
              style={{ borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%' }}
            ></div>
            <img
              src="/images/profile-image.jpeg"
              alt="Ebrima Jallow"
              className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] rounded-full object-cover object-top shadow-lg profile-pop blob-shake"
            />
          </div>
          <p className="text-teal-600 font-medium mb-2">Front-End Developer</p>
          <h1 className="text-3xl font-semibold leading-tight text-zinc-900 mb-4">
            Hi, I'm <span className="text-teal-600">Ebrima Jallow</span>
          </h1>
          <p className="text-base text-zinc-600 max-w-xs mb-8">
            I design and build clean, modern, and responsive web experiences that users love.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="/cv.pdf" download className="px-6 py-3 bg-teal-600 text-white rounded-3xl font-medium text-sm hover:bg-teal-700 transition-colors">
              Download CV
            </a>
            <a href="#contact" className="px-6 py-3 border border-zinc-300 rounded-3xl font-medium text-sm hover:bg-zinc-100 transition-colors">
              Contact Me
            </a>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-teal-600 font-medium mb-3">Front-End Developer</p>
            <h1 className="text-6xl md:text-7xl font-semibold leading-tight text-zinc-900">
              Hi, I'm <span className="text-teal-600">Ebrima Jallow</span>
            </h1>
            <p className="mt-6 text-xl text-zinc-600 max-w-md">
              I design and build clean, modern, and responsive web experiences that users love.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="/cv.pdf" download className="px-8 py-4 bg-teal-600 text-white rounded-3xl font-medium hover:bg-teal-700 transition-colors">
                Download CV
              </a>
              <a href="#contact" className="px-8 py-4 border border-zinc-300 rounded-3xl font-medium hover:bg-zinc-100 transition-colors">
                Contact Me
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div
                className="absolute -inset-6 bg-gradient-to-br from-teal-400 to-teal-100 blob-shake"
                style={{ borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%' }}
              ></div>
              <img
                src="/images/profile-image.jpeg"
                alt="Ebrima Jallow"
                className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] rounded-full object-cover object-top shadow-lg profile-pop blob-shake"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
