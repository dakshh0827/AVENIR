import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export function initLenis(): void {
  const lenis = new Lenis({
    lerp: 0.08,
  })

  // Integrate Lenis with GSAP
  lenis.on("scroll", ScrollTrigger.update)

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })

  gsap.ticker.lagSmoothing(0)
}