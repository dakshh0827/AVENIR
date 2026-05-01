"use client"

import { Draggable } from "@/lib/gsap"
import { useGSAP } from "@/hooks/useGSAP"

type MarqueeProps = {
  items: string[]
  className?: string
}

export function Marquee({ items, className = "" }: MarqueeProps) {
  useGSAP(() => {
    if (typeof window === "undefined") return
    const target = document.querySelector(".marquee-inner")
    if (!target || !Draggable) return

    Draggable.create(target, {
      type: "x",
      inertia: true,
    })
  }, [])

  return (
    <div className={`marquee-track w-full overflow-hidden ${className}`}>
      <div className="marquee-inner flex w-max whitespace-nowrap animate-marquee">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`} className="px-4 font-mono text-xs uppercase tracking-widest">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
