import { cn } from "@/lib/utils"

import { Separator } from "./separator"

export default function GradientSeparator({ className = "" }) {
  return (
    <Separator
      className={cn(
        className,
        "mb-4 bg-gradient-to-l from-transparent to-lime-500 opacity-30"
      )}
    />
  )
}
