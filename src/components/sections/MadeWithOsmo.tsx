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
    <section id="showcase" className="relative w-full bg-[#1c1c1c] pt-28 pb-32 overflow-hidden flex flex-col items-center select-none font-sans scroll-mt-32">
      
      {/* ✨ DOTTED CIRCLE (FIXED TO SHOWCASE FRAME) */}
      <div className="pointer-events-none absolute left-1/2 top-[120px] z-0 -translate-x-1/2 w-[min(1120px,88vw)] aspect-square opacity-[0.08]">
        <svg viewBox="0 0 500 500" className="h-full w-full">
          <circle 
            cx="250" 
            cy="250" 
            r="260" 
            fill="none" 
            stroke="#ffffff" 
            strokeWidth="1" 
            strokeDasharray="4 18" 
          />
        </svg>
      </div>

      {/* TEXT */}
      <div className="relative z-20 w-full max-w-[1600px] px-6 md:px-12 pointer-events-none">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <h2 className="text-[12vw] md:text-[140px] font-normal tracking-tighter text-white leading-none">
            Made
          </h2>
          
          <div className="relative">
            <h2 className="text-[12vw] md:text-[140px] font-normal tracking-tighter text-white leading-none">
              with
            </h2>
            
            {/* ✍️ HANDWRITTEN (FIXED) */}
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
                className="text-[#a1ff62] text-[24px] md:text-[28px] leading-tight whitespace-nowrap mt-1"
                style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
              >
                These folks <br /> are talented
              </span>
            </div>
          </div>

          <h2 className="text-[12vw] md:text-[140px] font-normal tracking-tighter text-white leading-none">
            Avenir
          </h2>
        </div>
      </div>

      {/* CAROUSEL */}
      <div className="relative z-20 w-full h-[500px] md:h-[650px] mt-16 flex items-center justify-center perspective-[1200px]">
        {SHOWCASE_DATA.map((item, i) => {
          const offset = i - activeIndex
          const absOffset = Math.abs(offset)
          const sign = Math.sign(offset)
          const isActive = offset === 0

          const translateX = offset * 280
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
                className={`w-[320px] md:w-[750px] h-[400px] md:h-[520px] rounded-2xl flex flex-col overflow-hidden ${
                  isActive ? "bg-[#a1ff62] p-2" : "bg-[#1a1a1a] shadow-2xl"
                }`}
              >
                <div className="flex-1 rounded-t-xl overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover" />

                  {!isActive && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                  )}
                </div>

                <div className={`${isActive ? "h-[70px] opacity-100" : "h-0 opacity-0"} flex items-center justify-between px-6 transition-all`}>
                  <span className="text-[24px] font-normal text-[#1a1a1a]">
                    {item.title}
                  </span>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-bold tracking-widest text-[#1a1a1a]">
                      {item.resources} Resources Used
                    </span>
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-[#a1ff62]">
                      ✳
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* BUTTON / TAGS (FIXED STYLE)
      <div className="relative z-30 mt-10 flex flex-wrap items-center justify-center gap-3">
        {SHOWCASE_DATA[activeIndex]?.tags.map((tag, idx) => (
          <div 
            key={idx}
            className="bg-white/5 backdrop-blur-sm border border-white/10 text-white text-[10px] font-semibold tracking-[0.15em] uppercase px-4 py-2 rounded-lg"
          >
            {tag}
          </div>
        ))}
      </div> */}

      {/* CTA BUTTON */}
      {/* <button className="mt-12 bg-white/90 text-black px-8 py-3 rounded-lg font-normal hover:bg-white transition">
        Explore showcase
      </button> */}

    </section>
  )
}