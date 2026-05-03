"use client"

export default function PricingSection() {

  // ✅ Gmail redirect handler
  const handleMailClick = (subject: string) => {
    const email = "avenirsoftwares@gmail.com"
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}`
    window.open(gmailUrl, "_blank")
  }

  return (
    <section id="pricing" className="relative w-full bg-[#1c1c1c] pt-20 sm:pt-32 pb-28 sm:pb-40 px-4 sm:px-6 overflow-hidden flex flex-col items-center scroll-mt-32">
      
      {/* Background Decorative Rings */}
      <div className="absolute -bottom-[400px] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] pointer-events-none opacity-[0.03]">
        <svg viewBox="0 0 500 500" className="w-full h-full">
          <circle cx="250" cy="250" r="240" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 12" />
          <circle cx="250" cy="250" r="180" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 12" />
        </svg>
      </div>

      {/* HEADER */}
      <div className="relative flex flex-col items-center z-10 w-full max-w-[1000px]">
        
        {/* Mobile annotation */}
        <div className="flex sm:hidden items-center gap-2 mb-2 rotate-[-3deg] self-end mr-4">
          <span 
            className="text-[#a1ff62] text-[20px] leading-tight"
            style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
          >
            Save 20% per user
          </span>
        </div>

        {/* Headings */}
        <h2 className="text-[9vw] sm:text-[10vw] md:text-[72px] font-normal tracking-tighter text-white mt-6 sm:mt-12 leading-none text-center">
          Pricing for Businesses
        </h2>

        <p className="text-[16px] sm:text-[18px] md:text-[20px] text-white/80 font-normal mt-4 sm:mt-6 text-center tracking-tight">
          Choose the plan that fits you best.
        </p>
      </div>

      {/* CARDS AREA */}
      <div className="relative z-10 flex flex-col lg:flex-row gap-6 sm:gap-8 w-full max-w-[1400px] mt-10 sm:mt-16">
        
        {/* CARD 1: WEBSITE */}
        <div className="bg-[#f7f7f7] text-[#1a1a1a] rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 w-full lg:w-1/2 flex flex-col shadow-2xl">
          
          <div className="flex justify-between items-start">
            <div className="bg-[#1a1a1a] text-white text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-[0.15em]">
              STARTS AT
            </div>
          </div>
          
          <h3 className="text-[44px] sm:text-[56px] md:text-[68px] font-normal tracking-tighter mt-4 sm:mt-6 leading-none">
            Premium Website
          </h3>
          
          <div className="flex flex-col xl:flex-row xl:items-baseline justify-between mt-4 sm:mt-6 gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-[30px] sm:text-[36px] md:text-[44px] font-normal">$1200</span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-bold text-[#1a1a1a]/60">VARIES</span>
            </div>
          </div>

          <p className="mt-6 sm:mt-8 text-[16px] sm:text-[18px] font-normal text-[#1a1a1a]/80 max-w-[500px]">
            Custom-designed websites built to convert visitors into paying clients.
          </p>

          {/* ✅ BUTTON FIX */}
          <button 
            onClick={() => handleMailClick("Website Inquiry")}
            className="mt-8 sm:mt-10 w-full bg-[#7B5CFF] text-white py-3.5 sm:py-4 rounded-xl font-normal text-[15px] sm:text-[16px] hover:scale-[1.02]"
          >
            Build your first website
          </button>

          <div className="mt-8 sm:mt-12 flex flex-col gap-4 sm:gap-5">
            <span className="text-[16px] sm:text-[18px] font-normal">What you get:</span>
            <div className="flex items-center gap-3 font-normal text-[14px] sm:text-[16px]">
              <span className="bg-[#7B5CFF] text-white px-2 py-0.5 rounded-md text-[12px] sm:text-[13px] font-bold">01</span>
              <span>Custom design, no templates</span><br/>
              <span className="bg-[#7B5CFF] text-white px-2 py-0.5 rounded-md text-[12px] sm:text-[13px] font-bold">02</span>
              <span>Mobile responsive + fast loading</span><br/>
              <span className="bg-[#7B5CFF] text-white px-2 py-0.5 rounded-md text-[12px] sm:text-[13px] font-bold">03</span>
              <span>Lead capture integration</span>
            </div>
          </div>

          <a href="#" className="mt-12 sm:mt-16 underline text-[14px] sm:text-[15px] font-normal text-[#1a1a1a]/80">
            View more details
          </a>
        </div>

        {/* CARD 2: OTHERS */}
        <div className="bg-[#7B5CFF] text-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-12 w-full lg:w-1/2 flex flex-col relative shadow-[0_30px_60px_rgb(123,92,255,0.2)] overflow-hidden">
          
          <div className="relative flex justify-between items-start">
            <div className="bg-[#1a1a1a] text-white text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-[0.15em]">
              STARTS AT
            </div>
            
            <span 
              className="absolute right-0 top-0 text-white text-[22px] sm:text-[30px] rotate-[-8deg] leading-tight text-right"
              style={{ fontFamily: "Brisa Pro, Arial, sans-serif" }}
            >
              Pay Later, <br /> View First
            </span>
          </div>
          
          <h3 className="text-[44px] sm:text-[56px] md:text-[68px] font-normal tracking-tighter mt-2 pr-[160px] sm:pr-[220px]">
            Automations
          </h3>
          
          <div className="flex items-baseline gap-2 mt-4 pr-[160px] sm:pr-[220px]">
            <span className="text-[30px] sm:text-[36px] md:text-[44px] font-normal">$800</span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-bold text-white/70">VARIES</span>
          </div>

          <p className="mt-4 sm:mt-6 text-[16px] sm:text-[18px] font-normal text-white/90 max-w-[500px]">
            Automated lead generation and follow-up systems that work while you sleep.
          </p>

          {/* ✅ BUTTON FIX */}
          <button 
            onClick={() => handleMailClick("Custom Service Inquiry")}
            className="mt-8 sm:mt-10 w-full bg-[#1a1a1a] text-white py-3.5 sm:py-4 rounded-xl font-normal text-[15px] sm:text-[16px] hover:scale-[1.02]"
          >
            Get your first service
          </button>

          <div className="mt-8 sm:mt-10 flex flex-col gap-4 sm:gap-5">
            <span className="text-[16px] sm:text-[18px] font-normal">What you get:</span>
            <div className="flex items-center gap-3 font-normal text-[14px] sm:text-[16px]">
              <span className="bg-[#1a1a1a] text-white px-2 py-0.5 rounded-md text-[12px] sm:text-[13px] font-bold">01</span>
              <span>WhatsApp / Telegram bot</span>
              <span className="bg-[#1a1a1a] text-white px-2 py-0.5 rounded-md text-[12px] sm:text-[13px] font-bold">02</span>
              <span>Lead qualification automation</span>
              <span className="bg-[#1a1a1a] text-white px-2 py-0.5 rounded-md text-[12px] sm:text-[13px] font-bold">03</span>
              <span>CRM integration</span>
            </div>
          </div>

          <a href="#" className="mt-12 sm:mt-16 underline text-[14px] sm:text-[15px] font-normal text-white/80">
            View more details
          </a>
        </div>

      </div>

    </section>
  )
}