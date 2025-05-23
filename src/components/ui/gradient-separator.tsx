import { cn } from "@/lib/utils"

import { Separator } from "./separator"

export default function GradientSeparator({ className = "" }) {
  return (
    <Separator
      className={cn(
        className,
        "to-royalblue mb-4 bg-gradient-to-l from-transparent opacity-30"
      )}
    />
  )
}
