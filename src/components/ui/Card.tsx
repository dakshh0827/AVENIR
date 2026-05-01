"use client"

type Props = {
  image: string
  title: string
  index: number
}

export default function Card({ image, title, index }: Props) {
  
  // Create curved arc effect
  const angle = (index % 5) - 2 // -2 to +2
  const rotate = angle * 8
  const translateY = Math.abs(angle) * 40

  return (
    <div
      className="w-[300px] flex-shrink-0"
      style={{
        transform: `rotate(${rotate}deg) translateY(${translateY}px)`
      }}
    >
      <div className="bg-black rounded-md overflow-hidden shadow-xl">
        
        {/* IMAGE */}
        <div className="w-full h-[200px]">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* TITLE */}
        <div className="bg-black text-white text-sm px-4 py-3">
          {title}
        </div>

      </div>
    </div>
  )
}