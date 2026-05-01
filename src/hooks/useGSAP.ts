"use client"

import { useEffect, useLayoutEffect } from "react"
import type { DependencyList } from "react"

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

export function useGSAP(effect: () => void | (() => void), deps: DependencyList = []) {
  useIsomorphicLayoutEffect(effect, deps)
}
