import * as React from "react"
import { cn } from "@/lib/utils"

const InputOTPContext = React.createContext<{
  slots: Array<{
    char: string
    hasFakeCaret: boolean
    isActive: boolean
  }>
}>({
  slots: []
})

const InputOTP = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    containerClassName?: string
  }
>(({ className, containerClassName, ...props }, ref) => {
  const [value, setValue] = React.useState("")
  const [activeIndex] = React.useState(0)
  
  const slots = Array.from({ length: 6 }, (_, index) => ({
    char: value[index] || "",
    hasFakeCaret: activeIndex === index && !value[index],
    isActive: activeIndex === index
  }))

  return (
    <InputOTPContext.Provider value={{ slots }}>
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, 6))}
        className={cn("sr-only", className)}
        {...props}
      />
      <div
        className={cn(
          "flex items-center gap-2",
          containerClassName
        )}
      >
        {slots.map((_, index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </div>
    </InputOTPContext.Provider>
  )
})
InputOTP.displayName = "InputOTP"

const InputOTPGroup = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center", className)} {...props} />
))
InputOTPGroup.displayName = "InputOTPGroup"

const InputOTPSlot = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { index: number }
>(({ index, className, ...props }, ref) => {
  const { slots } = React.useContext(InputOTPContext)
  const { char, hasFakeCaret, isActive } = slots[index] || { char: "", hasFakeCaret: false, isActive: false }

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center border-y border-r border-input text-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md",
        isActive && "z-10 ring-2 ring-ring ring-offset-background",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
})
InputOTPSlot.displayName = "InputOTPSlot"

const InputOTPSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ ...props }, ref) => (
  <div ref={ref} role="separator" {...props}>
    <div className="h-1 w-1 rounded-full bg-muted-foreground" />
  </div>
))
InputOTPSeparator.displayName = "InputOTPSeparator"

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
