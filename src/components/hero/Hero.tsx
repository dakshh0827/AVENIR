"use client"

export default function Hero() {
  return (
    <section id="hero" className="min-h-[60vh] scroll-mt-32 flex flex-col items-center justify-center text-center px-4 sm:px-6 relative z-10 pt-36 sm:pt-44 md:pt-56">
      
      {/* Background Center Line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-black/[0.03] -translate-x-1/2 -z-10" />

      {/* Big Heading */}
      <h1 className="text-[13vw] sm:text-[10vw] md:text-[8vw] lg:text-[110px] leading-[0.9] font-normal tracking-tight text-[#1a1a1a]">
        Dev System{' '}
        <span className="text-[#6B46FF] inline-block -translate-y-0">
          <svg 
            width="0.8em" 
            height="0.8em" 
            viewBox="-4 -4 108 108" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M 42 0 
                L 58 0 
                L 58 26.69 Q 58 30.69 60.83 27.86 
                L 79.69 8.99 
                L 91.01 20.31 
                L 72.14 39.17 Q 69.31 42 73.31 42 
                L 100 42 
                L 100 58 
                L 62 58 Q 58 58 58 62 
                L 58 100 
                L 42 100 
                L 42 73.31 Q 42 69.31 39.17 72.14 
                L 20.31 91.01 
                L 8.99 79.69 
                L 27.86 60.83 Q 30.69 58 26.69 58 
                L 0 58 
                L 0 42 
                L 38 42 Q 42 42 42 38 
                Z" 
              fill="#6A35FF" 
              stroke="#6A35FF" 
              strokeWidth="1.5" 
              strokeLinejoin="round" 
            />
          </svg>
        </span>{' '}
        Built to Flex
      </h1>

      {/* Subtitle with Pills */}
      <div className="mt-6 sm:mt-10 text-[16px] sm:text-[18px] md:text-[21px] text-[#1a1a1a]/70 max-w-xs sm:max-w-xl md:max-w-3xl leading-loose font-medium flex flex-wrap justify-center items-center gap-x-2">
        <span>Enginners who design, </span>
        <span className="bg-black/5 px-3 py-0.5 rounded-lg text-[#1a1a1a]">build</span>
        <span>&</span>
        <span>automate digital</span>
        <span className="bg-black/5 px-3 py-0.5 rounded-lg text-[#1a1a1a]">systems</span>
        <span>,</span>
        <span>that turn your system into</span>
        <span className="bg-black/5 px-3 py-0.5 rounded-lg text-[#1a1a1a]">scalable</span>
        <span>growth engine.</span>
      </div>

    </section>
  )
}