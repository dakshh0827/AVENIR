"use client"

import { useEffect, useRef } from "react"
import { gsap } from "@/lib/gsap"

type ModalProps = {
  isOpen: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
}

export function Modal({ isOpen, title, children, onClose }: ModalProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen || !cardRef.current) return

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }
    )
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={cardRef}
        className="relative mx-4 w-full max-w-3xl rounded-card-l bg-white p-10 shadow-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-n-200/50 hover:bg-n-200"
        >
          ×
        </button>
        <h3 className="mb-4 font-display text-2xl font-semibold text-black">{title}</h3>
        {children}
      </div>
    </div>
  )
}
