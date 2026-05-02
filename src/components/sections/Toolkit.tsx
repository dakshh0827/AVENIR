"use client"

import { useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP)
}

const TABS = ["Community", "The Vault", "Page Transition Course", "Icons", "Easings"]

const BASE_CARDS = [
  {
    id: 0,
    title: "Websites",
    bgColor: "#7B5CFF",
    textColor: "#ffffff",
    desc: "High-performance websites designed to convert visitors into customers and drive real business growth.",
    image: "/services/website.png",
    badge: true,
  },
  {
    id: 1,
    title: "Graphics",
    bgColor: "#1c1c1c",
    textColor: "#ffffff",
    desc: "Premium visuals and brand assets crafted to elevate your identity and create a strong digital presence.",
    image: "/services/graphics.jpeg",
    badge: true,
  },
  {
    id: 2,
    title: "Automations",
    bgColor: "#a1ff62",
    textColor: "#1a1a1a",
    desc: "Smart automation systems that reduce manual work, streamline workflows, and scale your operations effortlessly.",
    image: "/services/automation.png",
    badge: true,
  },
  {
    id: 3,
    title: "Editing",
    bgColor: "#1c1c1c",
    textColor: "#ffffff",
    desc: "Professional editing solutions to refine content, enhance visuals, and maintain a consistent brand experience.",
    image: "/services/editing.jpg",
    badge: true,
  },
  {
    id: 4,
    title: "Whatsapp and Telegram Bots",
    bgColor: "#e8e8e4",
    textColor: "#1a1a1a",
    desc: "Custom chatbots for WhatsApp and Telegram to automate support, engage users, and handle conversations at scale.",
    image: "/services/bot.png",
    badge: true,
  },
];

const N = BASE_CARDS.length
const REPEATS = 9
const CARDS = Array.from({ length: N * REPEATS }, (_, i) => BASE_CARDS[i % N])
const ANGLE_STEP = 28
const FULL_LOOP = N * ANGLE_STEP
const CENTRE_REPEAT = Math.floor(REPEATS / 2)
const INITIAL_ROTATION = -(CENTRE_REPEAT * N) * ANGLE_STEP

// Responsive card sizes
const CARD_CONFIG = {
  desktop: { width: 500, height: 700, radius: 2000 },
  mobile: { width: 260, height: 380, radius: 1100 },
}

