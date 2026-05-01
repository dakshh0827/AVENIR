"use client"

type RingProps = {
  className?: string
}

export function RadialTextRing({ className = "w-60 h-60 animate-spin-slow" }: RingProps) {
  return (
    <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="circle" d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
      </defs>
      <text fontSize="10" fontFamily="Neue Montreal" fill="#888888" letterSpacing="3">
        <textPath href="#circle">RESOURCES · WEBFLOW · HTML · CODE · ANIMATIONS · </textPath>
      </text>
    </svg>
  )
}
