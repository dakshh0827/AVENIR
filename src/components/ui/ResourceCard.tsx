import Image from "next/image"
import { Badge } from "@/components/ui/Badge"

type ResourceCardProps = {
  title: string
  category: string
  image: string
}

export function ResourceCard({ title, category, image }: ResourceCardProps) {
  return (
    <article className="group h-[175px] w-[280px] overflow-hidden rounded-card">
      <div className="relative h-full w-full overflow-hidden rounded-card">
        <Image src={image} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
          <h4 className="text-sm text-white">{title}</h4>
          <div className="mt-1">
            <Badge tone="purple">{category}</Badge>
          </div>
        </div>
      </div>
    </article>
  )
}
