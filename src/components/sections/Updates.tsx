"use client"

import { useRef, useState } from "react"

const MOCK_UPDATES = [
  {
    tag1: "1 WEEK AGO",
    tag2: "COMPONENT",
    title: "Sticky Scroll Snap",
    category: "INTERACTION",
    image: "/features/feature2.png"
  },
  {
    tag1: "4 DAYS AGO",
    tag2: "NEW RESOURCE",
    title: "Progressive Blur",
    category: "VISUAL EFFECTS",
    image: "/features/feature7.png"
  },
  {
    tag1: "2 WEEKS AGO",
    tag2: "NEW RESOURCE",
    title: "Webgl Distortion",
    category: "3D EFFECTS",
    image: "/features/feature3.png"
  },
  {
    tag1: "3 WEEKS AGO",
    tag2: "TEMPLATE",
    title: "Agency Portfolio",
    category: "WEBFLOW",
    image: "/features/feature4.png"
  },
  {
    tag1: "1 MONTH AGO",
    tag2: "TUTORIAL",
    title: "Advanced GSAP",
    category: "ANIMATION",
    image: "/features/feature5.png"
  }
]

export default function UpdatesSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const mobileScrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0)

  return (
    <section id="updates" className="w-full bg-[#f7f7f7] py-16 sm:py-20 overflow-hidden scroll-mt-32">

      {/* ── MOBILE LAYOUT (< lg) ── */}
      <div className="lg:hidden flex flex-col gap-5 px-4 sm:px-6">

        {/* LEFT CARD — Engineers */}
        <div className="relative w-full h-[500px] sm:h-[560px] bg-[#7B5CFF] rounded-[28px] sm:rounded-[36px] p-7 sm:p-10 overflow-hidden flex flex-col justify-between">
          
          <div className="relative z-20">
            <span 
              className="text-white text-[22px] -rotate-2 inline-block"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              Created by
            </span>
            <h3 className="text-white text-[56px] sm:text-[72px] font-medium leading-[0.9] mt-2">
              Engineers
            </h3>
            <span className="text-white text-[16px] sm:text-[20px] mt-2 ml-1 block">
              Daksh, Priyansh, Abhinav
            </span>
          </div>

          {/* Ring */}
          <svg className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] opacity-20" viewBox="0 0 500 500">
            <circle cx="250" cy="250" r="200" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 24" />
          </svg>

          {/* Image */}
          <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[80%] h-[55%] z-10">
            <img src="/engineers/engineers.png" alt="Team" className="w-full h-full object-contain object-bottom" />
          </div>

          <div className="relative z-20 flex justify-center">
            {/* <button className="bg-white px-8 py-2.5 rounded-full text-[13px] font-semibold hover:scale-105 transition">
              About us
            </button> */}
          </div>
        </div>

        {/* RIGHT — Updates slider (simplified for mobile) */}
        <div className="relative w-full bg-[#1c1c1c] rounded-[28px] sm:rounded-[36px] overflow-hidden flex flex-col items-center py-6 px-4 gap-4 shadow-2xl" style={{ minHeight: 380 }}>
          
          {/* Title */}
          <div className="text-center z-20 relative">
            <span className="text-[#a1ff62] text-[16px] sm:text-[18px]">Latest updates</span>
            <br />
            <span className="text-white text-[16px] sm:text-[18px] font-medium">from Avenir</span>
          </div>

          {/* Horizontal scroll on mobile */}
          <div
            ref={mobileScrollRef}
            className="relative w-full overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar flex gap-3 pb-2"
            onScroll={(e) => {
              const el = e.currentTarget
              const index = Math.round(el.scrollLeft / (el.clientWidth * 0.85 + 12))
              setMobileActiveIndex(index)
            }}
          >
            {MOCK_UPDATES.map((update, i) => (
              <div
                key={i}
                className="snap-start flex-shrink-0 w-[85%] bg-[#a1ff62] rounded-2xl flex p-2"
                style={{ height: 160 }}
              >
                {/* LEFT */}
                <div className="w-[55%] p-3 flex flex-col justify-between">
                  <div className="flex flex-wrap gap-1">
                    <span className="bg-black text-[#a1ff62] text-[8px] px-2 py-0.5 rounded-full">{update.tag1}</span>
                    <span className="bg-black text-[#a1ff62] text-[8px] px-2 py-0.5 rounded-full">{update.tag2}</span>
                  </div>
                  <h4 className="text-[16px] font-medium leading-tight">{update.title}</h4>
                  <span className="text-[9px] tracking-widest">{update.category}</span>
                </div>
                {/* RIGHT */}
                <div className="w-[45%] bg-black rounded-xl overflow-hidden">
                  <img src={update.image} alt={update.title} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>

          {/* Dot indicators */}
          <div className="flex gap-2 z-20">
            {MOCK_UPDATES.map((_, i) => (
              <div
                key={i}
                onClick={() => {
                  const el = mobileScrollRef.current
                  if (!el) return
                  el.scrollTo({ left: i * (el.clientWidth * 0.85 + 12), behavior: "smooth" })
                }}
                className={`h-[3px] rounded-full cursor-pointer transition-all duration-300 ${
                  i === mobileActiveIndex ? "w-6 bg-[#a1ff62]" : "w-3 bg-white/30"
                }`}
              />
            ))}
          </div>

          {/* Handwritten text */}
          <div className="text-center z-20">
            <span 
              className="text-white text-[22px] inline-block leading-tight"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              New stuff is added every week!
            </span>
          </div>
        </div>

      </div>

      {/* ── DESKTOP LAYOUT (lg+) ── original design preserved exactly ── */}
      <div className="hidden lg:flex w-full h-[750px] gap-6 relative px-6">
        
        {/* LEFT CARD */}
        <div className="relative w-[40%] min-w-[320px] h-full bg-[#7B5CFF] rounded-[40px] p-10 overflow-hidden flex-shrink-0 flex flex-col justify-between">
          
          <div className="relative z-20">
            <span 
              className="text-white text-[28px] -rotate-2 inline-block"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              Created by
            </span>
            <h3 className="text-white text-[80px] font-medium leading-[0.9] mt-2">
              Engineers
            </h3>
            <span className="text-white text-[24px] mt-3 ml-1 block">
              Daksh, Priyansh, Abhinav
            </span>
          </div>

          {/* Ring */}
          <svg 
            className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] opacity-20"
            viewBox="0 0 500 500"
          >
            <circle cx="250" cy="250" r="200" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="4 24" />
          </svg>

          {/* Image */}
          <div className="absolute bottom-[150px] left-1/2 -translate-x-1/2 w-[90%] h-[70%] z-10">
            <img 
              src="/engineers/engineers.png"
              alt="Team"
              className="w-full h-full object-contain object-bottom"
            />
          </div>

          <div className="relative z-20 flex justify-center">
            {/* <button className="bg-white px-8 py-3 rounded-full text-[14px] font-semibold hover:scale-105 transition">
              About us
            </button> */}
          </div>
        </div>

        {/* RIGHT OVAL SECTION */}
        <div className="relative flex-1 h-full">
          <div className="w-full h-full bg-[#1c1c1c] rounded-[400px] flex items-center justify-center relative overflow-hidden shadow-2xl">
            
            {/* Title */}
            <div className="absolute top-6 text-center z-20">
              <span className="text-[#a1ff62] text-[18px] md:text-[20px]">Latest updates</span>
              <br />
              <span className="text-white text-[18px] md:text-[20px] font-medium">from Avenir</span>
            </div>

            {/* VERTICAL SLIDER */}
            <div
              ref={scrollContainerRef}
              className="relative h-[220px] w-[550px] overflow-y-auto snap-y snap-mandatory scroll-smooth hide-scrollbar z-10"
              onScroll={(e) => {
                const el = e.currentTarget
                const index = Math.round(el.scrollTop / 220)
                setActiveIndex(index)
              }}
            >
              {MOCK_UPDATES.map((update, i) => (
                <div key={i} className="w-full h-[220px] snap-start flex items-center justify-center">
                  <div className="w-full h-full bg-[#a1ff62] rounded-2xl flex p-2 hover:scale-[1.02] transition">
                    <div className="w-[55%] p-6 flex flex-col justify-between">
                      <div className="flex gap-2">
                        <span className="bg-black text-[#a1ff62] text-[10px] px-3 py-1 rounded-full">{update.tag1}</span>
                        <span className="bg-black text-[#a1ff62] text-[10px] px-3 py-1 rounded-full">{update.tag2}</span>
                      </div>
                      <h4 className="text-[26px] font-medium">{update.title}</h4>
                      <span className="text-[11px] tracking-widest">{update.category}</span>
                    </div>
                    <div className="w-[45%] bg-black rounded-xl overflow-hidden">
                      <img src={update.image} alt={update.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* INDICATORS */}
            <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
              {MOCK_UPDATES.map((_, i) => (
                <div
                  key={i}
                  onClick={() => {
                    scrollContainerRef.current?.scrollTo({ top: i * 220, behavior: "smooth" })
                  }}
                  className={`w-[3px] rounded-full cursor-pointer transition-all duration-300 ${
                    i === activeIndex ? "h-6 bg-[#a1ff62]" : "h-3 bg-white/30"
                  }`}
                />
              ))}
            </div>

            {/* HANDWRITTEN TEXT */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 text-center">
              <span 
                className="text-white text-[32px] inline-block leading-tight"
                style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
              >
                New stuff is <br /> added every week!
              </span>
            </div>

          </div>
        </div>
      </div>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

    </section>
  )
}