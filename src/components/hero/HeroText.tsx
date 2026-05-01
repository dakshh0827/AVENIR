"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"

export default function HeroText() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!ref.current) return

    gsap.from(ref.current.children, {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out"
    })
  }, [])

  return (
    <div ref={ref} className="space-y-6">
      
      <h1 className="text-[72px] leading-[1.05] font-semibold tracking-tight">
        Start building
        <br />
        websites people
        <br />
        remember.
      </h1>

      <p className="text-lg text-black/60 max-w-md">
        A premium collection of Webflow interactions, animations, and UI.
      </p>

      <button className="bg-lime px-6 py-3 rounded-full font-medium hover:scale-105 transition">
        Explore Vault
      </button>

    </div>
  )
}