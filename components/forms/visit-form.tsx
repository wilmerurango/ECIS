"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { getEquiposECIS, getRutas, getAfiliadosPriorizados } from "@/lib/ecis-data"

interface VisitFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: any
}

export function VisitForm({ isOpen, onClose, onSubmit, initialData }: VisitFormProps) {
  const equiposECIS = getEquiposECIS()
  const rutas = getRutas()
  const afiliados = getAfiliadosPriorizados()

  const [date, setDate] = useState<Date | undefined>(new Date())
  const [formData, setFormData] = useState({
    afiliadoId: "",
    codigoFamilia: "",
    equipoECISId: "",
    rutaId: "",
    horaProgramadaInicio: "09:00",
    horaProgramadaFin: "10:00",
    tipoVisita: "Primera visita",
    prioridad: "Media",
    direccionVisita: "",
    barrioVeredaCorregimiento: "",
    municipio: "",
    observaciones: "",
  })

  // Inicializar el formulario con los datos iniciales si existen
  useEffect(() => {
    if (initialData) {
      setFormData((prev) => ({
        ...prev,
        ...initialData,
      }))
    }
  }, [initialData, isOpen])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Si se selecciona un afiliado, autocompletar algunos campos
    if (name === "afiliadoId") {
      const afiliado = afiliados.find((a) => a.id === value)
      if (afiliado) {
        setFormData((prev) => ({
          ...prev,
          codigoFamilia: afiliado.codigoFamilia,
          direccionVisita: afiliado.direccionResidencia,
          barrioVeredaCorregimiento: afiliado.barrioVeredaCorregimiento,
          municipio: afiliado.municipio,
          prioridad: afiliado.prioridad,
        }))
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!date) {
      alert("Por favor seleccione una fecha para la visita")
      return
    }

    const dataToSubmit = {
      ...formData,
      fechaProgramada: date,
    }

    onSubmit(dataToSubmit)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? "Programar Visita" : "Nueva Visita"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="afiliadoId">Afiliado</Label>
            <Select
              value={formData.afiliadoId}
              onValueChange={(value) => handleSelectChange("afiliadoId", value)}
              disabled={!!initialData}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar afiliado" />
              </SelectTrigger>
              <SelectContent>
                {afiliados.map((afiliado) => (
                  <SelectItem key={afiliado.id} value={afiliado.id}>
                    {afiliado.primerNombre} {afiliado.primerApellido} - {afiliado.numeroDocumento}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="codigoFamilia">Código Familia</Label>
              <Input
                id="codigoFamilia"
                name="codigoFamilia"
                value={formData.codigoFamilia}
                onChange={handleChange}
                placeholder="Código de familia"
                readOnly
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="prioridad">Prioridad</Label>
              <Select value={formData.prioridad} onValueChange={(value) => handleSelectChange("prioridad", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar prioridad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Alta">Alta</SelectItem>
                  <SelectItem value="Media">Media</SelectItem>
                  <SelectItem value="Baja">Baja</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="equipoECISId">Equipo ECIS</Label>
              <Select
                value={formData.equipoECISId}
                onValueChange={(value) => handleSelectChange("equipoECISId", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar equipo" />
                </SelectTrigger>
                <SelectContent>
                  {equiposECIS.map((equipo) => (
                    <SelectItem key={equipo.id} value={equipo.id}>
                      {equipo.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rutaId">Ruta</Label>
              <Select value={formData.rutaId} onValueChange={(value) => handleSelectChange("rutaId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar ruta" />
                </SelectTrigger>
                <SelectContent>
                  {rutas.map((ruta) => (
                    <SelectItem key={ruta.id} value={ruta.id}>
                      {ruta.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Fecha Programada</Label>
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="horaProgramadaInicio">Hora Inicio</Label>
              <Input
                id="horaProgramadaInicio"
                name="horaProgramadaInicio"
                type="time"
                value={formData.horaProgramadaInicio}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horaProgramadaFin">Hora Fin</Label>
              <Input
                id="horaProgramadaFin"
                name="horaProgramadaFin"
                type="time"
                value={formData.horaProgramadaFin}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipoVisita">Tipo de Visita</Label>
            <Select value={formData.tipoVisita} onValueChange={(value) => handleSelectChange("tipoVisita", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Primera visita">Primera visita</SelectItem>
                <SelectItem value="Seguimiento">Seguimiento</SelectItem>
                <SelectItem value="Urgente">Urgente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="direccionVisita">Dirección</Label>
            <Input
              id="direccionVisita"
              name="direccionVisita"
              value={formData.direccionVisita}
              onChange={handleChange}
              placeholder="Dirección de la visita"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="barrioVeredaCorregimiento">Barrio/Vereda/Corregimiento</Label>
              <Input
                id="barrioVeredaCorregimiento"
                name="barrioVeredaCorregimiento"
                value={formData.barrioVeredaCorregimiento}
                onChange={handleChange}
                placeholder="Barrio, vereda o corregimiento"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="municipio">Municipio</Label>
              <Input
                id="municipio"
                name="municipio"
                value={formData.municipio}
                onChange={handleChange}
                placeholder="Municipio"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea
              id="observaciones"
              name="observaciones"
              value={formData.observaciones}
              onChange={handleChange}
              placeholder="Observaciones adicionales"
              rows={3}
            />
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
