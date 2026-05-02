"use client"

export default function Footer() {
  const contactHref = "https://mail.google.com/mail/?view=cm&fs=1&to=avenirsoftwares@gmail.com"

  return (
    <footer id="footer" className="w-full bg-[#f7f7f7] pt-20 sm:pt-32 pb-8 overflow-hidden flex flex-col font-sans scroll-mt-32">
      
      {/* --- TOP GRID AREA --- */}
      <div className="max-w-[1680px] mx-auto w-full px-6 sm:px-8 md:px-10 grid grid-cols-1 xl:grid-cols-2 gap-12 sm:gap-20 xl:gap-14">
        
        {/* Left Side: CTA Block */}
        <div className="flex flex-col max-w-[760px]">
          <h3 className="text-[18px] sm:text-[22px] font-normal text-[#1a1a1a] mb-4 sm:mb-6 tracking-tight">
            Ready to build something that actually works?
          </h3>

          <p className="text-[14px] sm:text-[15px] text-[#1a1a1a]/70 leading-relaxed mb-6">
            We take on a limited number of projects each month. If you're serious about growth, let's see if we're a fit.
          </p>

          <a
            href={contactHref}
            target="_blank"
            rel="noreferrer"
            className="bg-[#1c1c1c] text-white px-6 py-3 rounded-lg text-[14px] hover:bg-black transition-colors w-fit self-start sm:self-end"
          >
            Start a Project
          </a>
        </div>

        {/* Right Side: Links */}
        <div className="flex flex-col justify-between">
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            
            {/* Services */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h4 className="text-[16px] sm:text-[18px] text-[#1a1a1a] mb-1 sm:mb-2 tracking-tight">Services</h4>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Web Development</a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">AI Systems</a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a] inline-flex items-center gap-2">
                Automation
                <span className="bg-[#7B5CFF] text-white text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-[5px] tracking-widest leading-none">
                  NEW
                </span>
              </a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Custom Solutions</a>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h4 className="text-[16px] sm:text-[18px] text-[#1a1a1a] mb-1 sm:mb-2 tracking-tight">Company</h4>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">About</a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Work</a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Updates</a>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h4 className="text-[16px] sm:text-[18px] text-[#1a1a1a] mb-1 sm:mb-2 tracking-tight">Contact</h4>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Start a Project</a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Book a Call</a>
              <a href="#" className="text-[14px] sm:text-[15px] text-[#1a1a1a]/80 hover:text-[#1a1a1a]">Email Us</a>
            </div>

          </div>
        </div>
      </div>

      {/* --- HUGE AVENIR TEXT --- */}
      <div className="relative w-full mt-16 sm:mt-24 md:mt-32 overflow-hidden pointer-events-none select-none pb-10 sm:pb-14">
        <div className="flex w-[180vw] -translate-x-[10vw] items-center gap-0 px-0">
          {Array.from({ length: 10 }).map((_, index) => (
            <h1
              key={index}
              className="shrink-0 whitespace-nowrap font-black text-[#1c1c1c] leading-[0.72] tracking-[-0.09em]"
              style={{ fontSize: 'clamp(80px, 34vw, 620px)' }}
            >
              AVENIR
            </h1>
          ))}
        </div>
      </div>

      {/* --- BOTTOM BAR --- */}
      <div className="max-w-[1680px] mx-auto w-full px-6 sm:px-8 md:px-10 flex flex-col sm:flex-row flex-wrap justify-between items-center gap-4 sm:gap-6">
        
        {/* Legal */}
        <div className="flex flex-wrap items-center gap-1.5">
          {["LICENSING", "TERMS", "PRIVACY", "COOKIES"].map((item) => (
            <a 
              key={item} 
              href="#" 
              className="bg-[#1c1c1c] text-white px-2.5 py-1.5 rounded-md text-[8px] sm:text-[9px] font-mono font-bold tracking-[0.1em] hover:bg-black transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.1em] text-[#1a1a1a]">
          © 2026 AVENIR STUDIO
        </div>

        {/* Credits */}
        <div className="flex items-center gap-2">
          <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.1em] text-[#1a1a1a]">CREATED BY</span>
          <div className="flex gap-1.5">
            {["DAKSH", "PRIYANSH", "ABHINAV"].map(name => (
              <span key={name} className="bg-[#7B5CFF] text-white px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-md text-[8px] sm:text-[9px] font-mono font-bold tracking-[0.1em]">
                {name}
              </span>
            ))}
          </div>
        </div>

      </div>

    </footer>
  )
}