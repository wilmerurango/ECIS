"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarIcon, ArrowLeft, Save, Clock } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"
import {
  getEquiposECIS,
  getRutas,
  calcularDisponibilidadEquipo,
  obtenerFranjasHorariasDisponibles,
} from "@/lib/ecis-data"

export default function NewVisitPage() {
  const equiposECIS = getEquiposECIS()
  const rutas = getRutas()

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [selectedEquipo, setSelectedEquipo] = useState<string>("")
  const [selectedRuta, setSelectedRuta] = useState<string>("")

  // Calcular disponibilidad del equipo seleccionado en la fecha seleccionada
  const disponibilidad = selectedEquipo && selectedDate ? calcularDisponibilidadEquipo(selectedEquipo, selectedDate) : 0

  // Obtener franjas horarias disponibles
  const franjasDisponibles =
    selectedEquipo && selectedDate ? obtenerFranjasHorariasDisponibles(selectedEquipo, selectedDate) : []

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Programar Nueva Visita</h1>
            <p className="text-muted-foreground">Agende una nueva visita a una familia</p>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard/scheduling">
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
              <CardTitle>Información del Afiliado</CardTitle>
              <CardDescription>Seleccione el afiliado para la visita</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="documento">Tipo y Número de Documento</Label>
                  <div className="flex gap-2">
                    <Select defaultValue="CC">
                      <SelectTrigger className="w-[100px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CC">CC</SelectItem>
                        <SelectItem value="TI">TI</SelectItem>
                        <SelectItem value="RC">RC</SelectItem>
                        <SelectItem value="CE">CE</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input id="documento" placeholder="Número de documento" className="flex-1" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="buscar">Buscar por Nombre</Label>
                  <Input id="buscar" placeholder="Nombre del afiliado" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre Completo</Label>
                  <Input id="nombre" placeholder="Nombre del afiliado" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="codigoFamilia">Código de Familia</Label>
                  <Input id="codigoFamilia" placeholder="Código de familia" disabled />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="direccion">Dirección</Label>
                  <Input id="direccion" placeholder="Dirección de residencia" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="barrio">Barrio/Vereda/Corregimiento</Label>
                  <Input id="barrio" placeholder="Barrio, vereda o corregimiento" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="municipio">Municipio</Label>
                  <Input id="municipio" placeholder="Municipio" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono de Contacto</Label>
                  <Input id="telefono" placeholder="Teléfono de contacto" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Información de la Visita</CardTitle>
              <CardDescription>Configure los detalles de la visita</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tipoVisita">Tipo de Visita</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione el tipo de visita" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primera">Primera visita</SelectItem>
                      <SelectItem value="seguimiento">Seguimiento</SelectItem>
                      <SelectItem value="urgente">Urgente</SelectItem>
                      <SelectItem value="control">Control</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="prioridad">Prioridad</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione la prioridad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alta">Alta</SelectItem>
                      <SelectItem value="media">Media</SelectItem>
                      <SelectItem value="baja">Baja</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones">Observaciones</Label>
                <Textarea id="observaciones" placeholder="Observaciones o instrucciones especiales para la visita" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Asignación de Equipo y Ruta</CardTitle>
              <CardDescription>Seleccione el equipo ECIS y la ruta para la visita</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="equipo">Equipo ECIS</Label>
                  <Select value={selectedEquipo} onValueChange={setSelectedEquipo}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un equipo" />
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
                  <Label htmlFor="ruta">Ruta</Label>
                  <Select value={selectedRuta} onValueChange={setSelectedRuta}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione una ruta" />
                    </SelectTrigger>
                    <SelectContent>
                      {rutas
                        .filter((ruta) => !selectedEquipo || ruta.equiposAsignados.includes(selectedEquipo))
                        .map((ruta) => (
                          <SelectItem key={ruta.id} value={ruta.id}>
                            {ruta.nombre}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Programación de Fecha y Hora</CardTitle>
              <CardDescription>Seleccione la fecha y hora para la visita</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label>Fecha de la Visita</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP", { locale: es }) : <span>Seleccione una fecha</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                    </PopoverContent>
                  </Popover>

                  {selectedEquipo && selectedDate && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Disponibilidad: {disponibilidad} visitas disponibles
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Horario</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {franjasDisponibles.length > 0 ? (
                      <RadioGroup defaultValue="default">
                        {franjasDisponibles.map((franja, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={`${franja.horaInicio}-${franja.horaFin}`} id={`hora-${index}`} />
                            <Label htmlFor={`hora-${index}`} className="flex items-center">
                              <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                              {franja.horaInicio} - {franja.horaFin}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        {selectedEquipo && selectedDate
                          ? "No hay horarios disponibles para la fecha seleccionada"
                          : "Seleccione un equipo y una fecha para ver los horarios disponibles"}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4 mt-6">
            <Link href="/dashboard/scheduling">
              <Button variant="outline">Cancelar</Button>
            </Link>
            <Button>
              <Save className="mr-2 h-4 w-4" />
              Programar Visita
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
