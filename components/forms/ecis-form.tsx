"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2 } from "lucide-react"

interface ECISFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  equipo?: any
  isEditMode?: boolean
  onDelete?: () => void
}

export function ECISForm({ isOpen, onClose, onSubmit, equipo, isEditMode = false, onDelete }: ECISFormProps) {
  const [formData, setFormData] = useState({
    codigo: "",
    nombre: "",
    descripcion: "",
    zonaGeografica: "",
    municipios: "",
    capacidadDiaria: "8",
    horaInicioJornada: "08:00",
    horaFinJornada: "17:00",
    diasDisponibles: {
      lunes: true,
      martes: true,
      miercoles: true,
      jueves: true,
      viernes: true,
      sabado: false,
      domingo: false,
    },
    estado: "Activo",
  })

  // Cargar datos del equipo si estamos en modo edición
  useEffect(() => {
    if (isEditMode && equipo) {
      // Convertir los días disponibles de array a objeto
      const diasObj = {
        lunes: equipo.diasDisponibles.includes("Lunes"),
        martes: equipo.diasDisponibles.includes("Martes"),
        miercoles: equipo.diasDisponibles.includes("Miércoles"),
        jueves: equipo.diasDisponibles.includes("Jueves"),
        viernes: equipo.diasDisponibles.includes("Viernes"),
        sabado: equipo.diasDisponibles.includes("Sábado"),
        domingo: equipo.diasDisponibles.includes("Domingo"),
      }

      setFormData({
        codigo: equipo.codigo || "",
        nombre: equipo.nombre || "",
        descripcion: equipo.descripcion || "",
        zonaGeografica: equipo.zonaGeografica || "",
        municipios: equipo.municipios ? equipo.municipios.join(", ") : "",
        capacidadDiaria: equipo.capacidadDiaria?.toString() || "8",
        horaInicioJornada: equipo.horaInicioJornada || "08:00",
        horaFinJornada: equipo.horaFinJornada || "17:00",
        diasDisponibles: diasObj,
        estado: equipo.estado || "Activo",
      })
    }
  }, [isEditMode, equipo])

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
      diasDisponibles: {
        ...prev.diasDisponibles,
        [day]: checked,
      },
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Convertir los días disponibles a un array
    const diasDisponiblesArray = Object.entries(formData.diasDisponibles)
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

    // Convertir municipios de string a array
    const municipiosArray = formData.municipios.split(",").map((m) => m.trim())

    const dataToSubmit = {
      ...formData,
      capacidadDiaria: Number.parseInt(formData.capacidadDiaria),
      diasDisponibles: diasDisponiblesArray,
      municipios: municipiosArray,
      id: isEditMode && equipo ? equipo.id : `ecis-${Date.now()}`,
    }

    onSubmit(dataToSubmit)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Editar Equipo ECIS" : "Nuevo Equipo ECIS"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="codigo">Código</Label>
              <Input
                id="codigo"
                name="codigo"
                value={formData.codigo}
                onChange={handleChange}
                placeholder="ECIS-XXX"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre</Label>
              <Input
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Nombre del equipo"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Descripción del equipo"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="zonaGeografica">Zona Geográfica</Label>
              <Select
                value={formData.zonaGeografica}
                onValueChange={(value) => handleSelectChange("zonaGeografica", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar zona" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Norte">Norte</SelectItem>
                  <SelectItem value="Sur">Sur</SelectItem>
                  <SelectItem value="Oriente">Oriente</SelectItem>
                  <SelectItem value="Occidente">Occidente</SelectItem>
                  <SelectItem value="Centro">Centro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="municipios">Municipios</Label>
              <Input
                id="municipios"
                name="municipios"
                value={formData.municipios}
                onChange={handleChange}
                placeholder="Medellín, Bello, etc. (separados por comas)"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacidadDiaria">Capacidad Diaria</Label>
              <Input
                id="capacidadDiaria"
                name="capacidadDiaria"
                type="number"
                min="1"
                value={formData.capacidadDiaria}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horaInicioJornada">Hora Inicio</Label>
              <Input
                id="horaInicioJornada"
                name="horaInicioJornada"
                type="time"
                value={formData.horaInicioJornada}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horaFinJornada">Hora Fin</Label>
              <Input
                id="horaFinJornada"
                name="horaFinJornada"
                type="time"
                value={formData.horaFinJornada}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Días Disponibles</Label>
            <div className="grid grid-cols-4 gap-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="lunes"
                  checked={formData.diasDisponibles.lunes}
                  onCheckedChange={(checked) => handleCheckboxChange("lunes", checked as boolean)}
                />
                <Label htmlFor="lunes" className="font-normal">
                  Lunes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="martes"
                  checked={formData.diasDisponibles.martes}
                  onCheckedChange={(checked) => handleCheckboxChange("martes", checked as boolean)}
                />
                <Label htmlFor="martes" className="font-normal">
                  Martes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="miercoles"
                  checked={formData.diasDisponibles.miercoles}
                  onCheckedChange={(checked) => handleCheckboxChange("miercoles", checked as boolean)}
                />
                <Label htmlFor="miercoles" className="font-normal">
                  Miércoles
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="jueves"
                  checked={formData.diasDisponibles.jueves}
                  onCheckedChange={(checked) => handleCheckboxChange("jueves", checked as boolean)}
                />
                <Label htmlFor="jueves" className="font-normal">
                  Jueves
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="viernes"
                  checked={formData.diasDisponibles.viernes}
                  onCheckedChange={(checked) => handleCheckboxChange("viernes", checked as boolean)}
                />
                <Label htmlFor="viernes" className="font-normal">
                  Viernes
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="sabado"
                  checked={formData.diasDisponibles.sabado}
                  onCheckedChange={(checked) => handleCheckboxChange("sabado", checked as boolean)}
                />
                <Label htmlFor="sabado" className="font-normal">
                  Sábado
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="domingo"
                  checked={formData.diasDisponibles.domingo}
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
