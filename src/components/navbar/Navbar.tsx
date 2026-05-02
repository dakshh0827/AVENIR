"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      if (window.scrollY > 50) setIsMenuOpen(false) 
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleContactClick = () => {
    const email = "avenirsoftwares@gmail.com"
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`
    window.open(gmailUrl, "_blank")
  }

  // Responsive sizes
  const baseWidth = isMobile ? 340 : 600
  const scrolledWidth = isMobile ? 280 : 400
  const openWidth = isMobile ? 320 : 500
  const openHeight = isMobile ? 380 : 450

  return (
    <div className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center w-[calc(100vw-24px)] sm:w-auto max-w-[600px] sm:max-w-none">
      
      {/* Main Dynamic Island / Pill */}
      <motion.div
        layout
        initial={{ width: baseWidth, height: 56, borderRadius: 9999 }}
        animate={{
          width: isMenuOpen ? openWidth : (isScrolled ? scrolledWidth : baseWidth), 
          height: isMenuOpen ? openHeight : 56, 
          borderRadius: isMenuOpen ? 32 : 9999 
        }}
        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        className="bg-[#1a1a1a] text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] relative z-20 overflow-hidden flex flex-col"
        style={{ maxWidth: "100%" }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-3 h-[56px] w-full shrink-0">
          
          {/* Left: Menu Toggle */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-3 pr-2 text-sm font-medium hover:opacity-70 transition z-30 h-full"
          >
            <div className="flex flex-col justify-center items-center w-4 h-4 relative">
              <span className={`absolute w-full h-[1px] bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45' : '-translate-y-1'}`}></span>
              <span className={`absolute w-full h-[1px] bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45' : 'translate-y-1'}`}></span>
            </div>
            {!isScrolled && !isMenuOpen && <span className="hidden sm:inline">Menu</span>}
          </button>

          {/* Center: Logo / Text Switcher */}
          <div className="absolute left-1/2 -translate-x-1/2 font-extrabold tracking-tighter z-20 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {isScrolled && !isMenuOpen ? (
                <motion.div
                  key="logo"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="flex items-center justify-center cursor-pointer hover:opacity-70 transition"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                >
                  <svg 
                    width="28" 
                    height="28" 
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
                </motion.div>
              ) : (
                <motion.div
                  key="text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-xl sm:text-2xl"
                >
                  AVENIR
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Actions */}
          <motion.button
            layout
            onClick={handleContactClick}
            className="px-3 sm:px-5 py-2 rounded-full bg-[#a1ff62] text-black text-xs sm:text-sm font-semibold hover:brightness-105 transition z-30 whitespace-nowrap"
          >
            Contact Us
          </motion.button>
        </div>

        {/* Expanded Navigation Content */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col p-6 sm:p-8 pt-4 sm:pt-6 h-full w-full"
            >
              <nav className="flex flex-col gap-4 sm:gap-6 mt-2">
                <a href="#reel" onClick={() => setIsMenuOpen(false)} className="text-3xl sm:text-4xl tracking-tight font-bold hover:text-[#a1ff62] transition">About</a>
                <a href="#updates" onClick={() => setIsMenuOpen(false)} className="text-3xl sm:text-4xl tracking-tight font-bold hover:text-[#a1ff62] transition">Updates</a>
                <a href="#toolkit" onClick={() => setIsMenuOpen(false)} className="text-3xl sm:text-4xl tracking-tight font-bold hover:text-[#a1ff62] transition">Services</a>
                <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-3xl sm:text-4xl tracking-tight font-bold hover:text-[#a1ff62] transition">Pricing</a>
              </nav>

              <div className="mt-auto border-t border-white/10 pt-4 sm:pt-6 flex justify-end gap-4 sm:gap-6 text-gray-400">
                
                <a href="#" target="_blank" rel="noreferrer" className="hover:text-white hover:scale-110 transition-all duration-300" aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>

                <a href="#" target="_blank" rel="noreferrer" className="hover:text-white hover:scale-110 transition-all duration-300" aria-label="LinkedIn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>

                <a href="#" target="_blank" rel="noreferrer" className="hover:text-white hover:scale-110 transition-all duration-300" aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Ticker Tape */}
      <motion.div 
        animate={{ 
          opacity: (isScrolled || isMenuOpen) ? 0 : 1,
          y: (isScrolled || isMenuOpen) ? -20 : 0
        }}
        className="relative z-10 -mt-4 w-full bg-[#a1ff62] text-black text-[9px] sm:text-[10px] font-bold tracking-widest py-1.5 rounded-b-xl pt-5 overflow-hidden whitespace-nowrap uppercase pointer-events-none"
      >
        <div className="animate-marquee inline-block">
          TION COURSE &nbsp; * &nbsp; NEW: PAGE TRANSITION COURSE &nbsp; * &nbsp; NEW: PAGE TRANSITION COURSE &nbsp; * &nbsp;
        </div>
      </motion.div>

    </div>
  )
}