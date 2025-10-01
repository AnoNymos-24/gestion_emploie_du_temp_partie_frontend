import { cn } from "@/lib/utils"

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl"
  variant?: "circular" | "dots" | "pulse"
}

const sizeClasses = {
  sm: "h-6 w-6",
  md: "h-10 w-10",
  lg: "h-16 w-16",
  xl: "h-24 w-24"
}

const dotSizes = {
  sm: "h-1.5 w-1.5",
  md: "h-2.5 w-2.5",
  lg: "h-3.5 w-3.5",
  xl: "h-5 w-5"
}

function Spinner({ size = "md", variant = "circular", className, ...props }: SpinnerProps) {
  if (variant === "dots") {
    return (
      <div className={cn("flex gap-2", className)} {...props}>
        <div className={cn(dotSizes[size], "animate-bounce rounded-full bg-primary [animation-delay:-0.3s]")} />
        <div className={cn(dotSizes[size], "animate-bounce rounded-full bg-primary [animation-delay:-0.15s]")} />
        <div className={cn(dotSizes[size], "animate-bounce rounded-full bg-primary")} />
      </div>
    )
  }

  if (variant === "pulse") {
    return (
      <div className={cn("relative", sizeClasses[size], className)} {...props}>
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        <div className="absolute inset-0 rounded-full bg-primary/40 animate-pulse" />
        <div className="absolute inset-2 rounded-full bg-primary" />
      </div>
    )
  }

  // Circular variant (default)
  return (
    <div className={cn("relative", sizeClasses[size], className)} {...props}>
      <svg className="animate-spin" viewBox="0 0 50 50">
        <circle
          className="stroke-muted/30"
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="4"
        />
        <circle
          className="stroke-primary"
          cx="25"
          cy="25"
          r="20"
          fill="none"
          strokeWidth="4"
          strokeDasharray="80, 200"
          strokeDashoffset="0"
          strokeLinecap="round"
          style={{
            animation: "dash 1.5s ease-in-out infinite"
          }}
        />
      </svg>
      <style>{`
        @keyframes dash {
          0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
          }
          50% {
            stroke-dasharray: 90, 200;
            stroke-dashoffset: -35px;
          }
          100% {
            stroke-dasharray: 90, 200;
            stroke-dashoffset: -125px;
          }
        }
      `}</style>
    </div>
  )
}

function SpinnerPage({ variant = "circular", size = "lg" }: { variant?: "circular" | "dots" | "pulse", size?: "sm" | "md" | "lg" | "xl" }) {
  return (
    <div className="flex min-h-[400px] items-center justify-center bg-background">
      <Spinner size={size} variant={variant} />
    </div>
  )
}

export { Spinner, SpinnerPage }
