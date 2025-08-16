"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Download,
  Calendar,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
  BarChart2,
  PieChart,
  LineChart,
  FileText,
} from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import { useState } from "react"

export default function CuadroMandoPage() {
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState("ultimo-mes")
  const [equipoSeleccionado, setEquipoSeleccionado] = useState("todos")

  // Datos de ejemplo para indicadores
  const indicadores = [
    {
      id: "indicador-001",
      nombre: "Cobertura de Visitas",
      valorActual: 85.3,
      meta: 90,
      cumplimiento: 94.8,
      tendencia: "ascendente",
      historico: [78.5, 80.2, 82.1, 83.7, 85.3],
    },
    {
      id: "indicador-002",
      nombre: "Efectividad de Canalizaciones",
      valorActual: 75.8,
      meta: 80,
      cumplimiento: 94.8,
      tendencia: "estable",
      historico: [72.3, 74.1, 73.8, 74.5, 75.8],
    },
    {
      id: "indicador-003",
      nombre: "Tiempo Promedio de Visita",
      valorActual: 62,
      meta: 60,
      cumplimiento: 96.8,
      tendencia: "descendente",
      historico: [68, 66, 65, 63, 62],
    },
    {
      id: "indicador-004",
      nombre: "Satisfacción de Usuarios",
      valorActual: 87.5,
      meta: 85,
      cumplimiento: 102.9,
      tendencia: "ascendente",
      historico: [84.2, 85.7, 86.3, 87.1, 87.5],
    },
  ]

  // Datos de ejemplo para equipos ECIS
  const equiposECIS = [
    {
      id: "ecis-001",
      nombre: "Equipo Norte",
      visitasProgramadas: 45,
      visitasRealizadas: 42,
      porcentajeCumplimiento: 93.3,
      tiempoPromedio: 58,
      canalizacionesRealizadas: 28,
      efectividadCanalizaciones: 82.1,
    },
    {
      id: "ecis-002",
      nombre: "Equipo Sur",
      visitasProgramadas: 38,
      visitasRealizadas: 35,
      porcentajeCumplimiento: 92.1,
      tiempoPromedio: 63,
      canalizacionesRealizadas: 22,
      efectividadCanalizaciones: 77.3,
    },
    {
      id: "ecis-003",
      nombre: "Equipo Oriente",
      visitasProgramadas: 42,
      visitasRealizadas: 38,
      porcentajeCumplimiento: 90.5,
      tiempoPromedio: 65,
      canalizacionesRealizadas: 25,
      efectividadCanalizaciones: 72.0,
    },
  ]

  // Función para renderizar el icono de tendencia
  const renderTendenciaIcon = (tendencia) => {
    switch (tendencia) {
      case "ascendente":
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case "descendente":
        return <TrendingDown className="h-4 w-4 text-red-600" />
      case "estable":
        return <ArrowUpRight className="h-4 w-4 text-amber-600" />
      default:
        return null
    }
  }

  // Función para renderizar el color de cumplimiento
  const getCumplimientoColor = (cumplimiento) => {
    if (cumplimiento >= 100) return "text-green-600"
    if (cumplimiento >= 90) return "text-amber-600"
    return "text-red-600"
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Cuadro de Mando Integral</h1>
            <p className="text-muted-foreground">Monitoreo de indicadores y desempeño de equipos ECIS</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar Reporte
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <Select value={periodoSeleccionado} onValueChange={setPeriodoSeleccionado}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Seleccionar período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ultima-semana">Última semana</SelectItem>
              <SelectItem value="ultimo-mes">Último mes</SelectItem>
              <SelectItem value="ultimo-trimestre">Último trimestre</SelectItem>
              <SelectItem value="ultimo-año">Último año</SelectItem>
            </SelectContent>
          </Select>
          <Select value={equipoSeleccionado} onValueChange={setEquipoSeleccionado}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Seleccionar equipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los equipos</SelectItem>
              <SelectItem value="ecis-001">Equipo Norte</SelectItem>
              <SelectItem value="ecis-002">Equipo Sur</SelectItem>
              <SelectItem value="ecis-003">Equipo Oriente</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Visitas Realizadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">128</p>
                  <p className="text-xs text-muted-foreground">+12% respecto al período anterior</p>
                </div>
                <div className="rounded-full bg-green-100 p-2">
                  <Calendar className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Cobertura</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">85.3%</p>
                  <p className="text-xs text-muted-foreground">Meta: 90%</p>
                </div>
                <div className="rounded-full bg-amber-100 p-2">
                  <Users className="h-5 w-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Canalizaciones Efectivas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">75.8%</p>
                  <p className="text-xs text-muted-foreground">+3.5% respecto al período anterior</p>
                </div>
                <div className="rounded-full bg-blue-100 p-2">
                  <ArrowUpRight className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Tiempo Promedio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">62 min</p>
                  <p className="text-xs text-muted-foreground">-3 min respecto al período anterior</p>
                </div>
                <div className="rounded-full bg-green-100 p-2">
                  <ArrowDownRight className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Card className="col-span-1 md:col-span-2 lg:col-span-2">
            <CardHeader>
              <CardTitle>Evolución de Indicadores</CardTitle>
              <CardDescription>Tendencia de los principales indicadores en el tiempo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                <LineChart className="h-16 w-16 text-gray-400" />
                <p className="ml-4 text-muted-foreground">Gráfico de evolución de indicadores</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Distribución de Visitas</CardTitle>
              <CardDescription>Por tipo de visita</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                <PieChart className="h-16 w-16 text-gray-400" />
                <p className="ml-4 text-muted-foreground">Gráfico de distribución</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Indicadores Clave de Desempeño</CardTitle>
              <CardDescription>Cumplimiento de metas establecidas</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Indicador</TableHead>
                    <TableHead className="text-right">Actual</TableHead>
                    <TableHead className="text-right">Meta</TableHead>
                    <TableHead className="text-right">Cumplimiento</TableHead>
                    <TableHead className="text-right">Tendencia</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {indicadores.map((indicador) => (
                    <TableRow key={indicador.id}>
                      <TableCell className="font-medium">{indicador.nombre}</TableCell>
                      <TableCell className="text-right">
                        {indicador.valorActual}
                        {indicador.nombre.includes("Tiempo") ? " min" : "%"}
                      </TableCell>
                      <TableCell className="text-right">
                        {indicador.meta}
                        {indicador.nombre.includes("Tiempo") ? " min" : "%"}
                      </TableCell>
                      <TableCell className={`text-right font-medium ${getCumplimientoColor(indicador.cumplimiento)}`}>
                        {indicador.cumplimiento}%
                      </TableCell>
                      <TableCell className="text-right">{renderTendenciaIcon(indicador.tendencia)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Desempeño por Equipo ECIS</CardTitle>
              <CardDescription>Comparativa de equipos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md mb-4">
                <BarChart2 className="h-16 w-16 text-gray-400" />
                <p className="ml-4 text-muted-foreground">Gráfico comparativo de equipos</p>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Equipo</TableHead>
                    <TableHead className="text-right">Cumplimiento</TableHead>
                    <TableHead className="text-right">Efectividad</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {equiposECIS.map((equipo) => (
                    <TableRow key={equipo.id}>
                      <TableCell className="font-medium">{equipo.nombre}</TableCell>
                      <TableCell
                        className={`text-right font-medium ${getCumplimientoColor(equipo.porcentajeCumplimiento)}`}
                      >
                        {equipo.porcentajeCumplimiento}%
                      </TableCell>
                      <TableCell
                        className={`text-right font-medium ${getCumplimientoColor(equipo.efectividadCanalizaciones)}`}
                      >
                        {equipo.efectividadCanalizaciones}%
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Reportes Disponibles</CardTitle>
            <CardDescription>Descargue reportes detallados en diferentes formatos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Reporte de Visitas</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Informe detallado de todas las visitas realizadas, incluyendo estadísticas y métricas de desempeño.
                  </p>
                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    Descargar Reporte
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Reporte de Canalizaciones</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Análisis completo de las canalizaciones realizadas y su efectividad por tipo y entidad.
                  </p>
                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    Descargar Reporte
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Reporte de Desempeño ECIS</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Evaluación comparativa del desempeño de los equipos ECIS con indicadores detallados.
                  </p>
                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    Descargar Reporte
                  </Button>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
