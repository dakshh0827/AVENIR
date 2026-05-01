"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const contentRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!contentRef.current || !overlayRef.current) return

    const tl = gsap.timeline()

    tl.fromTo(
      overlayRef.current,
      { scaleX: 0, transformOrigin: "left center" },
      { scaleX: 1, duration: 0.35, ease: "power3.inOut" }
    )
      .fromTo(
        contentRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
        "-=0.1"
      )
      .to(
        overlayRef.current,
        {
          scaleX: 0,
          transformOrigin: "right center",
          duration: 0.35,
          ease: "power3.inOut",
        },
        "-=0.3"
      )
  }, [pathname])

  return (
    <>
      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-[9999] bg-orange"
      />
      <div ref={contentRef}>{children}</div>
    </>
  )
}
