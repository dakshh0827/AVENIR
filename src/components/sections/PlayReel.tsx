"use client"

export default function PlayReel() {
  return (
    <section id="reel" className="relative w-full pt-2 pb-24 sm:pb-40 flex flex-col items-center bg-[#f7f7f7] overflow-hidden z-10 mt-[-120px] sm:mt-[-220px] scroll-mt-32">
      
      {/* Global Background Crosshairs */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-black/[0.04] -translate-x-1/2" />
      <div className="absolute top-[65%] w-full h-[1px] bg-black/[0.04] -translate-y-1/2" />

      {/* Top Centered Text Block */}
      <div className="relative z-10 max-w-[280px] sm:max-w-[600px] md:max-w-[900px] text-center px-4 sm:px-6">
        <h2 className="text-[22px] sm:text-[32px] md:text-[52px] leading-[1.1] sm:leading-[1.05] tracking-tight font-light md:font-normal text-[#1a1a1a]">
          Avenir means to see the future. <br />
          That's exactly why we exist, <br />
          We're a team building smart systems <br />
          at the intersection of design and technology.
        </h2>
      </div>

      {/* Reel Interface Area — taller on mobile to fit annotation below */}
      <div className="relative w-full mt-16 sm:mt-32 flex flex-col sm:flex-row items-center justify-center gap-0 sm:gap-0" style={{ minHeight: 320 }}>
        
        {/* Faint Dotted Ring SVG */}
        <svg 
          className="absolute w-[300px] h-[300px] sm:w-[550px] sm:h-[550px] opacity-20 pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
          viewBox="0 0 500 500"
        >
          <circle 
            cx="250" 
            cy="250" 
            r="240" 
            fill="none" 
            stroke="#1a1a1a" 
            strokeWidth="1.5" 
            strokeDasharray="4 28" 
            strokeLinecap="round"
          />
        </svg>

        {/* Huge Faint Background Text */}
        <div className="absolute w-full flex justify-between px-[12vw] pointer-events-none select-none top-1/2 -translate-y-1/2">
          <span className="text-[14vw] font-medium tracking-tighter text-[#1a1a1a]/[0.06] leading-none -ml-[5vw]">View</span>
          <span className="text-[14vw] font-medium tracking-tighter text-[#1a1a1a]/[0.06] leading-none">Live</span>
        </div>

        {/* Wrapper: card + mobile annotation stacked */}
        <div className="relative z-20 flex flex-col items-center gap-6 sm:block">

          {/* Central Image Box */}
          <div className="relative w-[280px] h-[180px] sm:w-[420px] sm:h-[260px] bg-black rounded-[10px] shadow-[0_20px_50px_rgb(0,0,0,0.15)] overflow-hidden flex flex-col justify-end p-4 sm:p-6 cursor-pointer group">
            <a href="https://agentra-somnia.vercel.app/" target="_blank" rel="noopener noreferrer">
              <img 
                src="/features/feature2.png" 
                alt="Reel Thumbnail" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" 
              />
            </a>
            <div className="relative z-10 flex justify-end items-center text-white font-medium text-[13px] sm:text-[15px] tracking-wide w-full">
              <span>Avenir in use</span>
            </div>
          </div>

          {/* Mobile annotation — sits below the card, fully inside viewport */}
          <div className="sm:hidden flex items-center gap-2 rotate-[-3deg] self-center">
            <svg 
              width="28" 
              height="28" 
              viewBox="0 0 50 50" 
              fill="none" 
              className="text-[#ff3b30] rotate-[150deg] flex-shrink-0"
            >
              <path d="M5 5 Q 15 45 45 45" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M 35 38 L 45 45 L 38 48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span 
              className="text-[#ff3b30] text-[20px]"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              See what it can do!
            </span>
          </div>

        </div>

        {/* Desktop annotation — original absolute position */}
        <div className="hidden sm:flex absolute z-30 left-1/2 top-1/2 translate-x-[190px] translate-y-[140px] items-start gap-2 rotate-[-5deg]">
          <svg 
            width="45" 
            height="45" 
            viewBox="0 0 50 50" 
            fill="none" 
            className="mt-[-15px] ml-[-25px] text-[#ff3b30]"
          >
            <path d="M5 5 Q 15 45 45 45" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <path d="M 35 38 L 45 45 L 38 48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span 
            className="text-[#ff3b30] text-[28px] whitespace-nowrap mt-4"
            style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
          >
            See what it can do!
          </span>
        </div>

      </div>
    </section>
  )
}