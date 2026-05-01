"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { gsap } from "@/lib/gsap"

const productItems = ["The Vault", "Page Transition Course", "Icon Library", "Easings"]
const exploreItems = ["Showcase", "Community", "About Osmo", "Updates"]

export function Navbar() {
  const [solid, setSolid] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!dropdownRef.current) return

    if (dropdownOpen) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.25 }
      )
    }
  }, [dropdownOpen])

  useEffect(() => {
    if (!mobileOpen) return
    gsap.fromTo(".mobile-menu-panel", { height: 0 }, { height: "100vh", duration: 0.35 })
    gsap.fromTo(".mobile-link", { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.06, delay: 0.08 })
  }, [mobileOpen])

  return (
    <nav
      className={`fixed left-0 top-0 z-50 h-16 w-full transition-all duration-300 ${
        solid ? "bg-bg/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between px-[5vw]">
        <Link href="/" className="font-display text-2xl font-bold text-black">
          osmo <span className="text-orange">•</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <button
            className="text-sm text-black"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            Our Products
          </button>
          <button
            className="text-sm text-black"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            Explore
          </button>
          <Link href="/" className="text-sm text-n-400">
            Login
          </Link>
          <Link
            href="/plans"
            className="rounded-pill bg-green px-5 py-2 text-sm font-semibold text-black"
            data-magnetic
          >
            Join
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen((v) => !v)}>
          <span className="text-sm font-medium">Menu</span>
        </button>
      </div>

      {dropdownOpen && (
        <div
          ref={dropdownRef}
          className="absolute left-1/2 top-16 w-[760px] -translate-x-1/2 rounded-card border border-n-200 bg-white p-6 shadow-card"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="mb-3 text-xs uppercase tracking-wider text-n-400">Our Products</h4>
              <ul className="space-y-2">
                {productItems.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-black">
                    {item}
                    <span className="rounded-pill bg-orange px-2 py-0.5 text-[10px] text-white">NEW</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-xs uppercase tracking-wider text-n-400">Explore</h4>
              <ul className="space-y-2">
                {exploreItems.map((item) => (
                  <li key={item} className="text-sm text-black">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-menu-panel fixed inset-0 z-[60] overflow-hidden bg-black text-white md:hidden">
          <div className="flex h-full flex-col justify-center gap-6 px-10">
            {[
              { href: "/", label: "Home" },
              { href: "/plans", label: "Plans" },
              { href: "/showcase", label: "Showcase" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-link text-3xl font-display"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
