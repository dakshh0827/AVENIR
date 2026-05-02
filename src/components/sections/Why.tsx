"use client"

const FEATURES_DATA = [
  {
    title: "Build systems, not just websites",
    desc: "We don't just create visuals, we design and develop scalable systems built for real business growth, so every project delivers impact beyond launch."
  },
  {
    title: "Move faster with smarter execution",
    desc: "From AI automation to high-performance web experiences, everything is engineered to save time, reduce friction, and help you scale without compromise."
  },
  {
    title: "A focused team, fully invested",
    desc: "We work with a select few clients, going deep on every project. As your business evolves, our systems evolve with you, built to grow, not break."
  }
]

export default function WhyOsmo() {
  return (
    <section id="why" className="w-full bg-[#f7f7f7] py-20 sm:py-32 px-4 sm:px-6 overflow-hidden scroll-mt-32">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mt-8 sm:mt-12">
        
        {/* LEFT COLUMN - hidden on small screens */}
        <div className="hidden md:flex col-span-3 flex-col gap-1 text-[8px] uppercase font-mono tracking-widest text-[#1a1a1a] opacity-80 pt-4">
          <div className="flex items-center gap-3 mb-1">
             <span className="text-[40px] font-bold tracking-tighter leading-none">AV</span>
             <div className="grid grid-cols-3 gap-[1px] w-6 h-6">
               <div className="bg-black/80"></div><div className="bg-transparent"></div><div className="bg-black/80"></div>
               <div className="bg-transparent"></div><div className="bg-black/80"></div><div className="bg-transparent"></div>
               <div className="bg-black/80"></div><div className="bg-transparent"></div><div className="bg-black/80"></div>
             </div>
             <div className="leading-[1.2] text-[6px] tracking-widest">
               BUILT TO<br/>&lt;/&gt; FLEX
             </div>
          </div>
          <p className="whitespace-nowrap">THE VAULT {">>>"} AVENIR SUPPLY</p>
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span>TO LEVEL UP</span>
            <span className="text-xl leading-none -mt-1">✳</span>
            <span>20</span>
            <span className="w-6 h-[1px] bg-black/80"></span>
            <span>25</span>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="col-span-1 md:col-start-4 md:col-span-8 relative md:left-[100px]">
          
          {/* Handwritten Annotation */}
          <div className="absolute -top-6 -left-[140px] hidden lg:flex flex-col items-end rotate-[-6deg]">
            <span 
              className="text-[#ff3b30] text-[28px] whitespace-nowrap"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              Why Avnir?
            </span>

            <svg 
              width="40" 
              height="40" 
              viewBox="0 0 50 50" 
              className="text-[#ff3b30] mt-1 mr-4" 
              fill="none"
            >
              <path 
                d="M 5 5 Q 15 25 40 30" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                fill="none" 
                strokeLinecap="round" 
              />
              <path 
                d="M 30 22 L 40 30 L 32 38" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>
          </div>

          {/* Mobile handwritten annotation */}
          <div className="flex lg:hidden items-center gap-2 mb-4 rotate-[-3deg]">
            <span 
              className="text-[#ff3b30] text-[22px]"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              Why Avnir?
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-[9vw] sm:text-[7vw] md:text-[76px] leading-[0.95] tracking-tighter font-normal text-[#1a1a1a]">
            Level up your game and join <br className="hidden md:block"/> 
            a community of who love <br className="hidden md:block"/> 
            building great websites<br className="hidden md:block"/> 
            and businesses as you do.
          </h2>

          {/* Features */}
          <div className="mt-14 sm:mt-20 md:mt-32 flex flex-col">
            {FEATURES_DATA.map((feature, i) => (
              <div 
                key={i} 
                className="border-t border-black/[0.08] py-8 sm:py-10 md:py-12 flex flex-col md:flex-row gap-3 sm:gap-4 md:gap-12"
              >
                <h4 className="w-full md:w-[35%] text-[18px] sm:text-[20px] md:text-[22px] font-normal tracking-tight text-[#1a1a1a]">
                  {feature.title}
                </h4>
                
                <p className="w-full md:w-[65%] text-[15px] sm:text-[16px] md:text-[18px] text-[#1a1a1a]/80 leading-[1.6] font-normal max-w-[600px]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}