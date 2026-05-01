"use client"

import { useEffect } from "react"
import type { DependencyList } from "react"
import { ScrollTrigger } from "@/lib/gsap"

export function useScrollTriggerRefresh(deps: DependencyList = []) {
  useEffect(() => {
    ScrollTrigger.refresh()
  }, deps)
}