export default function ToolkitSection() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeTab, setActiveTab] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const drag = useRef({
    isDragging: false,
    startX: 0,
    startRotation: INITIAL_ROTATION,
    targetRotation: INITIAL_ROTATION,
    currentRotation: INITIAL_ROTATION,
  })

  useGSAP(() => {
    // Check mobile on mount
    const checkMobile = () => setIsMobile(window.innerWidth < 640)
    checkMobile()
    window.addEventListener("resize", checkMobile)

    const update = () => {
      drag.current.currentRotation +=
        (drag.current.targetRotation - drag.current.currentRotation) * 0.08

      const rot = drag.current.currentRotation

      // Seamless infinite teleport
      const drift = rot - INITIAL_ROTATION
      if (drift > FULL_LOOP / 2) {
        drag.current.currentRotation -= FULL_LOOP
        drag.current.targetRotation -= FULL_LOOP
      } else if (drift < -FULL_LOOP / 2) {
        drag.current.currentRotation += FULL_LOOP
        drag.current.targetRotation += FULL_LOOP
      }

      const closestIndex = ((-Math.round(rot / ANGLE_STEP)) % N + N) % N
      setActiveTab(closestIndex)

      const mobile = window.innerWidth < 640
      const TRANSFORM_RADIUS = mobile ? CARD_CONFIG.mobile.radius : CARD_CONFIG.desktop.radius

      cardsRef.current.forEach((card, i) => {
        if (!card) return
        const angle = i * ANGLE_STEP + rot
        const absAngle = Math.abs(angle)

        gsap.set(card, {
          rotation: angle,
          transformOrigin: `50% ${TRANSFORM_RADIUS}px`,
          zIndex: 1000 - Math.round(absAngle),
          opacity: absAngle > 75 ? 0 : 1,
          force3D: true,
        })
      })
    }

    gsap.ticker.add(update)
    return () => {
      gsap.ticker.remove(update)
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  const handlePointerDown = (e: React.PointerEvent) => {
    drag.current.isDragging = true
    drag.current.startX = e.clientX
    drag.current.startRotation = drag.current.targetRotation
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!drag.current.isDragging) return
    const delta = e.clientX - drag.current.startX
    drag.current.targetRotation = drag.current.startRotation + delta * 0.2
  }

  const handlePointerUp = () => {
    drag.current.isDragging = false
    const snapped = Math.round(drag.current.targetRotation / ANGLE_STEP) * ANGLE_STEP
    drag.current.targetRotation = snapped
  }

  const handleTabClick = (index: number) => {
    const rot = drag.current.currentRotation
    const currentMod = ((-Math.round(rot / ANGLE_STEP)) % N + N) % N
    let delta = index - currentMod
    if (delta > N / 2) delta -= N
    if (delta < -N / 2) delta += N
    drag.current.targetRotation = rot - delta * ANGLE_STEP
  }

  const cardW = isMobile ? CARD_CONFIG.mobile.width : CARD_CONFIG.desktop.width
  const cardH = isMobile ? CARD_CONFIG.mobile.height : CARD_CONFIG.desktop.height

  return (
    <section id="toolkit" className="relative w-full pt-16 sm:pt-24 pb-32 sm:pb-56 overflow-hidden flex flex-col items-center select-none scroll-mt-32">

      {/* Headings */}
      <div className="text-center px-4 sm:px-6 z-20">
        <h2 className="text-[9vw] sm:text-[9vw] md:text-[76px] leading-[0.92] tracking-tighter font-normal text-[#1a1a1a]">
          A growing system for<br className="hidden md:block" /> modern businesses
        </h2>
        <p className="mt-4 sm:mt-6 text-[15px] sm:text-[17px] md:text-[19px] text-[#1a1a1a]/60 font-normal tracking-tight">
          Built to develop, automate, scale and grow.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-4 sm:mt-6 z-20 px-4">
        {TABS.map((tab, i) => (
          <button
            key={i}
            onClick={() => handleTabClick(i)}
            className={`px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-[13px] font-normal transition-all duration-200 ${
              activeTab === i
                ? "bg-[#1a1a1a] text-white"
                : "bg-black/[0.06] text-[#1a1a1a] hover:bg-black/10"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* DRAG AREA */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative w-full mt-10 sm:mt-16 touch-none flex justify-center cursor-grab active:cursor-grabbing"
        style={{ height: isMobile ? 420 : 760 }}
      >
        {/* Dashed arc guide */}
        <div
          className="absolute border border-dashed border-black/[0.12] rounded-full pointer-events-none"
          style={{
            width: `${(isMobile ? CARD_CONFIG.mobile.radius : CARD_CONFIG.desktop.radius) * 2}px`,
            height: `${(isMobile ? CARD_CONFIG.mobile.radius : CARD_CONFIG.desktop.radius) * 2}px`,
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
          }}
        />

        {CARDS.map((card, i) => (
          <div
            key={i}
            ref={(el) => { cardsRef.current[i] = el }}
            style={{ 
              backgroundColor: card.bgColor, 
              color: card.textColor,
              width: cardW,
              height: cardH,
            }}
            className="absolute top-0 rounded-[24px] sm:rounded-[32px] flex flex-col items-center text-center shadow-2xl overflow-hidden"
          >

            {/* icon */}
            <div className="text-[30px] sm:text-[50px] mb-1 sm:mb-2 mt-6 sm:mt-12">✳</div>

            {/* Title */}
            <h3
              className="font-semibold leading-tight px-4 sm:px-6 flex-shrink-0"
              style={{ fontSize: card.title.length > 10 ? (isMobile ? "20px" : "36px") : (isMobile ? "28px" : "52px") }}
            >
              {card.title}
            </h3>

            {/* Desc */}
            <p
              className="text-[11px] sm:text-[14px] mt-2 sm:mt-3 px-4 sm:px-8 leading-relaxed flex-shrink-0"
              style={{ opacity: card.textColor === "#ffffff" ? 0.65 : 0.6 }}
            >
              {card.desc}
            </p>

            {/* Bottom image panel */}
            <div
              className="w-full flex-shrink-0"
              style={{ height: isMobile ? 160 : 350, marginTop: isMobile ? 20 : 60 }}
            >
              <div
                className="mx-2 sm:mx-4 h-full rounded-[14px] sm:rounded-[20px] overflow-hidden"
                style={{
                  backgroundColor: card.textColor === "#ffffff" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}