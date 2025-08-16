"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DashboardHeader from "@/components/dashboard-header"
import { ChevronLeft, Save, AlertTriangle, AlertCircle, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  opcionesDispersion,
  opcionesNumeroAfiliados,
  opcionesZonaViolencia,
  opcionesAccesoServicios,
  opcionesAccesoTransporte,
  opcionesConectividad,
  opcionesEventosInteres,
  opcionesPoblacionEventos,
  opcionesPoblacionAltoCosto,
  opcionesDisponibilidadRed,
  opcionesCoberturas,
  opcionesConcurrencia,
  opcionesCondicionFamilia,
  calcularNivelRiesgoTerritorio,
} from "@/lib/prioritization-data"

export default function NewPrioritizationPage() {
  const [activeTab, setActiveTab] = useState("territory")
  const [formData, setFormData] = useState({
    // Datos del afiliado
    tipoIdentificacion: "",
    numeroIdentificacion: "",
    primerNombre: "",
    segundoNombre: "",
    primerApellido: "",
    segundoApellido: "",
    tipoUsuario: "",
    codigoFamilia: "",
    edad: "",
    cicloVida: "",
    telefonoContacto: "",
    correoElectronico: "",
    direccionResidencia: "",
    barrio: "",
    municipio: "",

    // Criterios de territorio
    dispersion: "",
    numeroAfiliados: "",
    zonaViolencia: "",
    accesoServicios: "",
    accesoTransporte: "",
    conectividad: "",
    eventosInteres: "",
    poblacionEventos: "",
    poblacionAltoCosto: "",
    disponibilidadRed: "",
    coberturas: "",
    concurrencia: "",

    // Criterios de familia
    condicionFamilia: "",
  })

  // Calcular calificaciones y nivel de riesgo
  const calcularCalificacionDispersion = () => {
    const opcion = opcionesDispersion.find((o) => o.descripcion === formData.dispersion)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionNumeroAfiliados = () => {
    const opcion = opcionesNumeroAfiliados.find((o) => o.descripcion === formData.numeroAfiliados)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionZonaViolencia = () => {
    const opcion = opcionesZonaViolencia.find((o) => o.descripcion === formData.zonaViolencia)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionAccesoServicios = () => {
    const opcion = opcionesAccesoServicios.find((o) => o.descripcion === formData.accesoServicios)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionAccesoTransporte = () => {
    const opcion = opcionesAccesoTransporte.find((o) => o.descripcion === formData.accesoTransporte)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionConectividad = () => {
    const opcion = opcionesConectividad.find((o) => o.descripcion === formData.conectividad)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionEventosInteres = () => {
    const opcion = opcionesEventosInteres.find((o) => o.descripcion === formData.eventosInteres)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionPoblacionEventos = () => {
    const opcion = opcionesPoblacionEventos.find((o) => o.descripcion === formData.poblacionEventos)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionPoblacionAltoCosto = () => {
    const opcion = opcionesPoblacionAltoCosto.find((o) => o.descripcion === formData.poblacionAltoCosto)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionDisponibilidadRed = () => {
    const opcion = opcionesDisponibilidadRed.find((o) => o.descripcion === formData.disponibilidadRed)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionCoberturas = () => {
    const opcion = opcionesCoberturas.find((o) => o.descripcion === formData.coberturas)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionConcurrencia = () => {
    const opcion = opcionesConcurrencia.find((o) => o.descripcion === formData.concurrencia)
    return opcion ? opcion.calificacion : 0
  }

  const calcularCalificacionCondicionFamilia = () => {
    const opcion = opcionesCondicionFamilia.find((o) => o.descripcion === formData.condicionFamilia)
    return opcion ? opcion.calificacion : 0
  }

  const calcularTotalCalificacionTerritorio = () => {
    return (
      calcularCalificacionDispersion() +
      calcularCalificacionNumeroAfiliados() +
      calcularCalificacionZonaViolencia() +
      calcularCalificacionAccesoServicios() +
      calcularCalificacionAccesoTransporte() +
      calcularCalificacionConectividad() +
      calcularCalificacionEventosInteres() +
      calcularCalificacionPoblacionEventos() +
      calcularCalificacionPoblacionAltoCosto() +
      calcularCalificacionDisponibilidadRed() +
      calcularCalificacionCoberturas() +
      calcularCalificacionConcurrencia()
    )
  }

  const totalCalificacionTerritorio = calcularTotalCalificacionTerritorio()
  const nivelRiesgoTerritorio = calcularNivelRiesgoTerritorio(totalCalificacionTerritorio)
  const calificacionCondicionFamilia = calcularCalificacionCondicionFamilia()

  // Determinar prioridad final
  const determinarPrioridadFinal = () => {
    if (nivelRiesgoTerritorio === "ALTA" || calificacionCondicionFamilia >= 5) {
      return "ALTA"
    } else if (nivelRiesgoTerritorio === "MEDIA" || calificacionCondicionFamilia >= 3) {
      return "MEDIA"
    } else {
      return "BAJA"
    }
  }

  const prioridadFinal = determinarPrioridadFinal()

  // Calcular progreso del formulario
  const calcularProgresoFormulario = () => {
    const camposObligatorios = [
      "tipoIdentificacion",
      "numeroIdentificacion",
      "primerNombre",
      "primerApellido",
      "municipio",
      "dispersion",
      "numeroAfiliados",
      "zonaViolencia",
      "accesoServicios",
      "accesoTransporte",
      "conectividad",
      "eventosInteres",
      "poblacionEventos",
      "poblacionAltoCosto",
      "disponibilidadRed",
      "coberturas",
      "concurrencia",
      "condicionFamilia",
    ]

    const camposCompletados = camposObligatorios.filter((campo) => formData[campo as keyof typeof formData]).length
    return (camposCompletados / camposObligatorios.length) * 100
  }

  const progresoFormulario = calcularProgresoFormulario()

  // Manejar cambios en el formulario
  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Manejar envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Formulario enviado:", formData)
    // Aquí iría la lógica para guardar los datos
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/prioritization">
                  <ChevronLeft className="h-4 w-4" />
                  <span>Volver</span>
                </Link>
              </Button>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Nueva Evaluación de Priorización</h1>
            <p className="text-muted-foreground">Complete los criterios para evaluar la priorización del paciente.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <div className="text-sm font-medium">Progreso del formulario</div>
              <Progress value={progresoFormulario} className="w-[200px]" />
            </div>
            <Button onClick={handleSubmit}>
              <Save className="mr-2 h-4 w-4" />
              Guardar Evaluación
            </Button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="territory" className="mb-8" onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-3 w-full md:w-[600px]">
              <TabsTrigger value="patient">Datos del Paciente</TabsTrigger>
              <TabsTrigger value="territory">Criterios de Territorio</TabsTrigger>
              <TabsTrigger value="family">Criterios de Familia</TabsTrigger>
            </TabsList>

            <TabsContent value="patient" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información del Paciente</CardTitle>
                  <CardDescription>
                    Ingrese los datos básicos del paciente para la evaluación de priorización.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="tipoIdentificacion">Tipo de Identificación</Label>
                      <Select
                        value={formData.tipoIdentificacion}
                        onValueChange={(value) => handleChange("tipoIdentificacion", value)}
                      >
                        <SelectTrigger id="tipoIdentificacion">
                          <SelectValue placeholder="Seleccione tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                          <SelectItem value="TI">Tarjeta de Identidad</SelectItem>
                          <SelectItem value="RC">Registro Civil</SelectItem>
                          <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numeroIdentificacion">Número de Identificación</Label>
                      <Input
                        id="numeroIdentificacion"
                        value={formData.numeroIdentificacion}
                        onChange={(e) => handleChange("numeroIdentificacion", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="primerNombre">Primer Nombre</Label>
                      <Input
                        id="primerNombre"
                        value={formData.primerNombre}
                        onChange={(e) => handleChange("primerNombre", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="segundoNombre">Segundo Nombre</Label>
                      <Input
                        id="segundoNombre"
                        value={formData.segundoNombre}
                        onChange={(e) => handleChange("segundoNombre", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="primerApellido">Primer Apellido</Label>
                      <Input
                        id="primerApellido"
                        value={formData.primerApellido}
                        onChange={(e) => handleChange("primerApellido", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="segundoApellido">Segundo Apellido</Label>
                      <Input
                        id="segundoApellido"
                        value={formData.segundoApellido}
                        onChange={(e) => handleChange("segundoApellido", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tipoUsuario">Tipo de Usuario</Label>
                      <Select
                        value={formData.tipoUsuario}
                        onValueChange={(value) => handleChange("tipoUsuario", value)}
                      >
                        <SelectTrigger id="tipoUsuario">
                          <SelectValue placeholder="Seleccione tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Cotizante">Cotizante</SelectItem>
                          <SelectItem value="Beneficiario">Beneficiario</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="codigoFamilia">Código de Familia</Label>
                      <Input
                        id="codigoFamilia"
                        value={formData.codigoFamilia}
                        onChange={(e) => handleChange("codigoFamilia", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edad">Edad</Label>
                      <Input
                        id="edad"
                        type="number"
                        value={formData.edad}
                        onChange={(e) => handleChange("edad", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cicloVida">Ciclo de Vida</Label>
                      <Select value={formData.cicloVida} onValueChange={(value) => handleChange("cicloVida", value)}>
                        <SelectTrigger id="cicloVida">
                          <SelectValue placeholder="Seleccione ciclo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Primera infancia">Primera infancia</SelectItem>
                          <SelectItem value="Infancia">Infancia</SelectItem>
                          <SelectItem value="Niñez">Niñez</SelectItem>
                          <SelectItem value="Adolescencia">Adolescencia</SelectItem>
                          <SelectItem value="Juventud">Juventud</SelectItem>
                          <SelectItem value="Adultez">Adultez</SelectItem>
                          <SelectItem value="Vejez">Vejez</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telefonoContacto">Teléfono de Contacto</Label>
                      <Input
                        id="telefonoContacto"
                        value={formData.telefonoContacto}
                        onChange={(e) => handleChange("telefonoContacto", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="correoElectronico">Correo Electrónico</Label>
                      <Input
                        id="correoElectronico"
                        type="email"
                        value={formData.correoElectronico}
                        onChange={(e) => handleChange("correoElectronico", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="direccionResidencia">Dirección de Residencia</Label>
                      <Input
                        id="direccionResidencia"
                        value={formData.direccionResidencia}
                        onChange={(e) => handleChange("direccionResidencia", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="barrio">Barrio, Vereda, Corregimiento</Label>
                      <Input
                        id="barrio"
                        value={formData.barrio}
                        onChange={(e) => handleChange("barrio", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="municipio">Municipio</Label>
                      <Input
                        id="municipio"
                        value={formData.municipio}
                        onChange={(e) => handleChange("municipio", e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" type="button">
                    Cancelar
                  </Button>
                  <Button type="button" onClick={() => setActiveTab("territory")}>
                    Continuar
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="territory" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Criterios de Priorización de Territorio</CardTitle>
                  <CardDescription>
                    Evalúe los criterios relacionados con el territorio donde reside el paciente.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="dispersion">Dispersión de la zona</Label>
                      <Select value={formData.dispersion} onValueChange={(value) => handleChange("dispersion", value)}>
                        <SelectTrigger id="dispersion">
                          <SelectValue placeholder="Seleccione opción" />
                        </SelectTrigger>
                        <SelectContent>
                          {opcionesDispersion.map((opcion, index) => (
                            <SelectItem key={index} value={opcion.descripcion}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numeroAfiliados">Número de afiliados</Label>
                      <Select
                        value={formData.numeroAfiliados}
                        onValueChange={(value) => handleChange("numeroAfiliados", value)}
                      >
                        <SelectTrigger id="numeroAfiliados">
                          <SelectValue placeholder="Seleccione opción" />
                        </SelectTrigger>
                        <SelectContent>
                          {opcionesNumeroAfiliados.map((opcion, index) => (
                            <SelectItem key={index} value={opcion.descripcion}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="zonaViolencia">Zona de violencia o conflicto armado</Label>
                      <RadioGroup
                        value={formData.zonaViolencia}
                        onValueChange={(value) => handleChange("zonaViolencia", value)}
                      >
                        {opcionesZonaViolencia.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`zonaViolencia-${index}`} />
                            <Label htmlFor={`zonaViolencia-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accesoServicios">Acceso a servicios públicos</Label>
                      <RadioGroup
                        value={formData.accesoServicios}
                        onValueChange={(value) => handleChange("accesoServicios", value)}
                      >
                        {opcionesAccesoServicios.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`accesoServicios-${index}`} />
                            <Label htmlFor={`accesoServicios-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accesoTransporte">Acceso a transporte</Label>
                      <RadioGroup
                        value={formData.accesoTransporte}
                        onValueChange={(value) => handleChange("accesoTransporte", value)}
                      >
                        {opcionesAccesoTransporte.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`accesoTransporte-${index}`} />
                            <Label htmlFor={`accesoTransporte-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="conectividad">Conectividad</Label>
                      <RadioGroup
                        value={formData.conectividad}
                        onValueChange={(value) => handleChange("conectividad", value)}
                      >
                        {opcionesConectividad.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`conectividad-${index}`} />
                            <Label htmlFor={`conectividad-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="eventosInteres">Eventos de interés público en salud</Label>
                      <RadioGroup
                        value={formData.eventosInteres}
                        onValueChange={(value) => handleChange("eventosInteres", value)}
                      >
                        {opcionesEventosInteres.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`eventosInteres-${index}`} />
                            <Label htmlFor={`eventosInteres-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="poblacionEventos">Población con eventos de seguimiento</Label>
                      <RadioGroup
                        value={formData.poblacionEventos}
                        onValueChange={(value) => handleChange("poblacionEventos", value)}
                      >
                        {opcionesPoblacionEventos.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`poblacionEventos-${index}`} />
                            <Label htmlFor={`poblacionEventos-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="poblacionAltoCosto">Población con enfermedades de alto costo</Label>
                      <RadioGroup
                        value={formData.poblacionAltoCosto}
                        onValueChange={(value) => handleChange("poblacionAltoCosto", value)}
                      >
                        {opcionesPoblacionAltoCosto.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`poblacionAltoCosto-${index}`} />
                            <Label htmlFor={`poblacionAltoCosto-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="disponibilidadRed">Disponibilidad de la red</Label>
                      <RadioGroup
                        value={formData.disponibilidadRed}
                        onValueChange={(value) => handleChange("disponibilidadRed", value)}
                      >
                        {opcionesDisponibilidadRed.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`disponibilidadRed-${index}`} />
                            <Label htmlFor={`disponibilidadRed-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="coberturas">Coberturas de las atenciones para la promoción de la salud</Label>
                      <RadioGroup
                        value={formData.coberturas}
                        onValueChange={(value) => handleChange("coberturas", value)}
                      >
                        {opcionesCoberturas.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`coberturas-${index}`} />
                            <Label htmlFor={`coberturas-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="concurrencia">
                        Concurrencia de otros programas sectoriales e intersectoriales
                      </Label>
                      <RadioGroup
                        value={formData.concurrencia}
                        onValueChange={(value) => handleChange("concurrencia", value)}
                      >
                        {opcionesConcurrencia.map((opcion, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <RadioGroupItem value={opcion.descripcion} id={`concurrencia-${index}`} />
                            <Label htmlFor={`concurrencia-${index}`}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="p-4 border rounded-md bg-slate-50">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">Resultado Territorio</h3>
                        <Badge
                          variant={
                            nivelRiesgoTerritorio === "ALTA"
                              ? "destructive"
                              : nivelRiesgoTerritorio === "MEDIA"
                                ? "default"
                                : "outline"
                          }
                          className={
                            nivelRiesgoTerritorio === "ALTA"
                              ? "bg-red-500"
                              : nivelRiesgoTerritorio === "MEDIA"
                                ? "bg-amber-500"
                                : "bg-green-500 text-white"
                          }
                        >
                          {nivelRiesgoTerritorio === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
                          {nivelRiesgoTerritorio === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {nivelRiesgoTerritorio === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {nivelRiesgoTerritorio}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Calificación total: <span className="font-medium">{totalCalificacionTerritorio}</span> puntos
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" type="button" onClick={() => setActiveTab("patient")}>
                    Anterior
                  </Button>
                  <Button type="button" onClick={() => setActiveTab("family")}>
                    Continuar
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            <TabsContent value="family" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Criterios de Priorización de Familia</CardTitle>
                  <CardDescription>Evalúe los criterios relacionados con la familia del paciente.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="condicionFamilia">Condición familia a intervenir</Label>
                      <Select
                        value={formData.condicionFamilia}
                        onValueChange={(value) => handleChange("condicionFamilia", value)}
                      >
                        <SelectTrigger id="condicionFamilia">
                          <SelectValue placeholder="Seleccione opción" />
                        </SelectTrigger>
                        <SelectContent>
                          {opcionesCondicionFamilia.map((opcion, index) => (
                            <SelectItem key={index} value={opcion.descripcion}>
                              {opcion.descripcion} - {opcion.nivelRiesgo} ({opcion.calificacion})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="p-4 border rounded-md bg-slate-50">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-medium text-lg">Resultado Final</h3>
                        <Badge
                          variant={
                            prioridadFinal === "ALTA"
                              ? "destructive"
                              : prioridadFinal === "MEDIA"
                                ? "default"
                                : "outline"
                          }
                          className={
                            prioridadFinal === "ALTA"
                              ? "bg-red-500"
                              : prioridadFinal === "MEDIA"
                                ? "bg-amber-500"
                                : "bg-green-500 text-white"
                          }
                        >
                          {prioridadFinal === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
                          {prioridadFinal === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {prioridadFinal === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {prioridadFinal}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium mb-2">Riesgo Territorio</h4>
                          <Badge
                            variant={
                              nivelRiesgoTerritorio === "ALTA"
                                ? "destructive"
                                : nivelRiesgoTerritorio === "MEDIA"
                                  ? "default"
                                  : "outline"
                            }
                            className={
                              nivelRiesgoTerritorio === "ALTA"
                                ? "bg-red-500"
                                : nivelRiesgoTerritorio === "MEDIA"
                                  ? "bg-amber-500"
                                  : "bg-green-500 text-white"
                            }
                          >
                            {nivelRiesgoTerritorio}
                          </Badge>
                          <div className="text-sm text-muted-foreground mt-1">
                            Calificación: {totalCalificacionTerritorio} puntos
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium mb-2">Condición Familia</h4>
                          <Badge
                            variant={
                              calificacionCondicionFamilia >= 5
                                ? "destructive"
                                : calificacionCondicionFamilia >= 3
                                  ? "default"
                                  : "outline"
                            }
                            className={
                              calificacionCondicionFamilia >= 5
                                ? "bg-red-500"
                                : calificacionCondicionFamilia >= 3
                                  ? "bg-amber-500"
                                  : "bg-green-500 text-white"
                            }
                          >
                            {calificacionCondicionFamilia >= 5
                              ? "ALTA"
                              : calificacionCondicionFamilia >= 3
                                ? "MEDIA"
                                : "BAJA"}
                          </Badge>
                          <div className="text-sm text-muted-foreground mt-1">
                            Calificación: {calificacionCondicionFamilia} puntos
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" type="button" onClick={() => setActiveTab("territory")}>
                    Anterior
                  </Button>
                  <Button type="submit">Guardar Evaluación</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </form>
      </main>
    </div>
  )
}
