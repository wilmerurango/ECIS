"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import DashboardHeader from "@/components/dashboard-header"
import { ChevronLeft, Download, Edit, AlertTriangle, AlertCircle, CheckCircle2, Save } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  mockDataPriorizacion,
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
} from "@/lib/prioritization-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PrioritizationDetailPage({ params }: { params: { id: string } }) {
  const [priorizacion, setPriorizacion] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [formChanged, setFormChanged] = useState(false)

  useEffect(() => {
    // Simulación de carga de datos
    const fetchData = () => {
      const data = mockDataPriorizacion.find((item) => item.id === params.id)
      setPriorizacion(data)
      setLoading(false)
    }

    fetchData()
  }, [params.id])

  // Función para actualizar un criterio
  const handleCriterioChange = (campo: string, valor: string) => {
    // Buscar el nivel de riesgo y calificación correspondiente al valor seleccionado
    let nivelRiesgo = ""
    let calificacion = 0
    let opciones: any[] = []

    switch (campo) {
      case "dispersion":
        opciones = opcionesDispersion
        break
      case "numeroAfiliados":
        opciones = opcionesNumeroAfiliados
        break
      case "zonaViolencia":
        opciones = opcionesZonaViolencia
        break
      case "accesoServicios":
        opciones = opcionesAccesoServicios
        break
      case "accesoTransporte":
        opciones = opcionesAccesoTransporte
        break
      case "conectividad":
        opciones = opcionesConectividad
        break
      case "eventosInteres":
        opciones = opcionesEventosInteres
        break
      case "poblacionEventos":
        opciones = opcionesPoblacionEventos
        break
      case "poblacionAltoCosto":
        opciones = opcionesPoblacionAltoCosto
        break
      case "disponibilidadRed":
        opciones = opcionesDisponibilidadRed
        break
      case "coberturas":
        opciones = opcionesCoberturas
        break
      case "concurrencia":
        opciones = opcionesConcurrencia
        break
    }

    const opcionSeleccionada = opciones.find((opcion) => opcion.descripcion === valor)
    if (opcionSeleccionada) {
      nivelRiesgo = opcionSeleccionada.nivelRiesgo
      calificacion = opcionSeleccionada.calificacion
    }

    // Actualizar el estado
    setPriorizacion((prev) => {
      const updated = {
        ...prev,
        [campo]: valor,
        [`nivelRiesgo${campo.charAt(0).toUpperCase() + campo.slice(1)}`]: nivelRiesgo,
        [`calificacion${campo.charAt(0).toUpperCase() + campo.slice(1)}`]: calificacion,
      }

      // Recalcular la calificación total
      const totalCalificacion =
        updated.calificacionDispersion +
        updated.calificacionNumeroAfiliados +
        updated.calificacionZonaViolencia +
        updated.calificacionAccesoServicios +
        updated.calificacionAccesoTransporte +
        updated.calificacionConectividad +
        updated.calificacionEventosInteres +
        updated.calificacionPoblacionEventos +
        updated.calificacionPoblacionAltoCosto +
        updated.calificacionDisponibilidadRed +
        updated.calificacionCoberturas +
        updated.calificacionConcurrencia

      // Determinar el nivel de riesgo total
      let nivelRiesgoTotal = "BAJA"
      if (totalCalificacion >= 30) {
        nivelRiesgoTotal = "ALTA"
      } else if (totalCalificacion >= 15) {
        nivelRiesgoTotal = "MEDIA"
      }

      return {
        ...updated,
        totalCalificacionTerritorio: totalCalificacion,
        totalNivelRiesgoTerritorio: nivelRiesgoTotal,
      }
    })

    setFormChanged(true)
  }

  // Función para guardar los cambios
  const handleSaveChanges = () => {
    // Aquí iría la lógica para guardar los cambios en la base de datos
    // Por ahora solo simulamos el guardado
    setTimeout(() => {
      setFormChanged(false)
      alert("Cambios guardados correctamente")
    }, 1000)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <DashboardHeader />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-full">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              <p className="mt-4 text-muted-foreground">Cargando información...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (!priorizacion) {
    return (
      <div className="flex min-h-screen flex-col">
        <DashboardHeader />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex justify-center items-center h-full">
            <div className="text-center">
              <h2 className="text-xl font-semibold">Evaluación no encontrada</h2>
              <p className="mt-2 text-muted-foreground">
                La evaluación de priorización solicitada no existe o ha sido eliminada.
              </p>
              <Button asChild className="mt-4">
                <Link href="/dashboard/prioritization">Volver a la lista</Link>
              </Button>
            </div>
          </div>
        </main>
      </div>
    )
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
            <h1 className="text-3xl font-bold tracking-tight">Detalle de Priorización</h1>
            <p className="text-muted-foreground">
              Información detallada de la evaluación de priorización del paciente.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar PDF
            </Button>
            <Button onClick={() => setIsEditing(!isEditing)}>
              <Edit className="mr-2 h-4 w-4" />
              {isEditing ? "Cancelar edición" : "Editar"}
            </Button>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold">
              {priorizacion.primerNombre} {priorizacion.segundoNombre} {priorizacion.primerApellido}{" "}
              {priorizacion.segundoApellido}
            </h2>
            <p className="text-muted-foreground">
              {priorizacion.tipoIdentificacion}: {priorizacion.numeroIdentificacion} | Código Familia:{" "}
              {priorizacion.codigoFamilia}
            </p>
          </div>
          <Badge
            variant={
              priorizacion.prioridadFinal === "ALTA"
                ? "destructive"
                : priorizacion.prioridadFinal === "MEDIA"
                  ? "default"
                  : "outline"
            }
            className={
              priorizacion.prioridadFinal === "ALTA"
                ? "bg-red-500"
                : priorizacion.prioridadFinal === "MEDIA"
                  ? "bg-amber-500"
                  : "bg-green-500 text-white"
            }
          >
            {priorizacion.prioridadFinal === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
            {priorizacion.prioridadFinal === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
            {priorizacion.prioridadFinal === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
            Prioridad {priorizacion.prioridadFinal}
          </Badge>
        </div>

        <Tabs defaultValue="summary" className="mb-8">
          <TabsList className="grid grid-cols-3 w-full md:w-[600px]">
            <TabsTrigger value="summary">Resumen</TabsTrigger>
            <TabsTrigger value="territory">Criterios de Territorio</TabsTrigger>
            <TabsTrigger value="family">Criterios de Familia</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información del Paciente</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="grid grid-cols-1 gap-4 text-sm">
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Tipo de Identificación:</dt>
                      <dd>{priorizacion.tipoIdentificacion}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Número de Identificación:</dt>
                      <dd>{priorizacion.numeroIdentificacion}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Nombre Completo:</dt>
                      <dd>
                        {priorizacion.primerNombre} {priorizacion.segundoNombre} {priorizacion.primerApellido}{" "}
                        {priorizacion.segundoApellido}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Tipo de Usuario:</dt>
                      <dd>{priorizacion.tipoUsuario}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Código de Familia:</dt>
                      <dd>{priorizacion.codigoFamilia}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Edad:</dt>
                      <dd>{priorizacion.edad} años</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Ciclo de Vida:</dt>
                      <dd>{priorizacion.cicloVida}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Teléfono de Contacto:</dt>
                      <dd>{priorizacion.telefonoContacto}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Correo Electrónico:</dt>
                      <dd>{priorizacion.correoElectronico || "No registrado"}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Dirección:</dt>
                      <dd>{priorizacion.direccionResidencia}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Barrio/Vereda:</dt>
                      <dd>{priorizacion.barrio || "No registrado"}</dd>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <dt className="font-medium text-muted-foreground">Municipio:</dt>
                      <dd>{priorizacion.municipio}</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Resultado de Priorización</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2">Prioridad Final</h3>
                    <Badge
                      variant={
                        priorizacion.prioridadFinal === "ALTA"
                          ? "destructive"
                          : priorizacion.prioridadFinal === "MEDIA"
                            ? "default"
                            : "outline"
                      }
                      className={
                        priorizacion.prioridadFinal === "ALTA"
                          ? "bg-red-500"
                          : priorizacion.prioridadFinal === "MEDIA"
                            ? "bg-amber-500"
                            : "bg-green-500 text-white"
                      }
                    >
                      {priorizacion.prioridadFinal === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
                      {priorizacion.prioridadFinal === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
                      {priorizacion.prioridadFinal === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                      {priorizacion.prioridadFinal}
                    </Badge>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2">Riesgo Territorio</h3>
                    <Badge
                      variant={
                        priorizacion.totalNivelRiesgoTerritorio === "ALTA"
                          ? "destructive"
                          : priorizacion.totalNivelRiesgoTerritorio === "MEDIA"
                            ? "default"
                            : "outline"
                      }
                      className={
                        priorizacion.totalNivelRiesgoTerritorio === "ALTA"
                          ? "bg-red-500"
                          : priorizacion.totalNivelRiesgoTerritorio === "MEDIA"
                            ? "bg-amber-500"
                            : "bg-green-500 text-white"
                      }
                    >
                      {priorizacion.totalNivelRiesgoTerritorio}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      Calificación: {priorizacion.totalCalificacionTerritorio} puntos
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Riesgo Familia</h3>
                    <Badge
                      variant={
                        priorizacion.nivelRiesgoCondicionFamilia === "ALTO"
                          ? "destructive"
                          : priorizacion.nivelRiesgoCondicionFamilia === "MEDIO"
                            ? "default"
                            : "outline"
                      }
                      className={
                        priorizacion.nivelRiesgoCondicionFamilia === "ALTO"
                          ? "bg-red-500"
                          : priorizacion.nivelRiesgoCondicionFamilia === "MEDIO"
                            ? "bg-amber-500"
                            : "bg-green-500 text-white"
                      }
                    >
                      {priorizacion.nivelRiesgoCondicionFamilia}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      Calificación: {priorizacion.calificacionCondicionFamilia} puntos
                    </p>
                    <p className="text-sm mt-2">{priorizacion.condicionFamilia}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="territory" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Criterios de Territorio</CardTitle>
                <CardDescription>
                  Evaluación de los criterios relacionados con el territorio donde reside el paciente.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[250px]">Elemento</TableHead>
                          <TableHead>Característica</TableHead>
                          <TableHead className="w-[150px]">Nivel de Riesgo</TableHead>
                          <TableHead className="w-[100px]">Calificación</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Dispersión de la zona</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.dispersion}
                              onValueChange={(value) => handleCriterioChange("dispersion", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesDispersion.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoDispersion}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionDispersion}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Número de afiliados</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.numeroAfiliados}
                              onValueChange={(value) => handleCriterioChange("numeroAfiliados", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesNumeroAfiliados.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoNumeroAfiliados}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionNumeroAfiliados}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Zona de violencia o conflicto armado</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.zonaViolencia}
                              onValueChange={(value) => handleCriterioChange("zonaViolencia", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesZonaViolencia.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoZonaViolencia}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionZonaViolencia}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Acceso a servicios públicos</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.accesoServicios}
                              onValueChange={(value) => handleCriterioChange("accesoServicios", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesAccesoServicios.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoAccesoServicios}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionAccesoServicios}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Acceso a transporte</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.accesoTransporte}
                              onValueChange={(value) => handleCriterioChange("accesoTransporte", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesAccesoTransporte.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoAccesoTransporte}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionAccesoTransporte}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Conectividad</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.conectividad}
                              onValueChange={(value) => handleCriterioChange("conectividad", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesConectividad.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoConectividad}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionConectividad}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Eventos de interés público en salud</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.eventosInteres}
                              onValueChange={(value) => handleCriterioChange("eventosInteres", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesEventosInteres.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoEventosInteres}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionEventosInteres}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Población con eventos de seguimiento</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.poblacionEventos}
                              onValueChange={(value) => handleCriterioChange("poblacionEventos", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesPoblacionEventos.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoPoblacionEventos}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionPoblacionEventos}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Población con enfermedades de alto costo</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.poblacionAltoCosto}
                              onValueChange={(value) => handleCriterioChange("poblacionAltoCosto", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesPoblacionAltoCosto.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoPoblacionAltoCosto}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionPoblacionAltoCosto}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">Disponibilidad de la red</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.disponibilidadRed}
                              onValueChange={(value) => handleCriterioChange("disponibilidadRed", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesDisponibilidadRed.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoDisponibilidadRed}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionDisponibilidadRed}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">
                            Coberturas de las atenciones para la promoción de la salud
                          </TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.coberturas}
                              onValueChange={(value) => handleCriterioChange("coberturas", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesCoberturas.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoCoberturas}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionCoberturas}</TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell className="font-medium">
                            Concurrencia de otros programas sectoriales e intersectoriales
                          </TableCell>
                          <TableCell>
                            <Select
                              defaultValue={priorizacion.concurrencia}
                              onValueChange={(value) => handleCriterioChange("concurrencia", value)}
                              disabled={!isEditing}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccione una opción" />
                              </SelectTrigger>
                              <SelectContent>
                                {opcionesConcurrencia.map((opcion) => (
                                  <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                    {opcion.descripcion}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{priorizacion.nivelRiesgoConcurrencia}</Badge>
                          </TableCell>
                          <TableCell className="text-center">{priorizacion.calificacionConcurrencia}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>

                  <div className="mt-8 p-4 border rounded-md bg-slate-50">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">Resultado Territorio</h3>
                      <Badge
                        variant={
                          priorizacion.totalNivelRiesgoTerritorio === "ALTA"
                            ? "destructive"
                            : priorizacion.totalNivelRiesgoTerritorio === "MEDIA"
                              ? "default"
                              : "outline"
                        }
                        className={
                          priorizacion.totalNivelRiesgoTerritorio === "ALTA"
                            ? "bg-red-500"
                            : priorizacion.totalNivelRiesgoTerritorio === "MEDIA"
                              ? "bg-amber-500"
                              : "bg-green-500 text-white"
                        }
                      >
                        {priorizacion.totalNivelRiesgoTerritorio === "ALTA" && (
                          <AlertTriangle className="h-3 w-3 mr-1" />
                        )}
                        {priorizacion.totalNivelRiesgoTerritorio === "MEDIA" && (
                          <AlertCircle className="h-3 w-3 mr-1" />
                        )}
                        {priorizacion.totalNivelRiesgoTerritorio === "BAJA" && (
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                        )}
                        {priorizacion.totalNivelRiesgoTerritorio}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Calificación total:{" "}
                      <span className="font-medium">{priorizacion.totalCalificacionTerritorio}</span> puntos
                    </div>
                    {isEditing && formChanged && (
                      <div className="mt-4">
                        <Button variant="outline" size="sm" onClick={handleSaveChanges}>
                          <Save className="h-4 w-4 mr-2" />
                          Guardar cambios
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="family" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Criterios de Familia</CardTitle>
                <CardDescription>Evaluación de los criterios relacionados con la familia del paciente.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h3 className="font-medium">Condición familia a intervenir</h3>
                  <p className="mt-2">{priorizacion.condicionFamilia}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted-foreground">Nivel de riesgo:</span>
                    <Badge variant="outline">{priorizacion.nivelRiesgoCondicionFamilia}</Badge>
                    <span className="text-xs text-muted-foreground">Calificación:</span>
                    <Badge variant="outline">{priorizacion.calificacionCondicionFamilia}</Badge>
                  </div>
                </div>

                <div className="p-4 border rounded-md bg-slate-50">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-medium text-lg">Resultado Final</h3>
                    <Badge
                      variant={
                        priorizacion.prioridadFinal === "ALTA"
                          ? "destructive"
                          : priorizacion.prioridadFinal === "MEDIA"
                            ? "default"
                            : "outline"
                      }
                      className={
                        priorizacion.prioridadFinal === "ALTA"
                          ? "bg-red-500"
                          : priorizacion.prioridadFinal === "MEDIA"
                            ? "bg-amber-500"
                            : "bg-green-500 text-white"
                      }
                    >
                      {priorizacion.prioridadFinal === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
                      {priorizacion.prioridadFinal === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
                      {priorizacion.prioridadFinal === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                      {priorizacion.prioridadFinal}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2">Riesgo Territorio</h4>
                      <Badge
                        variant={
                          priorizacion.totalNivelRiesgoTerritorio === "ALTA"
                            ? "destructive"
                            : priorizacion.totalNivelRiesgoTerritorio === "MEDIA"
                              ? "default"
                              : "outline"
                        }
                        className={
                          priorizacion.totalNivelRiesgoTerritorio === "ALTA"
                            ? "bg-red-500"
                            : priorizacion.totalNivelRiesgoTerritorio === "MEDIA"
                              ? "bg-amber-500"
                              : "bg-green-500 text-white"
                        }
                      >
                        {priorizacion.totalNivelRiesgoTerritorio}
                      </Badge>
                      <div className="text-sm text-muted-foreground mt-1">
                        Calificación: {priorizacion.totalCalificacionTerritorio} puntos
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">Condición Familia</h4>
                      <Badge
                        variant={
                          priorizacion.nivelRiesgoCondicionFamilia === "ALTO"
                            ? "destructive"
                            : priorizacion.nivelRiesgoCondicionFamilia === "MEDIO"
                              ? "default"
                              : "outline"
                        }
                        className={
                          priorizacion.nivelRiesgoCondicionFamilia === "ALTO"
                            ? "bg-red-500"
                            : priorizacion.nivelRiesgoCondicionFamilia === "MEDIO"
                              ? "bg-amber-500"
                              : "bg-green-500 text-white"
                        }
                      >
                        {priorizacion.nivelRiesgoCondicionFamilia}
                      </Badge>
                      <div className="text-sm text-muted-foreground mt-1">
                        Calificación: {priorizacion.calificacionCondicionFamilia} puntos
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
