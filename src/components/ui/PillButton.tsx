import Link from "next/link"

type PillButtonProps = {
  href: string
  children: React.ReactNode
  variant?: "primary" | "outline"
}

export function PillButton({ href, children, variant = "primary" }: PillButtonProps) {
  return (
    <Link
      href={href}
      data-magnetic
      className={`rounded-pill px-6 py-3 text-sm font-semibold transition-all duration-[220ms] ease-osmo ${
        variant === "primary"
          ? "bg-green text-black hover:scale-[1.03] hover:brightness-110"
          : "border border-black text-black hover:bg-black hover:text-white"
      }`}
    >
      {children}
    </Link>
  )
}
