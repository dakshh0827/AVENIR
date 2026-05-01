import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import Draggable from "gsap/Draggable"

type MaybePlugin = Record<string, unknown> | undefined

let InertiaPlugin: MaybePlugin
let SplitText: MaybePlugin

if (typeof window !== "undefined") {
  const w = window as Window & {
    InertiaPlugin?: MaybePlugin
    SplitText?: MaybePlugin
  }

  InertiaPlugin = w.InertiaPlugin
  SplitText = w.SplitText

  const plugins: any[] = [ScrollTrigger, Draggable]

  if (InertiaPlugin) plugins.push(InertiaPlugin)
  if (SplitText) plugins.push(SplitText)

  gsap.registerPlugin(...plugins)
  gsap.defaults({ ease: "power2.out" })
}

export { gsap, ScrollTrigger, Draggable, InertiaPlugin, SplitText }