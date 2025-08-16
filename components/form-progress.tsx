"use client"

import { cn } from "@/lib/utils"

interface FormProgressProps {
  steps: string[]
  currentStep: number
  onStepClick?: (step: number) => void
}

export function FormProgress({ steps, currentStep, onStepClick }: FormProgressProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center">
            <button
              onClick={() => onStepClick && onStepClick(index)}
              disabled={!onStepClick}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                currentStep === index
                  ? "bg-primary text-primary-foreground"
                  : currentStep > index
                    ? "bg-primary/80 text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                onStepClick && "cursor-pointer hover:opacity-90",
              )}
            >
              {index + 1}
            </button>
            <span
              className={cn(
                "text-xs mt-1 text-center max-w-[80px]",
                currentStep === index ? "text-primary font-medium" : "text-muted-foreground",
              )}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
      <div className="relative w-full h-2 bg-muted rounded-full mt-2 mb-6">
        <div
          className="absolute top-0 left-0 h-2 bg-primary rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        ></div>
      </div>
    </div>
  )
}
