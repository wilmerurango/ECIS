"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"

interface SchedulingProgressDialogProps {
  isOpen: boolean
  onComplete: () => void
  criteria: string
}

export function SchedulingProgressDialog({ isOpen, onComplete, criteria }: SchedulingProgressDialogProps) {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState("Iniciando proceso de agendamiento...")

  useEffect(() => {
    if (!isOpen) return

    const steps = [
      { progress: 10, text: "Analizando afiliados priorizados..." },
      { progress: 25, text: "Verificando disponibilidad de equipos ECIS..." },
      { progress: 40, text: "Calculando rutas óptimas..." },
      { progress: 60, text: `Optimizando por ${criteria === "distance" ? "distancia" : "tiempo"}...` },
      { progress: 75, text: "Asignando visitas a equipos..." },
      { progress: 90, text: "Finalizando agendamiento..." },
      { progress: 100, text: "¡Agendamiento completado con éxito!" },
    ]

    let currentStep = 0
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setProgress(steps[currentStep].progress)
        setStatusText(steps[currentStep].text)
        currentStep++
      } else {
        clearInterval(interval)
        // Esperar un momento para que el usuario vea el 100% antes de cerrar
        setTimeout(() => {
          onComplete()
        }, 1000)
      }
    }, 800) // Cada paso toma 800ms

    return () => clearInterval(interval)
  }, [isOpen, criteria, onComplete])

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Procesando Agendamiento</DialogTitle>
          <DialogDescription>
            El sistema está optimizando las rutas y asignando visitas a los equipos ECIS.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6">
          <Progress value={progress} className="h-2 mb-4" />
          <p className="text-sm text-center text-muted-foreground">{statusText}</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
