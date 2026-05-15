import * as React from "react"
import { cn } from "@/src/lib/utils"

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'outline' | 'destructive' }>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: "bg-gray-900 text-gray-50 dark:bg-zinc-50 dark:text-zinc-900",
      secondary: "bg-gray-100 text-gray-900 dark:bg-zinc-800 dark:text-zinc-50",
      outline: "border border-gray-200 text-gray-950 dark:border-zinc-800 dark:text-zinc-50",
      destructive: "bg-red-500 text-gray-50",
    }
    return (
      <div
        ref={ref}
        className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium", variants[variant], className)}
        {...props}
      />
    )
  }
)
Badge.displayName = "Badge"

export { Badge }
