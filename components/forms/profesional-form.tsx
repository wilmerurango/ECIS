"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2 } from "lucide-react"
import { getEquiposECIS } from "@/lib/ecis-data"

interface ProfesionalFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  profesional?: any
  isEditMode?: boolean
  onDelete?: () => void
}

export function ProfesionalForm({
  isOpen,
  onClose,
  onSubmit,
  profesional,
  isEditMode = false,
  onDelete,
}: ProfesionalFormProps) {
  const equiposECIS = getEquiposECIS()

  const [formData, setFormData] = useState({
    id: "",
    nombre: "",
    apellido: "",
    documento: "",
    especialidad: "",
    equipoECIS: "",
    email: "",
    telefono: "",
    disponibilidad: {
      lunes: true,
      martes: true,
      miercoles: true,
      jueves: true,
      viernes: true,
      sabado: false,
      domingo: false,
    },
    horaInicio: "08:00",
    horaFin: "17:00",
    estado: "Activo",
  })

  // Cargar datos del profesional si estamos en modo edición
  useEffect(() => {
    if (isEditMode && profesional) {
      // Convertir los días disponibles de array a objeto
      const diasObj = {
        lunes: profesional.disponibilidad?.includes("Lunes") || true,
        martes: profesional.disponibilidad?.includes("Martes") || true,
        miercoles: profesional.disponibilidad?.includes("Miércoles") || true,
        jueves: profesional.disponibilidad?.includes("Jueves") || true,
        viernes: profesional.disponibilidad?.includes("Viernes") || true,
        sabado: profesional.disponibilidad?.includes("Sábado") || false,
        domingo: profesional.disponibilidad?.includes("Domingo") || false,
      }

      setFormData({
        id: profesional.id || "",
        nombre: profesional.nombre || "",
        apellido: profesional.apellido || "",
        documento: profesional.documento || "",
        especialidad: profesional.especialidad || "",
        equipoECIS: profesional.equipoECIS || "",
        email: profesional.email || "",
        telefono: profesional.telefono || "",
        disponibilidad: diasObj,
        horaInicio: profesional.horaInicio || "08:00",
        horaFin: profesional.horaFin || "17:00",
        estado: profesional.estado || "Activo",
      })
    }
  }, [isEditMode, profesional])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (day: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      disponibilidad: {
        ...prev.disponibilidad,
        [day]: checked,
      },
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Convertir los días disponibles a un array
    const disponibilidadArray = Object.entries(formData.disponibilidad)
      .filter(([_, isChecked]) => isChecked)
      .map(([day]) => {
        const dayMap: Record<string, string> = {
          lunes: "Lunes",
          martes: "Martes",
          miercoles: "Miércoles",
          jueves: "Jueves",
          viernes: "Viernes",
          sabado: "Sábado",
          domingo: "Domingo",
        }
        return dayMap[day]
      })

    const dataToSubmit = {
      ...formData,
      disponibilidad: disponibilidadArray,
      id: isEditMode && profesional ? profesional.id : `prof-${Date.now()}`,
      nombreCompleto: `${formData.nombre} ${formData.apellido}`,
    }

    onSubmit(dataToSubmit)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Editar Profesional" : "Nuevo Profesional"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre</Label>
              <Input
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Nombre"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellido">Apellido</Label>
              <Input
                id="apellido"
                name="apellido"
                value={formData.apellido}
                onChange={handleChange}
                placeholder="Apellido"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="documento">Documento</Label>
              <Input
                id="documento"
                name="documento"
                value={formData.documento}
                onChange={handleChange}
                placeholder="Número de documento"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="especialidad">Especialidad</Label>
              <Select
                value={formData.especialidad}
                onValueChange={(value) => handleSelectChange("especialidad", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar especialidad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Médico">Médico</SelectItem>
                  <SelectItem value="Enfermero">Enfermero</SelectItem>
                  <SelectItem value="Psicólogo">Psicólogo</SelectItem>
                  <SelectItem value="Trabajador Social">Trabajador Social</SelectItem>
                  <SelectItem value="Nutricionista">Nutricionista</SelectItem>
                  <SelectItem value="Fisioterapeuta">Fisioterapeuta</SelectItem>
                  <SelectItem value="Terapeuta Ocupacional">Terapeuta Ocupacional</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="equipoECIS">Equipo ECIS</Label>
            <Select value={formData.equipoECIS} onValueChange={(value) => handleSelectChange("equipoECIS", value)}>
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="correo@ejemplo.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="Teléfono de contacto"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="horaInicio">Hora Inicio</Label>
              <Input
                id="horaInicio"
                name="horaInicio"
                type="time"
                value={formData.horaInicio}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horaFin">Hora Fin</Label>
              <Input id="horaFin" name="horaFin" type="time" value={formData.horaFin} onChange={handleChange} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Días Disponibles</Label>
            <div className="grid grid-cols-4 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="lunes"
                  checked={formData.disponibilidad.lunes}
                  onCheckedChange={(checked) => handleCheckboxChange("lunes", checked as boolean)}
                />
                <Label htmlFor="lunes" className="font-normal">
                  Lunes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="martes"
                  checked={formData.disponibilidad.martes}
                  onCheckedChange={(checked) => handleCheckboxChange("martes", checked as boolean)}
                />
                <Label htmlFor="martes" className="font-normal">
                  Martes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="miercoles"
                  checked={formData.disponibilidad.miercoles}
                  onCheckedChange={(checked) => handleCheckboxChange("miercoles", checked as boolean)}
                />
                <Label htmlFor="miercoles" className="font-normal">
                  Miércoles
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="jueves"
                  checked={formData.disponibilidad.jueves}
                  onCheckedChange={(checked) => handleCheckboxChange("jueves", checked as boolean)}
                />
                <Label htmlFor="jueves" className="font-normal">
                  Jueves
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="viernes"
                  checked={formData.disponibilidad.viernes}
                  onCheckedChange={(checked) => handleCheckboxChange("viernes", checked as boolean)}
                />
                <Label htmlFor="viernes" className="font-normal">
                  Viernes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sabado"
                  checked={formData.disponibilidad.sabado}
                  onCheckedChange={(checked) => handleCheckboxChange("sabado", checked as boolean)}
                />
                <Label htmlFor="sabado" className="font-normal">
                  Sábado
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="domingo"
                  checked={formData.disponibilidad.domingo}
                  onCheckedChange={(checked) => handleCheckboxChange("domingo", checked as boolean)}
                />
                <Label htmlFor="domingo" className="font-normal">
                  Domingo
                </Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estado">Estado</Label>
            <Select value={formData.estado} onValueChange={(value) => handleSelectChange("estado", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Activo">Activo</SelectItem>
                <SelectItem value="Inactivo">Inactivo</SelectItem>
                <SelectItem value="Vacaciones">Vacaciones</SelectItem>
                <SelectItem value="Licencia">Licencia</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter className="flex justify-between items-center pt-4">
            <div>
              {isEditMode && onDelete && (
                <Button type="button" variant="destructive" onClick={onDelete}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button type="submit">{isEditMode ? "Actualizar" : "Guardar"}</Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
