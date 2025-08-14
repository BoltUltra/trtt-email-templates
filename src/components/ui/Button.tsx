import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link"
}

const base =
  "inline-block px-7 py-3 rounded-full font-bold text-base transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0f172a] disabled:opacity-50 disabled:pointer-events-none"

const variants = {
  default: "bg-[#0f172a] text-white hover:bg-[#1e293b]",
  outline: "border border-[#0f172a] text-[#0f172a] bg-white hover:bg-[#f1f5f9]",
  ghost: "bg-transparent text-[#0f172a] hover:bg-[#f1f5f9]",
  link: "bg-transparent underline text-[#0f172a] hover:text-[#ff6b35]"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <button
      className={cn(base, variants[variant], className)}
      ref={ref}
      {...props}
    />
  )
)
Button.displayName = "Button"

export default Button
