"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"

export default function FloatingCards() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!ref.current) return

    const cards = ref.current.children

    gsap.from(cards, {
      y: 120,
      opacity: 0,
      duration: 1.2,
      stagger: 0.12,
      ease: "power3.out",
    })
  }, [])

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return

    Array.from(ref.current.children).forEach((card: any) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      gsap.to(card, {
        rotateX: y * 10,
        rotateY: x * -10,
        duration: 0.4,
        ease: "power2.out",
      })
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 flex gap-10"
    >
      <div className="w-[320px] h-[220px] bg-black rounded-2xl rotate-[-12deg] shadow-soft" />
      <div className="w-[320px] h-[220px] bg-gray-900 rounded-2xl rotate-[8deg] shadow-soft" />
      <div className="w-[320px] h-[220px] bg-blue-600 rounded-2xl rotate-[18deg] shadow-soft" />
    </div>
  )
}