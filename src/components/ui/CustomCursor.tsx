"use client"

import { useEffect } from "react"
import { gsap } from "@/lib/gsap"

export function CustomCursor() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"))

    const onMove = (event: MouseEvent, element: HTMLElement) => {
      const rect = element.getBoundingClientRect()
      const x = event.clientX - (rect.left + rect.width / 2)
      const y = event.clientY - (rect.top + rect.height / 2)
      gsap.to(element, { x: x * 0.2, y: y * 0.2, duration: 0.3 })
    }

    const cleanups = targets.map((element) => {
      const handleMouseMove = (event: MouseEvent) => onMove(event, element)
      const handleLeave = () => gsap.to(element, { x: 0, y: 0, duration: 0.5 })

      element.addEventListener("mousemove", handleMouseMove)
      element.addEventListener("mouseleave", handleLeave)

      return () => {
        element.removeEventListener("mousemove", handleMouseMove)
        element.removeEventListener("mouseleave", handleLeave)
      }
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  return null
}
