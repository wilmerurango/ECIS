"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getEquiposECIS } from "@/lib/ecis-data"

interface RouteFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
}

export function RouteForm({ isOpen, onClose, onSubmit }: RouteFormProps) {
  const equiposECIS = getEquiposECIS()

  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    zonaGeografica: "",
    municipios: "",
    barrios: "",
    puntoInicio: "",
    puntoFin: "",
    distanciaEstimada: "0",
    tiempoEstimado: "0",
    equiposAsignados: "",
    estado: "Activa",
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

    // Convertir municipios y barrios de string a array
    const municipiosArray = formData.municipios.split(",").map((m) => m.trim())
    const barriosArray = formData.barrios.split(",").map((b) => b.trim())
    const equiposArray = formData.equiposAsignados ? [formData.equiposAsignados] : []

    const dataToSubmit = {
      ...formData,
      municipios: municipiosArray,
      barrios: barriosArray,
      equiposAsignados: equiposArray,
      distanciaEstimada: Number.parseFloat(formData.distanciaEstimada),
      tiempoEstimado: Number.parseInt(formData.tiempoEstimado),
    }

    onSubmit(dataToSubmit)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nueva Ruta</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre</Label>
            <Input
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Nombre de la ruta"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              placeholder="Descripción de la ruta"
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

          <div className="space-y-2">
            <Label htmlFor="barrios">Barrios/Veredas</Label>
            <Input
              id="barrios"
              name="barrios"
              value={formData.barrios}
              onChange={handleChange}
              placeholder="Popular, Santa Cruz, etc. (separados por comas)"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="puntoInicio">Punto de Inicio</Label>
              <Input
                id="puntoInicio"
                name="puntoInicio"
                value={formData.puntoInicio}
                onChange={handleChange}
                placeholder="Punto de inicio de la ruta"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="puntoFin">Punto de Fin</Label>
              <Input
                id="puntoFin"
                name="puntoFin"
                value={formData.puntoFin}
                onChange={handleChange}
                placeholder="Punto final de la ruta"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="distanciaEstimada">Distancia Estimada (km)</Label>
              <Input
                id="distanciaEstimada"
                name="distanciaEstimada"
                type="number"
                step="0.1"
                min="0"
                value={formData.distanciaEstimada}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tiempoEstimado">Tiempo Estimado (min)</Label>
              <Input
                id="tiempoEstimado"
                name="tiempoEstimado"
                type="number"
                min="0"
                value={formData.tiempoEstimado}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="equiposAsignados">Equipo ECIS Asignado</Label>
            <Select
              value={formData.equiposAsignados}
              onValueChange={(value) => handleSelectChange("equiposAsignados", value)}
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
            <Label htmlFor="estado">Estado</Label>
            <Select value={formData.estado} onValueChange={(value) => handleSelectChange("estado", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Activa">Activa</SelectItem>
                <SelectItem value="Inactiva">Inactiva</SelectItem>
              </SelectContent>
            </Select>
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
