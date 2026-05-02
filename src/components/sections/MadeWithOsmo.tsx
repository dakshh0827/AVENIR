"use client"

import { useState } from "react"

const SHOWCASE_DATA = [
  {
    id: 0,
    title: "Member",
    resources: 8,
    image: "/features/feature4.png",
    tags: ["@CREATOR1", "@AGENCY1"]
  },
  {
    id: 1,
    title: "Evolve",
    resources: 12,
    image: "/features/feature2.png",
    tags: ["@NICOLAROMEI", "@MADEINEVOLVE"]
  },
  {
    id: 2,
    title: "Capture",
    resources: 5,
    image: "/features/feature3.png",
    tags: ["@DESIGNER", "@STUDIO"]
  },
  {
    id: 3,
    title: "Portfolio",
    resources: 15,
    image: "/features/feature1.png",
    tags: ["@DEV", "@CREATIVE"]
  }
]

export default function MadeWithOsmo() {
  const [activeIndex, setActiveIndex] = useState(1)

  return (
    <section id="showcase" className="relative w-full bg-[#1c1c1c] pt-20 sm:pt-28 pb-24 sm:pb-32 overflow-hidden flex flex-col items-center select-none font-sans scroll-mt-32">
      
      {/* DOTTED CIRCLE */}
      <div className="pointer-events-none absolute left-1/2 top-[120px] z-0 -translate-x-1/2 w-[min(1120px,88vw)] aspect-square opacity-[0.08]">
        <svg viewBox="0 0 500 500" className="h-full w-full">
          <circle cx="250" cy="250" r="260" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 18" />
        </svg>
      </div>

      {/* ── HEADING TEXT ── */}
      <div className="relative z-20 w-full max-w-[1600px] px-5 sm:px-6 md:px-12 pointer-events-none">

        {/* 
          Mobile layout: stack "Made / with / Avenir" in a column,
          with the handwritten note tucked neatly after "with".
          Desktop: original side-by-side row.
        */}

        {/* ── MOBILE heading (< md) ── */}
        <div className="flex flex-col items-start md:hidden gap-0">

          <h2 className="text-[22vw] font-normal tracking-tighter text-white leading-none">
            Made
          </h2>

          {/* "with" + handwritten note on same row */}
          <div className="flex items-end gap-3">
            <h2 className="text-[22vw] font-normal tracking-tighter text-white leading-none">
              with
            </h2>
            {/* Handwritten annotation — inline, no overflow */}
            <div className="flex flex-col items-start mb-2 rotate-[-3deg]">
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 50 50" 
                className="text-[#a1ff62] ml-1 rotate-[20deg]" 
                fill="none"
              >
                <path d="M 25 5 Q 10 20 15 45" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M 5 35 L 15 45 L 25 40" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span 
                className="text-[#a1ff62] text-[15px] leading-tight mt-1 whitespace-nowrap"
                style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
              >
                These folks <br /> are talented
              </span>
            </div>
          </div>

          <h2 className="text-[22vw] font-normal tracking-tighter text-white leading-none">
            Avenir
          </h2>
        </div>

        {/* ── DESKTOP heading (md+) — original layout ── */}
        <div className="hidden md:flex items-start justify-between gap-6 flex-wrap">
          <h2 className="text-[140px] font-normal tracking-tighter text-white leading-none">
            Made
          </h2>
          
          <div className="relative">
            <h2 className="text-[140px] font-normal tracking-tighter text-white leading-none">
              with
            </h2>
            <div className="absolute top-full -right-10 mt-2 flex flex-col items-start rotate-[-4deg]">
              <svg 
                width="40" 
                height="40" 
                viewBox="0 0 50 50" 
                className="text-[#a1ff62] ml-2 -mt-4 rotate-[20deg]" 
                fill="none"
              >
                <path d="M 25 5 Q 10 20 15 45" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M 5 35 L 15 45 L 25 40" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span 
                className="text-[#a1ff62] text-[28px] leading-tight whitespace-nowrap mt-1"
                style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
              >
                These folks <br /> are talented
              </span>
            </div>
          </div>

          <h2 className="text-[140px] font-normal tracking-tighter text-white leading-none">
            Avenir
          </h2>
        </div>

      </div>

      {/* CAROUSEL — same animation, scaled for screen size */}
      <div className="relative z-20 w-full h-[380px] sm:h-[500px] md:h-[650px] mt-12 sm:mt-16 flex items-center justify-center perspective-[1200px]">
        {SHOWCASE_DATA.map((item, i) => {
          const offset = i - activeIndex
          const absOffset = Math.abs(offset)
          const sign = Math.sign(offset)
          const isActive = offset === 0

          const translateX = offset * 200
          const scale = 1 - absOffset * 0.15
          const rotateY = -sign * 25
          const zIndex = 50 - absOffset
          const opacity = absOffset > 2 ? 0 : 1 - (absOffset * 0.4)

          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(i)}
              className="absolute top-1/2 left-1/2 transition-all duration-700"
              style={{
                transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                zIndex,
                opacity,
                pointerEvents: opacity === 0 ? 'none' : 'auto'
              }}
            >
              <div 
                className={`w-[220px] h-[290px] sm:w-[460px] sm:h-[380px] md:w-[750px] md:h-[520px] rounded-2xl flex flex-col overflow-hidden ${
                  isActive ? "bg-[#a1ff62] p-1.5 sm:p-2" : "bg-[#1a1a1a] shadow-2xl"
                }`}
              >
                <div className="flex-1 rounded-t-xl overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.title} />
                  {!isActive && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                  )}
                </div>

                <div className={`${isActive ? "h-[50px] sm:h-[60px] md:h-[70px] opacity-100" : "h-0 opacity-0"} flex items-center justify-between px-4 sm:px-6 transition-all`}>
                  <span className="text-[16px] sm:text-[20px] md:text-[24px] font-normal text-[#1a1a1a]">
                    {item.title}
                  </span>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-[9px] sm:text-[11px] font-bold tracking-widest text-[#1a1a1a]">
                      {item.resources} Resources Used
                    </span>
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-black rounded-full flex items-center justify-center text-[#a1ff62] text-xs sm:text-base">
                      ✳
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

    </section>
  )
}