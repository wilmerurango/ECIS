"use client"

import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ArrowUpDown, Filter, ChevronLeft, ChevronRight, CalendarClock } from "lucide-react"
import { getEquiposECIS, getRutas, getAfiliadosPriorizados, getVisitas } from "@/lib/ecis-data"
import { VisitForm } from "@/components/forms/visit-form"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import { SchedulingCriteriaDialog } from "@/components/scheduling-criteria-dialog"
import { SchedulingProgressDialog } from "@/components/scheduling-progress-dialog"
import MapComponent from "@/components/map-component"
// Añadir estos imports al inicio del archivo
import { VisitActionDialog } from "@/components/visit-action-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// Definir animación sutil para el botón de agendamiento
const pulseAnimation = `
  @keyframes pulse-subtle {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.85; }
  }
  .animate-pulse-subtle {
    animation: pulse-subtle 2s ease-in-out infinite;
  }
`

export default function SchedulingPage() {
  // Obtenemos los datos una sola vez al inicio
  const equiposECIS = useMemo(() => getEquiposECIS(), [])
  const rutas = useMemo(() => getRutas(), [])
  const afiliadosPriorizados = useMemo(() => getAfiliadosPriorizados(), [])
  const [visitas, setVisitas] = useState(() => getVisitas())

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedAfiliado, setSelectedAfiliado] = useState<any>(null)

  // Estados para el agendamiento automático
  const [isCriteriaDialogOpen, setCriteriaDialogOpen] = useState(false)
  const [isProgressDialogOpen, setProgressDialogOpen] = useState(false)
  const [schedulingCriteria, setSchedulingCriteria] = useState("")
  const [equipoColors, setEquipoColors] = useState<Record<string, string>>({})
  const [scheduledVisits, setScheduledVisits] = useState<any[]>([])

  // Estado para ordenamiento
  const [sortConfig, setSortConfig] = useState<{
    key: string
    direction: "ascending" | "descending"
  } | null>(null)

  // Columnas visibles para la tabla de afiliados
  const [visibleColumns, setVisibleColumns] = useState({
    nombre: true,
    documento: true,
    codigoFamilia: true,
    direccion: true,
    municipio: true,
    nivelRiesgo: true,
  })

  // Filtros para la tabla de afiliados
  const [filters, setFilters] = useState<Record<string, string>>({})

  // Añadir estos estados después de los estados existentes
  const [selectedVisit, setSelectedVisit] = useState<any>(null)
  const [isVisitActionDialogOpen, setIsVisitActionDialogOpen] = useState(false)
  const [isConfirmRescheduleOpen, setIsConfirmRescheduleOpen] = useState(false)
  const [visitFilters, setVisitFilters] = useState<Record<string, string>>({})

  // Inicializar colores para los equipos ECIS
  useEffect(() => {
    const colors: Record<string, string> = {}
    const baseColors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4"]

    equiposECIS.forEach((equipo, index) => {
      colors[equipo.id] = baseColors[index % baseColors.length]
    })

    setEquipoColors(colors)
  }, [equiposECIS])

  // Obtener valores únicos para filtros
  const uniqueValues = useMemo(() => {
    const values: Record<string, Set<string>> = {
      nombre: new Set(),
      documento: new Set(),
      codigoFamilia: new Set(),
      direccionResidencia: new Set(),
      municipio: new Set(),
      nivelRiesgo: new Set(),
    }

    afiliadosPriorizados.forEach((afiliado) => {
      values.nombre.add(`${afiliado.primerNombre} ${afiliado.primerApellido}`)
      values.documento.add(`${afiliado.tipoDocumento} ${afiliado.numeroDocumento}`)
      values.codigoFamilia.add(afiliado.codigoFamilia)
      values.direccionResidencia.add(afiliado.direccionResidencia)
      values.municipio.add(afiliado.municipio)
      values.nivelRiesgo.add(afiliado.nivelRiesgo)
    })

    // Convertir Sets a Arrays ordenados
    return Object.entries(values).reduce(
      (acc, [key, set]) => {
        acc[key] = Array.from(set).sort()
        return acc
      },
      {} as Record<string, string[]>,
    )
  }, [afiliadosPriorizados])

  const handleSubmit = (data: any) => {
    console.log("Nueva visita:", data)
    // Aquí se implementaría la lógica para guardar la nueva visita
    alert("Visita programada con éxito")
    setIsFormOpen(false)
  }

  // Función para abrir el formulario con los datos del afiliado seleccionado
  const openFormWithAfiliado = (afiliado: any) => {
    setSelectedAfiliado(afiliado)
    setIsFormOpen(true)
  }

  // Función para ordenar datos
  const requestSort = (key: string) => {
    let direction: "ascending" | "descending" = "ascending"
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending"
    }
    setSortConfig({ key, direction })
  }

  // Añadir estas funciones antes del return

  // Función para abrir el diálogo de acciones de visita
  const openVisitActionDialog = (visita: any) => {
    setSelectedVisit(visita)
    setIsVisitActionDialogOpen(true)
  }

  // Función para desagendar una visita
  const handleUnscheduleVisit = () => {
    if (!selectedVisit) return

    // Eliminar la visita de la lista de visitas
    const updatedVisitas = visitas.filter((v) => v.id !== selectedVisit.id)
    setVisitas(updatedVisitas)

    // Actualizar la lista de visitas programadas
    setScheduledVisits(scheduledVisits.filter((v) => v.id !== selectedVisit.id))

    // Mostrar mensaje de éxito
    alert("Visita desagendada con éxito")
  }

  // Función para abrir el formulario de reagendamiento
  const handleRescheduleVisit = () => {
    setIsConfirmRescheduleOpen(true)
  }

  // Función para confirmar el reagendamiento
  const confirmReschedule = () => {
    setIsConfirmRescheduleOpen(false)
    setIsVisitActionDialogOpen(false)

    // Abrir el formulario de visita con los datos de la visita seleccionada
    setSelectedAfiliado({
      id: selectedVisit.afiliadoId,
      codigoFamilia: selectedVisit.codigoFamilia,
      direccionResidencia: selectedVisit.direccionVisita,
      barrioVeredaCorregimiento: selectedVisit.barrioVeredaCorregimiento,
      municipio: selectedVisit.municipio,
      prioridad: selectedVisit.prioridad,
    })
    setIsFormOpen(true)
  }

  // Función para establecer un filtro de visita
  const setVisitFilter = (key: string, value: string) => {
    if (visitFilters[key] === value) {
      // Si el filtro ya está establecido con este valor, lo eliminamos
      const newFilters = { ...visitFilters }
      delete newFilters[key]
      setVisitFilters(newFilters)
    } else {
      // Establecer el nuevo valor del filtro
      setVisitFilters({ ...visitFilters, [key]: value })
    }
  }

  // Función para limpiar todos los filtros de visitas
  const clearVisitFilters = () => {
    setVisitFilters({})
  }

  // Obtener valores únicos para filtros de visitas
  const uniqueVisitValues = useMemo(() => {
    const values: Record<string, Set<string>> = {
      codigoVisita: new Set(),
      afiliado: new Set(),
      equipo: new Set(),
      horaProgramadaInicio: new Set(),
      direccionVisita: new Set(),
      prioridad: new Set(),
      estado: new Set(),
    }

    visitas.forEach((visita) => {
      values.codigoVisita.add(visita.codigoVisita)

      if (visita.afiliado) {
        values.afiliado.add(`${visita.afiliado.primerNombre} ${visita.afiliado.primerApellido}`)
      }

      if (visita.equipo) {
        values.equipo.add(visita.equipo.nombre)
      }

      values.horaProgramadaInicio.add(visita.horaProgramadaInicio)
      values.direccionVisita.add(visita.direccionVisita)
      values.prioridad.add(visita.prioridad)
      values.estado.add(visita.estado)
    })

    // Convertir Sets a Arrays ordenados
    return Object.entries(values).reduce(
      (acc, [key, set]) => {
        acc[key] = Array.from(set).sort()
        return acc
      },
      {} as Record<string, string[]>,
    )
  }, [visitas])

  // Usamos useMemo para filtrar y ordenar visitas con los nuevos filtros
  const filteredVisitas = useMemo(() => {
    let filtered = [...visitas]

    // Filtrar por fecha
    if (selectedDate) {
      filtered = filtered.filter(
        (visita) =>
          visita.fechaProgramada.getFullYear() === selectedDate.getFullYear() &&
          visita.fechaProgramada.getMonth() === selectedDate.getMonth() &&
          visita.fechaProgramada.getDate() === selectedDate.getDate(),
      )
    }

    // Aplicar filtros específicos
    Object.entries(visitFilters).forEach(([key, value]) => {
      if (value) {
        if (key === "afiliado") {
          filtered = filtered.filter(
            (visita) =>
              visita.afiliado && `${visita.afiliado.primerNombre} ${visita.afiliado.primerApellido}` === value,
          )
        } else if (key === "equipo") {
          filtered = filtered.filter((visita) => visita.equipo && visita.equipo.nombre === value)
        } else {
          filtered = filtered.filter((visita) => (visita as any)[key] === value)
        }
      }
    })

    // Ordenar si es necesario
    if (sortConfig !== null) {
      filtered.sort((a: any, b: any) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? -1 : 1
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? 1 : -1
        }
        return 0
      })
    }

    return filtered
  }, [visitas, selectedDate, sortConfig, visitFilters])

  // Usamos useMemo para filtrar y ordenar afiliados
  const filteredAfiliados = useMemo(() => {
    let filtered = [...afiliadosPriorizados]

    // Aplicar filtros específicos
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        if (key === "nombre") {
          filtered = filtered.filter((afiliado) => `${afiliado.primerNombre} ${afiliado.primerApellido}` === value)
        } else if (key === "documento") {
          filtered = filtered.filter((afiliado) => `${afiliado.tipoDocumento} ${afiliado.numeroDocumento}` === value)
        } else {
          filtered = filtered.filter((afiliado) => (afiliado as any)[key] === value)
        }
      }
    })

    // Ordenar si es necesario
    if (sortConfig !== null) {
      filtered.sort((a: any, b: any) => {
        // Manejar casos especiales como nombre completo
        if (sortConfig.key === "nombre") {
          const nameA = `${a.primerNombre} ${a.primerApellido}`.toLowerCase()
          const nameB = `${b.primerNombre} ${b.primerApellido}`.toLowerCase()
          return sortConfig.direction === "ascending" ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA)
        }

        // Manejar caso de documento
        if (sortConfig.key === "documento") {
          const docA = `${a.tipoDocumento} ${a.numeroDocumento}`.toLowerCase()
          const docB = `${b.tipoDocumento} ${b.numeroDocumento}`.toLowerCase()
          return sortConfig.direction === "ascending" ? docA.localeCompare(docB) : docB.localeCompare(docA)
        }

        // Para otras propiedades directas
        const valueA = a[sortConfig.key]
        const valueB = b[sortConfig.key]

        if (valueA && valueB) {
          if (valueA < valueB) {
            return sortConfig.direction === "ascending" ? -1 : 1
          }
          if (valueA > valueB) {
            return sortConfig.direction === "ascending" ? 1 : -1
          }
        }
        return 0
      })
    }

    return filtered
  }, [afiliadosPriorizados, sortConfig, filters])

  // Función para limpiar todos los filtros
  const clearFilters = () => {
    setFilters({})
  }

  // Función para establecer un filtro
  const setFilter = (key: string, value: string) => {
    if (filters[key] === value) {
      // Si el filtro ya está establecido con este valor, lo eliminamos
      const newFilters = { ...filters }
      delete newFilters[key]
      setFilters(newFilters)
    } else {
      // Establecer el nuevo valor del filtro
      setFilters({ ...filters, [key]: value })
    }
  }

  // Formato de fecha compacto para el calendario
  const formatDateToDisplay = (date: Date | undefined) => {
    if (!date) return "Seleccione fecha"
    return format(date, "d 'de' MMMM, yyyy", { locale: es })
  }

  // Función para iniciar el proceso de agendamiento automático
  const handleStartScheduling = () => {
    setCriteriaDialogOpen(true)
  }

  // Función para manejar la selección de criterio y comenzar el agendamiento
  const handleCriteriaConfirm = (criteria: string) => {
    setCriteriaDialogOpen(false)
    setSchedulingCriteria(criteria)
    setProgressDialogOpen(true)
  }

  // Función para generar visitas ficticias para cada equipo ECIS
  const generateScheduledVisits = () => {
    const newVisitas = [...visitas]
    const newScheduledVisits: any[] = []

    // Para cada equipo ECIS, generar 7 visitas
    equiposECIS.forEach((equipo) => {
      // Obtener afiliados que aún no han sido agendados (máximo 7 por equipo)
      const availableAfiliados = afiliadosPriorizados.slice(0, 7)

      // Generar horarios de visita (de 8:00 a 15:00, cada hora)
      const startHours = [8, 9, 10, 11, 12, 13, 14]

      availableAfiliados.forEach((afiliado, index) => {
        const startHour = startHours[index]
        const endHour = startHour + 1

        // Crear una nueva visita
        const newVisita = {
          id: `visita-auto-${Date.now()}-${index}-${equipo.id}`,
          codigoVisita: `V-${Date.now().toString().slice(-6)}-${index}`,
          afiliadoId: afiliado.id,
          codigoFamilia: afiliado.codigoFamilia,
          equipoECISId: equipo.id,
          rutaId: rutas[0]?.id || "ruta-001",
          fechaProgramada: selectedDate || new Date(),
          horaProgramadaInicio: `${startHour}:00`,
          horaProgramadaFin: `${endHour}:00`,
          duracionEstimada: 60,
          tipoVisita: "Primera visita",
          prioridad: afiliado.nivelRiesgo === "Alto" ? "Alta" : afiliado.nivelRiesgo === "Medio" ? "Media" : "Baja",
          estado: "Programada",
          direccionVisita: afiliado.direccionResidencia,
          barrioVeredaCorregimiento: afiliado.barrioVeredaCorregimiento || "Centro",
          municipio: afiliado.municipio,
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: "sistema",
          updatedBy: "sistema",
          afiliado: {
            primerNombre: afiliado.primerNombre,
            primerApellido: afiliado.primerApellido,
          },
          equipo: {
            nombre: equipo.nombre,
          },
        }

        newVisitas.push(newVisita)
        newScheduledVisits.push(newVisita)
      })
    })

    setVisitas(newVisitas)
    setScheduledVisits(newScheduledVisits)
  }

  // Función para completar el proceso de agendamiento
  const handleSchedulingComplete = () => {
    setProgressDialogOpen(false)
    generateScheduledVisits()
  }

  // Añadir estilo para la animación del botón
  useEffect(() => {
    // Crear elemento de estilo
    const styleElement = document.createElement("style")
    styleElement.innerHTML = pulseAnimation
    document.head.appendChild(styleElement)

    // Limpiar al desmontar
    return () => {
      document.head.removeChild(styleElement)
    }
  }, [])

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle>Calendario</CardTitle>
            <CardDescription>Seleccione una fecha</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-2 border rounded-md mx-2 mb-2 text-center bg-muted/30">
              <p className="text-sm font-medium">{formatDateToDisplay(selectedDate)}</p>
            </div>
            <div className="flex justify-between items-center px-2 mb-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => {
                  if (selectedDate) {
                    const newDate = new Date(selectedDate)
                    newDate.setMonth(newDate.getMonth() - 1)
                    setSelectedDate(newDate)
                  }
                }}
              >
                <ChevronLeft className="h-3 w-3" />
              </Button>
              <div className="text-xs font-medium">
                {selectedDate ? format(selectedDate, "MMMM yyyy", { locale: es }) : ""}
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => {
                  if (selectedDate) {
                    const newDate = new Date(selectedDate)
                    newDate.setMonth(newDate.getMonth() + 1)
                    setSelectedDate(newDate)
                  }
                }}
              >
                <ChevronRight className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex justify-center px-2 pb-2">
              <div className="w-full max-w-full">
                <div className="grid grid-cols-7 gap-1 text-center mb-1">
                  {["L", "M", "X", "J", "V", "S", "D"].map((day, i) => (
                    <div key={i} className="text-xs font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>
                {Array.from({ length: 6 }).map((_, weekIndex) => {
                  // Calcular el primer día del mes
                  const firstDayOfMonth = new Date(
                    selectedDate?.getFullYear() || new Date().getFullYear(),
                    selectedDate?.getMonth() || new Date().getMonth(),
                    1,
                  )
                  // Ajustar para que la semana comience en lunes (0 = lunes, 6 = domingo)
                  const firstDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7
                  // Calcular el último día del mes
                  const lastDayOfMonth = new Date(
                    selectedDate?.getFullYear() || new Date().getFullYear(),
                    (selectedDate?.getMonth() || new Date().getMonth()) + 1,
                    0,
                  ).getDate()

                  return (
                    <div key={weekIndex} className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 7 }).map((_, dayIndex) => {
                        const dayNumber = weekIndex * 7 + dayIndex + 1 - firstDayOfWeek
                        const isCurrentMonth = dayNumber > 0 && dayNumber <= lastDayOfMonth
                        const isToday =
                          isCurrentMonth &&
                          dayNumber === selectedDate?.getDate() &&
                          selectedDate?.getMonth() === new Date().getMonth() &&
                          selectedDate?.getFullYear() === new Date().getFullYear()
                        const isSelected = isCurrentMonth && dayNumber === selectedDate?.getDate()

                        return (
                          <button
                            key={dayIndex}
                            className={cn(
                              "h-6 w-6 rounded-full text-xs flex items-center justify-center",
                              isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                              !isCurrentMonth && "invisible",
                              isToday && !isSelected && "border border-primary",
                            )}
                            onClick={() => {
                              if (isCurrentMonth && selectedDate) {
                                const newDate = new Date(selectedDate)
                                newDate.setDate(dayNumber)
                                setSelectedDate(newDate)
                              }
                            }}
                            disabled={!isCurrentMonth}
                          >
                            {isCurrentMonth ? dayNumber : ""}
                          </button>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Afiliados priorizados sin programar</CardTitle>
              <div className="flex items-center gap-2">
                {Object.keys(filters).length > 0 && (
                  <Button variant="outline" size="sm" className="h-7" onClick={clearFilters}>
                    Limpiar filtros
                    <Badge variant="secondary" className="ml-2 rounded-sm px-1 font-normal">
                      {Object.keys(filters).length}
                    </Badge>
                  </Button>
                )}
                <Button
                  variant="default"
                  size="sm"
                  className="h-7 font-medium bg-primary hover:bg-primary/90 text-white shadow-md flex items-center gap-1 animate-pulse-subtle"
                  onClick={handleStartScheduling}
                >
                  <CalendarClock className="h-3.5 w-3.5 mr-1" />
                  Ejecutar agendamiento automático
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    {visibleColumns.nombre && (
                      <TableHead className="whitespace-nowrap h-7 py-0">
                        <div className="flex items-center gap-1">
                          <div className="cursor-pointer" onClick={() => requestSort("nombre")}>
                            Nombre
                            {sortConfig?.key === "nombre" ? (
                              <ArrowUpDown
                                className={`ml-1 h-4 w-4 inline ${
                                  sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                                }`}
                              />
                            ) : (
                              <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                            )}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                                <Filter className={`h-3 w-3 ${filters.nombre ? "text-primary" : "opacity-50"}`} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                              <DropdownMenuItem onClick={() => setFilter("nombre", "")}>Todos</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {uniqueValues.nombre?.map((value) => (
                                <DropdownMenuItem
                                  key={value}
                                  onClick={() => setFilter("nombre", value)}
                                  className={filters.nombre === value ? "bg-accent" : ""}
                                >
                                  {value}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    )}
                    {visibleColumns.documento && (
                      <TableHead className="whitespace-nowrap h-7 py-0">
                        <div className="flex items-center gap-1">
                          <div className="cursor-pointer" onClick={() => requestSort("documento")}>
                            Documento
                            {sortConfig?.key === "documento" ? (
                              <ArrowUpDown
                                className={`ml-1 h-4 w-4 inline ${
                                  sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                                }`}
                              />
                            ) : (
                              <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                            )}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                                <Filter className={`h-3 w-3 ${filters.documento ? "text-primary" : "opacity-50"}`} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                              <DropdownMenuItem onClick={() => setFilter("documento", "")}>Todos</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {uniqueValues.documento?.map((value) => (
                                <DropdownMenuItem
                                  key={value}
                                  onClick={() => setFilter("documento", value)}
                                  className={filters.documento === value ? "bg-accent" : ""}
                                >
                                  {value}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    )}
                    {visibleColumns.codigoFamilia && (
                      <TableHead className="whitespace-nowrap h-7 py-0">
                        <div className="flex items-center gap-1">
                          <div className="cursor-pointer" onClick={() => requestSort("codigoFamilia")}>
                            Código Familia
                            {sortConfig?.key === "codigoFamilia" ? (
                              <ArrowUpDown
                                className={`ml-1 h-4 w-4 inline ${
                                  sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                                }`}
                              />
                            ) : (
                              <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                            )}
                          </div>

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                                <Filter
                                  className={`h-3 w-3 ${filters.codigoFamilia ? "text-primary" : "opacity-50"}`}
                                />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                              <DropdownMenuItem onClick={() => setFilter("codigoFamilia", "")}>Todos</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {uniqueValues.codigoFamilia?.map((value) => (
                                <DropdownMenuItem
                                  key={value}
                                  onClick={() => setFilter("codigoFamilia", value)}
                                  className={filters.codigoFamilia === value ? "bg-accent" : ""}
                                >
                                  {value}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    )}
                    {visibleColumns.direccion && (
                      <TableHead className="whitespace-nowrap h-7 py-0">
                        <div className="flex items-center gap-1">
                          <div className="cursor-pointer" onClick={() => requestSort("direccionResidencia")}>
                            Dirección
                            {sortConfig?.key === "direccionResidencia" ? (
                              <ArrowUpDown
                                className={`ml-1 h-4 w-4 inline ${
                                  sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                                }`}
                              />
                            ) : (
                              <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                            )}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                                <Filter
                                  className={`h-3 w-3 ${filters.direccionResidencia ? "text-primary" : "opacity-50"}`}
                                />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                              <DropdownMenuItem onClick={() => setFilter("direccionResidencia", "")}>
                                Todos
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {uniqueValues.direccionResidencia?.map((value) => (
                                <DropdownMenuItem
                                  key={value}
                                  onClick={() => setFilter("direccionResidencia", value)}
                                  className={filters.direccionResidencia === value ? "bg-accent" : ""}
                                >
                                  {value}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    )}
                    {visibleColumns.municipio && (
                      <TableHead className="whitespace-nowrap h-7 py-0">
                        <div className="flex items-center gap-1">
                          <div className="cursor-pointer" onClick={() => requestSort("municipio")}>
                            Municipio
                            {sortConfig?.key === "municipio" ? (
                              <ArrowUpDown
                                className={`ml-1 h-4 w-4 inline ${
                                  sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                                }`}
                              />
                            ) : (
                              <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                            )}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                                <Filter className={`h-3 w-3 ${filters.municipio ? "text-primary" : "opacity-50"}`} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                              <DropdownMenuItem onClick={() => setFilter("municipio", "")}>Todos</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {uniqueValues.municipio?.map((value) => (
                                <DropdownMenuItem
                                  key={value}
                                  onClick={() => setFilter("municipio", value)}
                                  className={filters.municipio === value ? "bg-accent" : ""}
                                >
                                  {value}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    )}
                    {visibleColumns.nivelRiesgo && (
                      <TableHead className="whitespace-nowrap h-7 py-0">
                        <div className="flex items-center gap-1">
                          <div className="cursor-pointer" onClick={() => requestSort("nivelRiesgo")}>
                            Nivel de Riesgo
                            {sortConfig?.key === "nivelRiesgo" ? (
                              <ArrowUpDown
                                className={`ml-1 h-4 w-4 inline ${
                                  sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                                }`}
                              />
                            ) : (
                              <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                            )}
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                                <Filter className={`h-3 w-3 ${filters.nivelRiesgo ? "text-primary" : "opacity-50"}`} />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                              <DropdownMenuItem onClick={() => setFilter("nivelRiesgo", "")}>Todos</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {uniqueValues.nivelRiesgo?.map((value) => (
                                <DropdownMenuItem
                                  key={value}
                                  onClick={() => setFilter("nivelRiesgo", value)}
                                  className={filters.nivelRiesgo === value ? "bg-accent" : ""}
                                >
                                  {value}
                                </DropdownMenuItem>
                              ))}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableHead>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAfiliados.length > 0 ? (
                    filteredAfiliados.map((afiliado, index) => (
                      <TableRow
                        key={index}
                        className="h-6 hover:bg-muted/50 group cursor-pointer"
                        onClick={() => openFormWithAfiliado(afiliado)}
                      >
                        {visibleColumns.nombre && (
                          <TableCell className="font-medium py-0 whitespace-nowrap">
                            {`${afiliado.primerNombre} ${afiliado.primerApellido}`}
                          </TableCell>
                        )}
                        {visibleColumns.documento && (
                          <TableCell className="py-0 whitespace-nowrap">
                            {`${afiliado.tipoDocumento} ${afiliado.numeroDocumento}`}
                          </TableCell>
                        )}
                        {visibleColumns.codigoFamilia && (
                          <TableCell className="py-0 whitespace-nowrap">{afiliado.codigoFamilia}</TableCell>
                        )}
                        {visibleColumns.direccion && (
                          <TableCell className="py-0">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="max-w-[180px] truncate">{afiliado.direccionResidencia}</div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{afiliado.direccionResidencia}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </TableCell>
                        )}
                        {visibleColumns.municipio && (
                          <TableCell className="py-0 whitespace-nowrap">{afiliado.municipio}</TableCell>
                        )}
                        {visibleColumns.nivelRiesgo && (
                          <TableCell className="py-0 whitespace-nowrap">
                            <Badge
                              variant={
                                afiliado.nivelRiesgo === "Alto"
                                  ? "destructive"
                                  : afiliado.nivelRiesgo === "Medio"
                                    ? "default"
                                    : "outline"
                              }
                              className="font-normal text-xs py-0 px-1.5"
                            >
                              {afiliado.nivelRiesgo}
                            </Badge>
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={Object.values(visibleColumns).filter(Boolean).length}
                        className="text-center py-4"
                      >
                        No se encontraron afiliados priorizados
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-8">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Agenda del Día</CardTitle>
            {Object.keys(visitFilters).length > 0 && (
              <Button variant="outline" size="sm" className="h-7" onClick={clearVisitFilters}>
                Limpiar filtros
                <Badge variant="secondary" className="ml-2 rounded-sm px-1 font-normal">
                  {Object.keys(visitFilters).length}
                </Badge>
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div className="cursor-pointer" onClick={() => requestSort("codigoVisita")}>
                        Código
                        {sortConfig?.key === "codigoVisita" ? (
                          <ArrowUpDown
                            className={`ml-1 h-4 w-4 inline ${
                              sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        ) : (
                          <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter
                              className={`h-3 w-3 ${visitFilters.codigoVisita ? "text-primary" : "opacity-50"}`}
                            />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("codigoVisita", "")}>Todos</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.codigoVisita?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("codigoVisita", value)}
                              className={visitFilters.codigoVisita === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div>Afiliado</div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter className={`h-3 w-3 ${visitFilters.afiliado ? "text-primary" : "opacity-50"}`} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("afiliado", "")}>Todos</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.afiliado?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("afiliado", value)}
                              className={visitFilters.afiliado === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div>Equipo ECIS</div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter className={`h-3 w-3 ${visitFilters.equipo ? "text-primary" : "opacity-50"}`} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("equipo", "")}>Todos</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.equipo?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("equipo", value)}
                              className={visitFilters.equipo === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div className="cursor-pointer" onClick={() => requestSort("horaProgramadaInicio")}>
                        Hora
                        {sortConfig?.key === "horaProgramadaInicio" ? (
                          <ArrowUpDown
                            className={`ml-1 h-4 w-4 inline ${
                              sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        ) : (
                          <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter
                              className={`h-3 w-3 ${visitFilters.horaProgramadaInicio ? "text-primary" : "opacity-50"}`}
                            />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("horaProgramadaInicio", "")}>
                            Todos
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.horaProgramadaInicio?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("horaProgramadaInicio", value)}
                              className={visitFilters.horaProgramadaInicio === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div className="cursor-pointer" onClick={() => requestSort("direccionVisita")}>
                        Dirección
                        {sortConfig?.key === "direccionVisita" ? (
                          <ArrowUpDown
                            className={`ml-1 h-4 w-4 inline ${
                              sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        ) : (
                          <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter
                              className={`h-3 w-3 ${visitFilters.direccionVisita ? "text-primary" : "opacity-50"}`}
                            />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("direccionVisita", "")}>
                            Todos
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.direccionVisita?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("direccionVisita", value)}
                              className={visitFilters.direccionVisita === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div className="cursor-pointer" onClick={() => requestSort("prioridad")}>
                        Prioridad
                        {sortConfig?.key === "prioridad" ? (
                          <ArrowUpDown
                            className={`ml-1 h-4 w-4 inline ${
                              sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        ) : (
                          <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter className={`h-3 w-3 ${visitFilters.prioridad ? "text-primary" : "opacity-50"}`} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("prioridad", "")}>Todos</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.prioridad?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("prioridad", value)}
                              className={visitFilters.prioridad === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                  <TableHead className="whitespace-nowrap h-7 py-0">
                    <div className="flex items-center gap-1">
                      <div className="cursor-pointer" onClick={() => requestSort("estado")}>
                        Estado
                        {sortConfig?.key === "estado" ? (
                          <ArrowUpDown
                            className={`ml-1 h-4 w-4 inline ${
                              sortConfig.direction === "ascending" ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        ) : (
                          <ArrowUpDown className="ml-1 h-4 w-4 inline opacity-20" />
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-5 w-5 p-0 ml-1">
                            <Filter className={`h-3 w-3 ${visitFilters.estado ? "text-primary" : "opacity-50"}`} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 max-h-80 overflow-y-auto">
                          <DropdownMenuItem onClick={() => setVisitFilter("estado", "")}>Todos</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {uniqueVisitValues.estado?.map((value) => (
                            <DropdownMenuItem
                              key={value}
                              onClick={() => setVisitFilter("estado", value)}
                              className={visitFilters.estado === value ? "bg-accent" : ""}
                            >
                              {value}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVisitas.length > 0 ? (
                  filteredVisitas.map((visita) => (
                    <TableRow
                      key={visita.id}
                      className="h-6 hover:bg-muted/50 group cursor-pointer"
                      onClick={() => openVisitActionDialog(visita)}
                    >
                      <TableCell className="font-medium py-0 whitespace-nowrap">{visita.codigoVisita}</TableCell>
                      <TableCell className="py-0 whitespace-nowrap">
                        {visita.afiliado
                          ? `${visita.afiliado.primerNombre} ${visita.afiliado.primerApellido}`
                          : "Nombre del Afiliado"}
                      </TableCell>
                      <TableCell className="py-0 whitespace-nowrap">
                        {visita.equipo ? visita.equipo.nombre : "Nombre del Equipo"}
                      </TableCell>
                      <TableCell className="py-0 whitespace-nowrap">{`${visita.horaProgramadaInicio} - ${visita.horaProgramadaFin}`}</TableCell>
                      <TableCell className="py-0">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="max-w-[180px] truncate">{visita.direccionVisita}</div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{visita.direccionVisita}</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                      <TableCell className="py-0 whitespace-nowrap">
                        <Badge
                          variant={
                            visita.prioridad === "Alta"
                              ? "destructive"
                              : visita.prioridad === "Media"
                                ? "default"
                                : "outline"
                          }
                          className="font-normal text-xs py-0 px-1.5"
                        >
                          {visita.prioridad}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-0 whitespace-nowrap">
                        <Badge
                          variant={
                            visita.estado === "Programada"
                              ? "outline"
                              : visita.estado === "En proceso"
                                ? "default"
                                : visita.estado === "Completada"
                                  ? "success"
                                  : "secondary"
                          }
                          className="font-normal text-xs py-0 px-1.5"
                        >
                          {visita.estado}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-4">
                      No hay visitas programadas para esta fecha
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Mapa de Visitas</CardTitle>
          <CardDescription>Visualización geográfica de las visitas programadas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            {scheduledVisits.length > 0 ? (
              <MapComponent equipos={equiposECIS} equipoColors={equipoColors} />
            ) : (
              <div className="h-full flex items-center justify-center bg-gray-50 rounded-md">
                <p className="text-muted-foreground">Mapa de visitas programadas</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Formulario para nueva visita */}
      <VisitForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={
          selectedAfiliado
            ? {
                afiliadoId: selectedAfiliado.id,
                codigoFamilia: selectedAfiliado.codigoFamilia,
                direccionVisita: selectedAfiliado.direccionResidencia,
                barrioVeredaCorregimiento: selectedAfiliado.barrioVeredaCorregimiento,
                municipio: selectedAfiliado.municipio,
                prioridad: selectedAfiliado.prioridad,
              }
            : undefined
        }
      />

      {/* Diálogo para seleccionar criterio de agendamiento */}
      <SchedulingCriteriaDialog
        isOpen={isCriteriaDialogOpen}
        onClose={() => setCriteriaDialogOpen(false)}
        onConfirm={handleCriteriaConfirm}
      />

      {/* Diálogo para mostrar progreso de agendamiento */}
      <SchedulingProgressDialog
        isOpen={isProgressDialogOpen}
        onComplete={handleSchedulingComplete}
        criteria={schedulingCriteria}
      />

      {/* Diálogo de acciones de visita */}

      {selectedVisit && (
        <VisitActionDialog
          isOpen={isVisitActionDialogOpen}
          onClose={() => setIsVisitActionDialogOpen(false)}
          onReschedule={handleRescheduleVisit}
          onUnschedule={handleUnscheduleVisit}
          visitData={selectedVisit}
        />
      )}

      {/* Diálogo de confirmación para reagendar */}
      <AlertDialog open={isConfirmRescheduleOpen} onOpenChange={setIsConfirmRescheduleOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Desea reagendar esta visita?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción le permitirá modificar los detalles de la visita programada.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmReschedule}>Continuar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
