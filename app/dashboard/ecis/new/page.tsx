"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Plus, ArrowLeft, Save } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"
import { getMiembrosEquipo } from "@/lib/ecis-data"

export default function NewECISPage() {
  const miembrosDisponibles = getMiembrosEquipo()
  const [selectedMiembros, setSelectedMiembros] = useState<string[]>([])
  const [diasSeleccionados, setDiasSeleccionados] = useState<string[]>([
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
  ])

  const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]

  const toggleMiembro = (id: string) => {
    if (selectedMiembros.includes(id)) {
      setSelectedMiembros(selectedMiembros.filter((m) => m !== id))
    } else {
      setSelectedMiembros([...selectedMiembros, id])
    }
  }

  const toggleDia = (dia: string) => {
    if (diasSeleccionados.includes(dia)) {
      setDiasSeleccionados(diasSeleccionados.filter((d) => d !== dia))
    } else {
      setDiasSeleccionados([...diasSeleccionados, dia])
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Nuevo Equipo ECIS</h1>
            <p className="text-muted-foreground">Crear un nuevo Equipo de Cuidado Integral en Salud</p>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard/ecis">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Información General</CardTitle>
              <CardDescription>Ingrese la información básica del equipo ECIS</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="codigo">Código del Equipo</Label>
                  <Input id="codigo" placeholder="Ej: ECIS-001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre del Equipo</Label>
                  <Input id="nombre" placeholder="Ej: Equipo Norte" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea id="descripcion" placeholder="Descripción del equipo y sus funciones" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="zona">Zona Geográfica</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione una zona" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="norte">Norte</SelectItem>
                      <SelectItem value="sur">Sur</SelectItem>
                      <SelectItem value="oriente">Oriente</SelectItem>
                      <SelectItem value="occidente">Occidente</SelectItem>
                      <SelectItem value="centro">Centro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estado">Estado</Label>
                  <Select defaultValue="activo">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="activo">Activo</SelectItem>
                      <SelectItem value="inactivo">Inactivo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Capacidad y Disponibilidad</CardTitle>
              <CardDescription>Configure la capacidad y disponibilidad del equipo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="capacidad">Capacidad Diaria (visitas)</Label>
                  <Input id="capacidad" type="number" min="1" defaultValue="8" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="horaInicio">Hora de Inicio</Label>
                  <Input id="horaInicio" type="time" defaultValue="08:00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="horaFin">Hora de Fin</Label>
                  <Input id="horaFin" type="time" defaultValue="17:00" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Días Disponibles</Label>
                <div className="flex flex-wrap gap-4 mt-2">
                  {diasSemana.map((dia) => (
                    <div key={dia} className="flex items-center space-x-2">
                      <Checkbox
                        id={`dia-${dia}`}
                        checked={diasSeleccionados.includes(dia)}
                        onCheckedChange={() => toggleDia(dia)}
                      />
                      <Label htmlFor={`dia-${dia}`}>{dia}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Miembros del Equipo</CardTitle>
                  <CardDescription>Seleccione los profesionales que conformarán el equipo</CardDescription>
                </div>
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Buscar profesionales..." className="pl-8" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Profesión</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Especialidad</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {miembrosDisponibles.map((miembro) => (
                    <TableRow key={miembro.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedMiembros.includes(miembro.id)}
                          onCheckedChange={() => toggleMiembro(miembro.id)}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{miembro.nombre}</TableCell>
                      <TableCell>{miembro.profesion}</TableCell>
                      <TableCell>{miembro.rol}</TableCell>
                      <TableCell>{miembro.especialidad || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <p className="text-sm text-muted-foreground">{selectedMiembros.length} miembros seleccionados</p>
              <Link href="/dashboard/ecis/miembros/new">
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Nuevo Miembro
                </Button>
              </Link>
            </CardFooter>
          </Card>

          <div className="flex justify-end gap-4 mt-6">
            <Link href="/dashboard/ecis">
              <Button variant="outline">Cancelar</Button>
            </Link>
            <Button>
              <Save className="mr-2 h-4 w-4" />
              Guardar Equipo
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
