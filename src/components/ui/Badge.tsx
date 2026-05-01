export function Badge({ children, tone = "orange" }: { children: React.ReactNode; tone?: "orange" | "purple" }) {
  return (
    <span
      className={`rounded-pill px-2 py-0.5 text-[10px] font-semibold ${
        tone === "orange" ? "bg-orange text-white" : "bg-purple/10 text-purple"
      }`}
    >
      {children}
    </span>
  )
}
