"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP)
}

const MOCK_CARDS = [
  { image: "/features/feature1.png", title: "Agentra" },
  { image: "/features/feature2.png", title: "Neural Marketplace" },
  { image: "/features/feature3.png", title: "Wrap-Up" },
  { image: "/features/feature4.png", title: "DevLink" },
  { image: "/features/feature5.png", title: "blogs" },
  { image: "/features/feature6.png", title: "EnReach Solution" },
]

const cardsData = [...MOCK_CARDS, ...MOCK_CARDS]

// Desktop values
const CARD_WIDTH_DESKTOP = 380
const CARD_HEIGHT_DESKTOP = 340
const GAP_DESKTOP = 84
const CARD_STEP_DESKTOP = CARD_WIDTH_DESKTOP + GAP_DESKTOP
const RADIUS_DESKTOP = 1600

// Mobile values
const CARD_WIDTH_MOBILE = 220
const CARD_HEIGHT_MOBILE = 200
const GAP_MOBILE = 48
const CARD_STEP_MOBILE = CARD_WIDTH_MOBILE + GAP_MOBILE

const CIRCLE_TOP_OFFSET = 120

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const wrappers = gsap.utils.toArray<HTMLDivElement>('.js-card-wrapper')
    if (!containerRef.current || wrappers.length === 0) return

    const isMobile = () => window.innerWidth < 640

    let offset = 0
    const speed = 1.2

    const updateLoop = () => {
      offset -= speed

      const mobile = isMobile()
      const CARD_WIDTH = mobile ? CARD_WIDTH_MOBILE : CARD_WIDTH_DESKTOP
      const CARD_HEIGHT = mobile ? CARD_HEIGHT_MOBILE : CARD_HEIGHT_DESKTOP
      const CARD_STEP = mobile ? CARD_STEP_MOBILE : CARD_STEP_DESKTOP
      const RADIUS = mobile ? 900 : RADIUS_DESKTOP

      const totalWidth = wrappers.length * CARD_STEP
      const containerWidth = containerRef.current?.clientWidth ?? window.innerWidth
      const screenCenterX = containerWidth / 2
      const circleCenterY = CIRCLE_TOP_OFFSET + RADIUS

      wrappers.forEach((wrapper) => {
        const baseX = wrappers.indexOf(wrapper) * CARD_STEP + offset
        const wrappedX = ((baseX % totalWidth) + totalWidth) % totalWidth

        const cardCenterX = wrappedX - totalWidth / 2 + screenCenterX + CARD_WIDTH / 2
        const dx = cardCenterX - screenCenterX

        const sinVal = Math.max(-1, Math.min(1, dx / RADIUS))
        const angleRad = Math.asin(sinVal)
        const angleDeg = (angleRad * 180) / Math.PI

        const cardX = screenCenterX + RADIUS * Math.sin(angleRad) - CARD_WIDTH / 2
        const cardY = circleCenterY - RADIUS * Math.cos(angleRad) - CARD_HEIGHT / 2

        gsap.set(wrapper, {
          x: cardX,
          y: cardY,
          rotation: angleDeg,
          transformOrigin: "center center",
          force3D: true,
        })
      })
    }

    gsap.ticker.add(updateLoop)
    return () => gsap.ticker.remove(updateLoop)
  }, { scope: containerRef })

  return (
    <section
      ref={containerRef}
      id="features"
      className="relative w-full overflow-hidden h-[500px] sm:h-[700px] lg:h-[850px] bg-[#f7f7f7] pt-20 sm:pt-32 scroll-mt-32"
    >
      <div className="relative h-full w-full">
        {cardsData.map((item, i) => (
          <div
            key={i}
            className="js-card-wrapper absolute left-0 top-0"
          >
            {/* Desktop card */}
            <div className="hidden sm:flex h-[250px] rounded-md shadow-[0_10px_40px_rgb(0,0,0,0.08)] overflow-hidden flex-col bg-[#1c1c1c]"
              style={{ width: CARD_WIDTH_DESKTOP }}
            >
              <div className="h-[220px] relative w-full flex items-center justify-center pt-4 pr-4 pl-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-w-full max-h-full object-cover rounded-md"
                />
              </div>
              <div className="h-[60px] w-full bg-[#1c1c1c] text-white px-6 flex items-center text-[13px] font-medium tracking-wide">
                {item.title}
              </div>
            </div>

            {/* Mobile card */}
            <div className="flex sm:hidden h-[150px] rounded-md shadow-[0_10px_40px_rgb(0,0,0,0.08)] overflow-hidden flex-col bg-[#1c1c1c]"
              style={{ width: CARD_WIDTH_MOBILE }}
            >
              <div className="h-[115px] relative w-full flex items-center justify-center pt-2 pr-2 pl-2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-w-full max-h-full object-cover rounded-md"
                />
              </div>
              <div className="h-[35px] w-full bg-[#1c1c1c] text-white px-4 flex items-center text-[11px] font-medium tracking-wide">
                {item.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}