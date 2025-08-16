"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { getVisitas } from "@/lib/ecis-data"
import { getMiembrosEquipo } from "@/lib/ecis-data"

interface FollowUpFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
}

export function FollowUpForm({ isOpen, onClose, onSubmit }: FollowUpFormProps) {
  const visitas = getVisitas()
  const miembros = getMiembrosEquipo()

  const [date, setDate] = useState<Date | undefined>(new Date())
  const [nextDate, setNextDate] = useState<Date | undefined>(undefined)
  const [formData, setFormData] = useState({
    visitaId: "",
    tipoRegistro: "Seguimiento",
    estadoVisita: "Completada",
    observaciones: "",
    hallazgosRelevantes: "",
    accionesRealizadas: "",
    acuerdosEstablecidos: "",
    responsableId: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!date) {
      alert("Por favor seleccione una fecha para el seguimiento")
      return
    }

    const dataToSubmit = {
      ...formData,
      fechaSeguimiento: date,
      fechaProximoSeguimiento: nextDate,
    }

    onSubmit(dataToSubmit)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nuevo Seguimiento</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="visitaId">Visita</Label>
            <Select value={formData.visitaId} onValueChange={(value) => handleSelectChange("visitaId", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar visita" />
              </SelectTrigger>
              <SelectContent>
                {visitas.map((visita) => (
                  <SelectItem key={visita.id} value={visita.id}>
                    {visita.codigoVisita} - {format(visita.fechaProgramada, "dd/MM/yyyy")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tipoRegistro">Tipo de Registro</Label>
              <Select
                value={formData.tipoRegistro}
                onValueChange={(value) => handleSelectChange("tipoRegistro", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Seguimiento">Seguimiento</SelectItem>
                  <SelectItem value="Bitácora">Bitácora</SelectItem>
                  <SelectItem value="Canalización">Canalización</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="estadoVisita">Estado de la Visita</Label>
              <Select
                value={formData.estadoVisita}
                onValueChange={(value) => handleSelectChange("estadoVisita", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Programada">Programada</SelectItem>
                  <SelectItem value="En proceso">En proceso</SelectItem>
                  <SelectItem value="Completada">Completada</SelectItem>
                  <SelectItem value="Cancelada">Cancelada</SelectItem>
                  <SelectItem value="Reprogramada">Reprogramada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Fecha de Seguimiento</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP", { locale: es }) : <span>Seleccionar fecha</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-2">
            <Label htmlFor="responsableId">Responsable</Label>
            <Select
              value={formData.responsableId}
              onValueChange={(value) => handleSelectChange("responsableId", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar responsable" />
              </SelectTrigger>
              <SelectContent>
                {miembros.map((miembro) => (
                  <SelectItem key={miembro.id} value={miembro.id}>
                    {miembro.nombre} - {miembro.rol}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea
              id="observaciones"
              name="observaciones"
              value={formData.observaciones}
              onChange={handleChange}
              placeholder="Observaciones del seguimiento"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hallazgosRelevantes">Hallazgos Relevantes</Label>
            <Textarea
              id="hallazgosRelevantes"
              name="hallazgosRelevantes"
              value={formData.hallazgosRelevantes}
              onChange={handleChange}
              placeholder="Hallazgos relevantes encontrados"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="accionesRealizadas">Acciones Realizadas</Label>
            <Textarea
              id="accionesRealizadas"
              name="accionesRealizadas"
              value={formData.accionesRealizadas}
              onChange={handleChange}
              placeholder="Acciones realizadas durante el seguimiento"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="acuerdosEstablecidos">Acuerdos Establecidos</Label>
            <Textarea
              id="acuerdosEstablecidos"
              name="acuerdosEstablecidos"
              value={formData.acuerdosEstablecidos}
              onChange={handleChange}
              placeholder="Acuerdos establecidos con el afiliado"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label>Fecha Próximo Seguimiento</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn("w-full justify-start text-left font-normal", !nextDate && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {nextDate ? format(nextDate, "PPP", { locale: es }) : <span>Seleccionar fecha (opcional)</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={nextDate}
                  onSelect={setNextDate}
                  initialFocus
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
