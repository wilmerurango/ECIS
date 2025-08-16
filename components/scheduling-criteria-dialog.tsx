"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

interface SchedulingCriteriaDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (criteria: string) => void
}

export function SchedulingCriteriaDialog({ isOpen, onClose, onConfirm }: SchedulingCriteriaDialogProps) {
  const [selectedCriteria, setSelectedCriteria] = useState("distance")

  const handleConfirm = () => {
    onConfirm(selectedCriteria)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Criterio de agendamiento</DialogTitle>
          <DialogDescription>
            Seleccione el criterio que se utilizará para optimizar el agendamiento automático.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <RadioGroup value={selectedCriteria} onValueChange={setSelectedCriteria} className="space-y-4">
            <div className="flex items-start space-x-3 space-y-0">
              <RadioGroupItem value="distance" id="distance" />
              <div className="grid gap-1.5">
                <Label htmlFor="distance" className="font-medium">
                  Menor distancia recorrida
                </Label>
                <p className="text-sm text-muted-foreground">
                  Optimiza las rutas para minimizar la distancia total recorrida por los equipos ECIS.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 space-y-0">
              <RadioGroupItem value="time" id="time" />
              <div className="grid gap-1.5">
                <Label htmlFor="time" className="font-medium">
                  Menor tiempo de transporte
                </Label>
                <p className="text-sm text-muted-foreground">
                  Optimiza las rutas para minimizar el tiempo total de transporte entre visitas.
                </p>
              </div>
            </div>
          </RadioGroup>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm}>Iniciar agendamiento</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
