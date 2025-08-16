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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface VisitActionDialogProps {
  isOpen: boolean
  onClose: () => void
  onReschedule: () => void
  onUnschedule: () => void
  visitData: any
}

export function VisitActionDialog({ isOpen, onClose, onReschedule, onUnschedule, visitData }: VisitActionDialogProps) {
  const [isConfirmUnscheduleOpen, setIsConfirmUnscheduleOpen] = useState(false)

  const handleUnscheduleClick = () => {
    setIsConfirmUnscheduleOpen(true)
  }

  const handleConfirmUnschedule = () => {
    setIsConfirmUnscheduleOpen(false)
    onClose()
    onUnschedule()
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Opciones de visita</DialogTitle>
            <DialogDescription>Seleccione la acción que desea realizar con esta visita programada.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="mb-2 font-medium">Visita: {visitData?.codigoVisita}</p>
            <p className="text-sm text-muted-foreground mb-1">
              Afiliado: {visitData?.afiliado?.primerNombre} {visitData?.afiliado?.primerApellido}
            </p>
            <p className="text-sm text-muted-foreground mb-1">Equipo: {visitData?.equipo?.nombre}</p>
            <p className="text-sm text-muted-foreground">
              Fecha y hora: {visitData?.fechaProgramada?.toLocaleDateString()} {visitData?.horaProgramadaInicio} -{" "}
              {visitData?.horaProgramadaFin}
            </p>
          </div>
          <DialogFooter className="flex flex-col sm:flex-row sm:justify-center items-center gap-2 mt-2">
            <Button variant="outline" className="w-full sm:w-[110px] text-sm" onClick={onClose}>
              Cancelar
            </Button>
            <Button variant="default" className="w-full sm:w-[140px] text-sm" onClick={onReschedule}>
              Reagendar visita
            </Button>
            <Button variant="destructive" className="w-full sm:w-[140px] text-sm" onClick={handleUnscheduleClick}>
              Desagendar visita
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isConfirmUnscheduleOpen} onOpenChange={setIsConfirmUnscheduleOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Está seguro de desagendar esta visita?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará la visita de la agenda y el afiliado volverá a la lista de afiliados priorizados sin
              programar.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmUnschedule}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Desagendar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
