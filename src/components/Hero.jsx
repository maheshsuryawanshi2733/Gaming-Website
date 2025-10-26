const Hero = ({ id }) => {
  return (
    <section id={id}>
      <main className="relative w-full min-h-screen overflow-hidden flex justify-center pt-20">
        <video
          src="/Videos/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        ></video>

        <div className="absolute inset-0 flex flex-col justify-center items-center gap-6 w-full bg-black/40">
          {/* Valorant Text Logo */}
          <h1
            className="md:text-[6rem] text-[3rem] font-bold text-[#fb4002] uppercase tracking-widest drop-shadow-lg"
            style={{ fontFamily: 'Valorant, sans-serif' }}
          >
            VALORANT
          </h1>

          {/* Quote */}
          <h2
            className="md:text-2xl text-lg font-semibold text-[#fcfcfc] text-center max-w-2xl mx-auto drop-shadow"
            style={{ fontFamily: 'Valorant, sans-serif' }}
          >
            “You do not become good by trying to be good, but by finding the goodness that is already within you.”
          </h2>

          <div className="md:w-[75%] w-[60%] h-[2px] bg-[#baba] opacity-60"></div>

          <button className="h-10 px-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg font-medium text-nowrap hover:opacity-70 transition-all duration-300 mt-4">
            PLAY NOW
          </button>

          <p className="max-w-[80%] text-center text-[#babaff] mt-6">
            Notice: Valorant Games are in Beta. Participation involves risk. Read our full Disclaimer here.
          </p>
        </div>

        <div className="absolute bottom-40 lg:right-24 right-5 mt-24 animate-bounce sm:inline-block hidden">
          <div className="flex flex-col items-center">
            <div className="w-8 h-12 border-2 border-[#babaff] rounded-full flex justify-center pt-1">
              <div className="w-1 h-3 bg-[#babaff] rounded-full animate-pulse"></div>
            </div>
            <p className="text-[#babaff] mt-2">Scroll Down</p>
          </div>
        </div>
      </main>
    </section>
  )
}

export default Hero