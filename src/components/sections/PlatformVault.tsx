"use client"

export default function PlatformVault() {
  return (
    <section id="vault" className="relative w-full bg-[#f7f7f7] overflow-hidden pt-16 sm:pt-20 scroll-mt-32">
      
      {/* Giant Oval Background */}
      <div 
        className="absolute top-[450px] sm:top-[550px] left-1/2 -translate-x-1/2 w-[200vw] md:w-[95vw] h-[700px] sm:h-[950px] bg-[#e7e7e7] rounded-[600px] sm:rounded-[800px] z-0" 
      />

      {/* Top Text */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-[1000px] mx-auto">
        
        {/* Heading */}
        <div className="relative inline-block">
          <h2 className="text-[18vw] sm:text-[22vw] md:text-[180px] font-normal tracking-tighter text-[#1a1a1a] leading-none">
            The platform
          </h2>
          
          {/* Handwritten Annotation */}
          <div className="absolute -top-2 right-[-16px] sm:-top-4 sm:right-[-28px] md:-top-10 md:-right-20 rotate-[-6deg] flex flex-col items-center">
            <span 
              className="text-[#ff3b30] text-[16px] sm:text-[22px] md:text-[32px] whitespace-nowrap"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              (The Vault)
            </span>

            <svg 
              width="28" 
              height="28" 
              viewBox="0 0 50 50" 
              className="text-[#ff3b30] mt-1 ml-4 -rotate-12 sm:w-[40px] sm:h-[40px]"
              fill="none"
            >
              <path 
                d="M 15 5 Q 35 15 25 40" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                fill="none" 
                strokeLinecap="round" 
              />
              <path 
                d="M 15 32 L 25 40 L 32 30" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>
        </div>

        {/* Subtitle */}
        <p className="mt-6 sm:mt-8 text-[16px] sm:text-[18px] md:text-[20px] text-[#1a1a1a]/70 leading-[1.6] max-w-[280px] sm:max-w-[500px] md:max-w-[650px] mx-auto font-normal">
          Built by engineers and undergraduates, this platform delivers smart systems, automation, and scalable digital experiences to help businesses grow faster.
        </p>
      </div>

      {/* Video Section */}
      <div className="relative z-20 max-w-[1200px] mx-auto px-4 sm:px-6 mt-12 sm:mt-20">
        <div className="w-full h-[240px] sm:h-[400px] md:h-[700px] bg-[#0f0f0f] rounded-2xl md:rounded-[24px] shadow-[0_40px_80px_rgb(0,0,0,0.12)] overflow-hidden border border-black/5 flex items-center justify-center relative group cursor-pointer">
          
          <video
            src="https://res.cloudinary.com/dq9nwcyyl/video/upload/f_auto,q_auto/AVWNIR_tmyqae.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
          />

          {/* Play UI */}
          {/* <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div> */}

        </div>
      </div>

      {/* Bottom Section */}
      <div className="relative z-20 text-center mt-16 sm:mt-24 pb-24 sm:pb-32 px-4 sm:px-6">
        <p className="text-[18px] sm:text-[20px] md:text-[22px] font-normal text-[#1a1a1a] max-w-[280px] sm:max-w-[350px] md:max-w-[450px] mx-auto leading-snug tracking-tight">
          We built Avenir to help businesses <br className="hidden md:block"/> 
          work smarter, faster, and better.
        </p>

        <button
          onClick={() => {
            const section = document.getElementById("toolkit");
            section?.scrollIntoView({ behavior: "smooth" });
          }}
          className="mt-6 sm:mt-8 bg-[#7B5CFF] text-white px-4 py-3 sm:py-3.5 rounded-full font-semibold text-[17px] sm:text-[20px] tracking-wide hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-[#7B5CFF]/20"
        >
          About the Vault
        </button>
      </div>

    </section>
  )
}