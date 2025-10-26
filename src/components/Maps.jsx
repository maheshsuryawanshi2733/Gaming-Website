// Add font-face declaration
const styleSheet = document.createElement("style")
styleSheet.textContent = `
@font-face {
    font-family: 'VALORANT';
    src: url('/fonts/Valorant Font.ttf') format('truetype');
}
`
document.head.appendChild(styleSheet)

const Maps = ({ id }) => (
  <section id={id}>
    <div className="md:min-h-[90%] p-0 lg:p-8 md:mt-0 mt-60 bg-gradient-to-b from-[#0F1923] to-[#1A2C38]">
       <div className="relative z-10 pt-6 text-center">
        <h1 className="text-6xl font-bold tracking-widest mb-28 text-transparent bg-clip-text bg-gradient-to-r from-[#FF4655] to-[#FF8F98]"
         style={{
           fontFamily: 'VALORANT',
           textShadow: "0 0 15px rgba(255, 70, 85, 0.5)"
         }}>
            BATTLEGROUNDS
        </h1>
       </div>

    <div className="lg:max-w-[90%] w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        <div className="md:col-span-1 space-y-6 md:space-y-8">
            <div className="relative overflow-hidden rounded-3xl border-2 border-[#FF4655] aspect-[4.4/4] 
                          transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(255,70,85,0.5)]">
              <div className="absolute h-full w-full">
                <img src="/Images/map5.jpeg" alt="" className="w-full h-full object-cover filter brightness-90" />
                <div className="absolute bottom-0 h-20 w-full bg-gradient-to-t from-[#0F1923] to-transparent">
                  <button className='absolute bottom-0 w-full h-16 text-2xl font-bold text-[#FF4655] 
                                 hover:text-white transition-all duration-300' style={{fontFamily: 'VALORANT'}}>
                    <i className='bx bx-target-lock'></i> SELECT MAP
                  </button>
                </div>
              </div>
            </div>

            <div className='relative overflow-hidden rounded-3xl border-2 border-[#FF4655] aspect-[4.4/4] 
                            transform transition-all duration-300 hover:scale-105 
                            hover:shadow-[0_0_15px_rgba(255,70,85,0.5)]'>
                <video className='w-full h-full object-cover' autoPlay loop muted playsInline src="/Videos/bento-card2.mp4"></video>
            </div>

    </div>

        <div className='md:col-span-2 space-y-6 md:space-y-8'>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8'>
                <div className='relative overflow-hidden rounded-3xl border-2 border-[#FF4655] aspect-square 
                              transform transition-all duration-300 hover:scale-105 
                              hover:shadow-[0_0_15px_rgba(255,70,85,0.5)]'>
                    <img src="/Images/map 2.jpeg" alt="BIND" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1923] via-transparent to-transparent"></div>
                    <h1 className='absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 
                                text-2xl font-bold text-white' style={{fontFamily: 'VALORANT'}}>BIND</h1>
                </div>

                <div className='relative overflow-hidden rounded-3xl border-2 border-[#FF4655] aspect-square 
                              transform transition-all duration-300 hover:scale-105 
                              hover:shadow-[0_0_15px_rgba(255,70,85,0.5)]'>
                    <img src="/Images/map1.jpeg" alt="Ascent" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1923] via-transparent to-transparent"></div>
                    <h1 className='absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 
                                text-2xl font-bold text-white' style={{fontFamily: 'VALORANT'}}>ASCENT</h1>
                </div>

                <div className='relative overflow-hidden rounded-3xl border-2 border-[#FF4655] aspect-square 
                              transform transition-all duration-300 hover:scale-105 
                              hover:shadow-[0_0_15px_rgba(255,70,85,0.5)]'>
                    <img src="/Images/map 4.jpeg" alt="Split" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1923] via-transparent to-transparent"></div>
                    <h1 className='absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 
                                text-2xl font-bold text-white' style={{fontFamily: 'VALORANT'}}>SPLIT</h1>
                </div>
            </div>

            <div className='relative overflow-hidden rounded-3xl border-2 border-[#FF4655] aspect-[16/9] 
                          transform transition-all duration-300 hover:scale-[1.02] 
                          hover:shadow-[0_0_20px_rgba(255,70,85,0.6)]'>
                <img src="/Images/Buy now.jpeg" alt="" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 h-24 w-full bg-gradient-to-t from-[#0F1923] to-transparent">
                  <button className='absolute bottom-0 h-16 w-full text-2xl font-bold text-[#FF4655] 
                                 hover:text-white transition-all duration-300' style={{fontFamily: 'VALORANT'}}>
                    <i className='bx bx-right-arrow-alt'></i> PLAY NOW
                  </button>
                </div>
            </div>
        </div>
    </div>
    </div>
  </section>
)

export default Maps