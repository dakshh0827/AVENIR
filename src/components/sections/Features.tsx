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

const CARD_WIDTH = 380
const GAP = 84
const CARD_STEP = CARD_WIDTH + GAP
const CARD_HEIGHT = 340

// Radius of the circle. Larger = flatter arc. Match screenshot ≈ 1600
const RADIUS = 1600

// How far below the TOP of the section the circle center sits
// Circle center Y = RADIUS (so the very top of circle = y:0 in section)
// We then shift cards up so center card appears near top of section
const CIRCLE_TOP_OFFSET = 120 // px from section top where center card appears

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const wrappers = gsap.utils.toArray<HTMLDivElement>('.js-card-wrapper')

    if (!containerRef.current || wrappers.length === 0) return

    const totalWidth = wrappers.length * CARD_STEP
    let offset = 0
    const speed = 1.2

    const updateLoop = () => {
      offset -= speed

      const containerWidth = containerRef.current?.clientWidth ?? window.innerWidth
      const screenCenterX = containerWidth / 2

      // Circle center in section-local coords:
      // X = screen center, Y = CIRCLE_TOP_OFFSET + RADIUS
      // so the topmost point of the circle = CIRCLE_TOP_OFFSET
      const circleCenterY = CIRCLE_TOP_OFFSET + RADIUS

      wrappers.forEach((wrapper) => {
        // We'll read index from data attribute to avoid closure stale i
      })

      wrappers.forEach((wrapper, i) => {
        const baseX = i * CARD_STEP + offset
        const wrappedX = ((baseX % totalWidth) + totalWidth) % totalWidth

        // Card center X in section coords
        const cardCenterX = wrappedX - totalWidth / 2 + screenCenterX + CARD_WIDTH / 2

        // dx = horizontal distance of card center from circle center
        const dx = cardCenterX - screenCenterX

        // Clamp so asin doesn't get out of range
        const sinVal = Math.max(-1, Math.min(1, dx / RADIUS))

        // Angle on the circle (radians). 0 = top of circle, positive = right
        const angleRad = Math.asin(sinVal)
        const angleDeg = (angleRad * 180) / Math.PI

        // Card center position on circumference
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
      className="relative w-full overflow-hidden h-[850px] bg-[#f7f7f7] pt-32 scroll-mt-32"
    >
      <div className="relative h-full w-full">
        {cardsData.map((item, i) => (
          <div
            key={i}
            className="js-card-wrapper absolute left-0 top-0"
            style={{ width: CARD_WIDTH }}
          >
            <div
              className="h-[250px] rounded-md shadow-[0_10px_40px_rgb(0,0,0,0.08)] overflow-hidden flex flex-col bg-[#1c1c1c]"
              style={{ width: CARD_WIDTH }}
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
          </div>
        ))}
      </div>
    </section>
  )
}