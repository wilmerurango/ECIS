"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import DashboardHeader from "@/components/dashboard-header"
import {
  Plus,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  DownloadIcon,
  Edit,
  Filter,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { mockData } from "@/lib/data-management"

// Definición de tipos para los datos y filtros
type SortDirection = "asc" | "desc" | null

interface SortState {
  column: string | null
  direction: SortDirection
}

interface FilterState {
  [key: string]: string
}

interface ColumnVisibility {
  [key: string]: boolean
}

// Función para mapear los datos de gestión a la estructura de priorización
const mapDataToPrioritization = (data: any[]) => {
  return data.map((item) => ({
    id: String(item.id),
    tipoIdentificacion: item.tipoDocumento,
    numeroIdentificacion: item.numeroDocumento,
    primerNombre: item.primerNombre,
    segundoNombre: item.segundoNombre || "",
    primerApellido: item.primerApellido,
    segundoApellido: item.segundoApellido || "",
    tipoUsuario: item.tipoAfiliado,
    codigoFamilia: item.codigoFamilia || `FAM${String(item.id).padStart(3, "0")}`,
    edad: item.edadAnios,
    cicloVida: item.cicloVida,
    telefonoContacto: item.celular,
    correoElectronico: item.correo,
    direccionResidencia: item.direccionResidencia || "",
    barrio: item.barrioVeredaCorregimiento || "",
    municipio: item.municipio || "",
    // Asignar valores de priorización basados en algunos criterios
    totalNivelRiesgoTerritorio: determinarRiesgoTerritorio(item),
    nivelRiesgoCondicionFamilia: determinarRiesgoFamilia(item),
    prioridadFinal: determinarPrioridadFinal(item),
    // Campos adicionales para mantener compatibilidad
    dispersion: "Dispersión baja: Entre 15 y 30 minutos entre la vivienda y el centro de atención",
    nivelRiesgoDispersion: "MEDIO",
    calificacionDispersion: 3,
    numeroAfiliados: "Territorio que registra de 2000 a 5000 afiliados al régimen subsidiado",
    nivelRiesgoNumeroAfiliados: "MEDIO",
    calificacionNumeroAfiliados: 3,
    zonaViolencia: "Territorio no registrado como zona de conflicto armado",
    nivelRiesgoZonaViolencia: "BAJO",
    calificacionZonaViolencia: 0,
    accesoServicios: "Territorio con acceso a servicios públicos básicos",
    nivelRiesgoAccesoServicios: "BAJO",
    calificacionAccesoServicios: 1,
    accesoTransporte: "Territorio con acceso a transporte público",
    nivelRiesgoAccesoTransporte: "BAJO",
    calificacionAccesoTransporte: 1,
    conectividad: "Territorio con conectividad a internet",
    nivelRiesgoConectividad: "BAJO",
    calificacionConectividad: 1,
    eventosInteres: "No se han reportado eventos de interés en salud pública",
    nivelRiesgoEventosInteres: "BAJO",
    calificacionEventosInteres: 0,
    poblacionEventos: "Población sin eventos de seguimiento",
    nivelRiesgoPoblacionEventos: "BAJO",
    calificacionPoblacionEventos: 0,
    poblacionAltoCosto: "Población sin enfermedades de alto costo",
    nivelRiesgoPoblacionAltoCosto: "BAJO",
    calificacionPoblacionAltoCosto: 0,
    disponibilidadRed: "Red de servicios disponible",
    nivelRiesgoDisponibilidadRed: "BAJO",
    calificacionDisponibilidadRed: 1,
    coberturas: "Coberturas de atención adecuadas",
    nivelRiesgoCoberturas: "BAJO",
    calificacionCoberturas: 1,
    concurrencia: "Concurrencia con otros programas",
    nivelRiesgoConcurrencia: "BAJO",
    calificacionConcurrencia: 1,
    totalCalificacionTerritorio: 15,
    condicionFamilia: "Familia con condiciones socioeconómicas estables",
    calificacionCondicionFamilia: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
    // Nuevo campo para determinar si está priorizado o no
    priorizado: Math.random() > 0.5, // Simulación: algunos registros ya están priorizados
  }))
}

// Funciones para determinar niveles de riesgo basados en datos del afiliado
function determinarRiesgoTerritorio(item: any): string {
  // Lógica simple para asignar riesgo de territorio
  if (item.municipio === "Bogotá") return "MEDIA"
  if (item.municipio === "Medellín") return "BAJA"
  if (item.municipio === "Cali") return "ALTA"
  if (item.municipio === "Barranquilla") return "MEDIA"
  if (item.municipio === "Bucaramanga") return "BAJA"
  return "MEDIA"
}

function determinarRiesgoFamilia(item: any): string {
  // Lógica para asignar riesgo familiar basado en características
  if (item.gestante === "Sí") return "ALTA"
  if (item.discapacidad === "Sí") return "ALTA"
  if (item.cicloVida === "Adulto mayor") return "MEDIA"
  if (item.cicloVida === "Adolescente") return "MEDIA"
  if (item.estadoAfiliacion === "Suspendido") return "ALTA"
  if (item.estadoAfiliacion === "Retirado") return "MEDIA"
  return "BAJA"
}

function determinarPrioridadFinal(item: any): string {
  // Lógica para determinar prioridad final
  const riesgoTerritorio = determinarRiesgoTerritorio(item)
  const riesgoFamilia = determinarRiesgoFamilia(item)

  if (riesgoTerritorio === "ALTA" || riesgoFamilia === "ALTA") return "ALTA"
  if (riesgoTerritorio === "MEDIA" || riesgoFamilia === "MEDIA") return "MEDIA"
  return "BAJA"
}

// Definición de todas las columnas disponibles
const allColumns = [
  { key: "tipoIdentificacion", label: "Tipo ID" },
  { key: "numeroIdentificacion", label: "Número ID" },
  { key: "primerNombre", label: "Primer Nombre" },
  { key: "segundoNombre", label: "Segundo Nombre" },
  { key: "primerApellido", label: "Primer Apellido" },
  { key: "segundoApellido", label: "Segundo Apellido" },
  { key: "tipoUsuario", label: "Tipo Usuario" },
  { key: "codigoFamilia", label: "Código Familia" },
  { key: "edad", label: "Edad" },
  { key: "cicloVida", label: "Ciclo Vida" },
  { key: "telefonoContacto", label: "Teléfono" },
  { key: "correoElectronico", label: "Correo" },
  { key: "direccionResidencia", label: "Dirección" },
  { key: "barrio", label: "Barrio/Vereda" },
  { key: "municipio", label: "Municipio" },
  { key: "totalNivelRiesgoTerritorio", label: "Riesgo Territorio" },
  { key: "nivelRiesgoCondicionFamilia", label: "Riesgo Familia" },
  { key: "prioridadFinal", label: "Prioridad Final" },
]

// Valores únicos para filtros de columnas
const getUniqueValues = (data: any[], column: string) => {
  const values = new Set<string>()
  data.forEach((item) => {
    const value = item[column as keyof typeof item]
    if (value) values.add(String(value))
  })
  return Array.from(values).sort()
}

// Modificar el componente principal para incluir el estado de edición
export default function PrioritizationPage() {
  // Convertir los datos de gestión al formato de priorización usando useMemo para evitar cálculos innecesarios
  const allData = useMemo(() => mapDataToPrioritization(mockData), [])

  // Separar los datos en priorizados y no priorizados
  const [priorizadosData, setPriorizadosData] = useState<any[]>([])
  const [noPriorizadosData, setNoPriorizadosData] = useState<any[]>([])

  // Inicializar los datos separados
  useEffect(() => {
    setPriorizadosData(allData.filter((item) => item.priorizado))
    setNoPriorizadosData(allData.filter((item) => !item.priorizado))
  }, [allData])

  // Estados para filtros y ordenamiento de la tabla de priorizados
  const [filteredPriorizadosData, setFilteredPriorizadosData] = useState<any[]>([])
  const [sortStatePriorizados, setSortStatePriorizados] = useState<SortState>({ column: null, direction: null })
  const [filterStatePriorizados, setFilterStatePriorizados] = useState<FilterState>({})
  const [searchTermPriorizados, setSearchTermPriorizados] = useState("")

  // Estados para filtros y ordenamiento de la tabla de no priorizados
  const [filteredNoPriorizadosData, setFilteredNoPriorizadosData] = useState<any[]>([])
  const [sortStateNoPriorizados, setSortStateNoPriorizados] = useState<SortState>({ column: null, direction: null })
  const [filterStateNoPriorizados, setFilterStateNoPriorizados] = useState<FilterState>({})
  const [searchTermNoPriorizados, setSearchTermNoPriorizados] = useState("")

  // Estado para la visibilidad de columnas (compartido entre ambas tablas)
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibility>(() => {
    // Por defecto, mostrar solo algunas columnas para no sobrecargar la vista inicial
    const initialVisibility: ColumnVisibility = {}
    allColumns.forEach((col) => {
      initialVisibility[col.key] = [
        "tipoIdentificacion",
        "numeroIdentificacion",
        "primerNombre",
        "primerApellido",
        "codigoFamilia",
        "edad",
        "cicloVida",
        "municipio",
        "totalNivelRiesgoTerritorio",
        "nivelRiesgoCondicionFamilia",
        "prioridadFinal",
      ].includes(col.key)
    })
    return initialVisibility
  })

  // Estado para el modal de detalles
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<any>(null)
  const [activeDetailTab, setActiveDetailTab] = useState("summary")

  // Nuevo estado para el modo de edición
  const [isEditMode, setIsEditMode] = useState(false)
  const [editedRecord, setEditedRecord] = useState<any>(null)

  // Estados para paginación
  const [pageNoPriorizados, setPageNoPriorizados] = useState(1)
  const [pagePriorizados, setPagePriorizados] = useState(1)
  const itemsPerPage = 15

  // Calcular datos paginados
  const paginatedNoPriorizadosData = useMemo(() => {
    const startIndex = (pageNoPriorizados - 1) * itemsPerPage
    return filteredNoPriorizadosData.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredNoPriorizadosData, pageNoPriorizados, itemsPerPage])

  const paginatedPriorizadosData = useMemo(() => {
    const startIndex = (pagePriorizados - 1) * itemsPerPage
    return filteredPriorizadosData.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredPriorizadosData, pagePriorizados, itemsPerPage])

  // Calcular total de páginas
  const totalPagesNoPriorizados = Math.ceil(filteredNoPriorizadosData.length / itemsPerPage)
  const totalPagesPriorizados = Math.ceil(filteredPriorizadosData.length / itemsPerPage)

  // Funciones para cambiar de página
  const handlePageChangeNoPriorizados = (page: number) => {
    setPageNoPriorizados(page)
  }

  const handlePageChangePriorizados = (page: number) => {
    setPagePriorizados(page)
  }

  // Función para abrir el modal con los detalles del registro
  const handleRowClick = (record: any) => {
    setSelectedRecord(record)
    setEditedRecord({ ...record }) // Crear una copia para edición
    setIsDetailModalOpen(true)
    setActiveDetailTab("summary")
    setIsEditMode(false) // Asegurarse de que comienza en modo lectura
  }

  // Función para abrir el modal con los detalles del registro en modo edición para registros no priorizados
  const handleRowClickNoPriorizado = (record: any) => {
    setSelectedRecord(record)
    setEditedRecord({ ...record }) // Crear una copia para edición
    setIsDetailModalOpen(true)
    setActiveDetailTab("summary")
    setIsEditMode(true) // Comenzar directamente en modo edición
  }

  // Función para priorizar un registro
  const handlePriorizar = (record: any) => {
    // Actualizar el registro para marcarlo como priorizado
    const updatedRecord = { ...record, priorizado: true }

    // Eliminar de la lista de no priorizados
    setNoPriorizadosData((prev) => prev.filter((item) => item.id !== record.id))

    // Añadir a la lista de priorizados
    setPriorizadosData((prev) => [...prev, updatedRecord])

    // Resetear la página si es necesario
    if (filteredNoPriorizadosData.length <= 1 && pageNoPriorizados > 1) {
      setPageNoPriorizados(pageNoPriorizados - 1)
    }
  }

  // Función para alternar entre modo edición y lectura
  const toggleEditMode = () => {
    if (isEditMode) {
      // Guardar cambios
      setSelectedRecord({ ...editedRecord })

      // Actualizar el registro en la lista de datos priorizados
      const updatedData = priorizadosData.map((item) => (item.id === editedRecord.id ? editedRecord : item))
      setPriorizadosData(updatedData)

      // Mostrar mensaje de éxito (opcional)
      console.log("Cambios guardados con éxito")
    } else {
      // Entrar en modo edición
      setEditedRecord({ ...selectedRecord })
    }
    setIsEditMode(!isEditMode)
  }

  // Función para manejar cambios en los campos de edición
  // Modificar la función handleInputChange para recalcular los totales
  // Buscar la función handleInputChange y reemplazarla con esta versión mejorada

  const handleInputChange = (field: string, value: any) => {
    setEditedRecord((prev) => {
      const updated = {
        ...prev,
        [field]: value,
      }

      // Si estamos actualizando un campo relacionado con criterios de territorio,
      // recalcular la calificación total y el nivel de riesgo
      if (field.includes("calificacion") && !field.includes("total") && !field.includes("Condicion")) {
        // Calcular la suma de todas las calificaciones de territorio
        const totalCalificacion =
          (updated.calificacionDispersion || 0) +
          (updated.calificacionNumeroAfiliados || 0) +
          (updated.calificacionZonaViolencia || 0) +
          (updated.calificacionAccesoServicios || 0) +
          (updated.calificacionAccesoTransporte || 0) +
          (updated.calificacionConectividad || 0) +
          (updated.calificacionEventosInteres || 0) +
          (updated.calificacionPoblacionEventos || 0) +
          (updated.calificacionPoblacionAltoCosto || 0) +
          (updated.calificacionDisponibilidadRed || 0) +
          (updated.calificacionCoberturas || 0) +
          (updated.calificacionConcurrencia || 0)

        // Determinar el nuevo nivel de riesgo basado en la calificación total
        let totalNivelRiesgoTerritorio = "BAJA"
        if (totalCalificacion >= 24) {
          totalNivelRiesgoTerritorio = "ALTA"
        } else if (totalCalificacion >= 12) {
          totalNivelRiesgoTerritorio = "MEDIA"
        }

        return {
          ...updated,
          totalCalificacionTerritorio: totalCalificacion,
          totalNivelRiesgoTerritorio: totalNivelRiesgoTerritorio,
        }
      }

      return updated
    })
  }

  // Efecto para aplicar filtros y ordenamiento a los datos priorizados
  useEffect(() => {
    let result = [...priorizadosData]

    // Aplicar búsqueda global
    if (searchTermPriorizados.trim() !== "") {
      const term = searchTermPriorizados.toLowerCase()
      result = result.filter((item) => {
        return (
          String(item.primerNombre || "")
            .toLowerCase()
            .includes(term) ||
          String(item.segundoNombre || "")
            .toLowerCase()
            .includes(term) ||
          String(item.primerApellido || "")
            .toLowerCase()
            .includes(term) ||
          String(item.segundoApellido || "")
            .toLowerCase()
            .includes(term) ||
          String(item.numeroIdentificacion || "")
            .toLowerCase()
            .includes(term)
        )
      })
    }

    // Aplicar filtros
    Object.entries(filterStatePriorizados).forEach(([column, value]) => {
      if (value && value.trim() !== "" && value !== "all") {
        result = result.filter((item) => {
          const itemValue = String(item[column as keyof typeof item] || "").toLowerCase()
          return itemValue.includes(value.toLowerCase())
        })
      }
    })

    // Aplicar ordenamiento
    if (sortStatePriorizados.column && sortStatePriorizados.direction) {
      result.sort((a, b) => {
        const valueA = a[sortStatePriorizados.column as keyof typeof a]
        const valueB = b[sortStatePriorizados.column as keyof typeof b]

        if (valueA < valueB) return sortStatePriorizados.direction === "asc" ? -1 : 1
        if (valueA > valueB) return sortStatePriorizados.direction === "asc" ? 1 : -1
        return 0
      })
    }

    setFilteredPriorizadosData(result)
  }, [priorizadosData, filterStatePriorizados, sortStatePriorizados, searchTermPriorizados])

  // Efecto para aplicar filtros y ordenamiento a los datos no priorizados
  useEffect(() => {
    let result = [...noPriorizadosData]

    // Aplicar búsqueda global
    if (searchTermNoPriorizados.trim() !== "") {
      const term = searchTermNoPriorizados.toLowerCase()
      result = result.filter((item) => {
        return (
          String(item.primerNombre || "")
            .toLowerCase()
            .includes(term) ||
          String(item.segundoNombre || "")
            .toLowerCase()
            .includes(term) ||
          String(item.primerApellido || "")
            .toLowerCase()
            .includes(term) ||
          String(item.segundoApellido || "")
            .toLowerCase()
            .includes(term) ||
          String(item.numeroIdentificacion || "")
            .toLowerCase()
            .includes(term)
        )
      })
    }

    // Aplicar filtros
    Object.entries(filterStateNoPriorizados).forEach(([column, value]) => {
      if (value && value.trim() !== "" && value !== "all") {
        result = result.filter((item) => {
          const itemValue = String(item[column as keyof typeof item] || "").toLowerCase()
          return itemValue.includes(value.toLowerCase())
        })
      }
    })

    // Aplicar ordenamiento
    if (sortStateNoPriorizados.column && sortStateNoPriorizados.direction) {
      result.sort((a, b) => {
        const valueA = a[sortStateNoPriorizados.column as keyof typeof a]
        const valueB = b[sortStateNoPriorizados.column as keyof typeof b]

        if (valueA < valueB) return sortStateNoPriorizados.direction === "asc" ? -1 : 1
        if (valueA > valueB) return sortStateNoPriorizados.direction === "asc" ? 1 : -1
        return 0
      })
    }

    setFilteredNoPriorizadosData(result)
  }, [noPriorizadosData, filterStateNoPriorizados, sortStateNoPriorizados, searchTermNoPriorizados])

  // Obtener columnas visibles
  const visibleColumns = allColumns.filter((col) => columnVisibility[col.key])

  // Funciones para manejar filtros y ordenamiento
  const clearAllFiltersPriorizados = () => {
    setFilterStatePriorizados({})
    setSearchTermPriorizados("")
  }

  const clearAllFiltersNoPriorizados = () => {
    setFilterStateNoPriorizados({})
    setSearchTermNoPriorizados("")
  }

  const handleFilterPriorizados = (column: string, value: string) => {
    setFilterStatePriorizados((prev) => ({ ...prev, [column]: value }))
  }

  const handleFilterNoPriorizados = (column: string, value: string) => {
    setFilterStateNoPriorizados((prev) => ({ ...prev, [column]: value }))
  }

  const toggleAllColumns = (visible: boolean) => {
    setColumnVisibility((prev) => {
      const newVisibility = { ...prev }
      allColumns.forEach((col) => {
        newVisibility[col.key] = visible
      })
      return newVisibility
    })
  }

  const toggleColumnVisibility = (columnKey: string) => {
    setColumnVisibility((prev) => ({
      ...prev,
      [columnKey]: !prev[columnKey],
    }))
  }

  const handleSortPriorizados = (column: string) => {
    setSortStatePriorizados((prev) => {
      if (prev.column === column) {
        if (prev.direction === "asc") {
          return { column, direction: "desc" }
        } else if (prev.direction === "desc") {
          return { column: null, direction: null }
        } else {
          return { column, direction: "asc" }
        }
      } else {
        return { column, direction: "asc" }
      }
    })
  }

  const handleSortNoPriorizados = (column: string) => {
    setSortStateNoPriorizados((prev) => {
      if (prev.column === column) {
        if (prev.direction === "asc") {
          return { column, direction: "desc" }
        } else if (prev.direction === "desc") {
          return { column: null, direction: null }
        } else {
          return { column, direction: "asc" }
        }
      } else {
        return { column, direction: "asc" }
      }
    })
  }

  const clearFilterPriorizados = (column: string) => {
    setFilterStatePriorizados((prev) => {
      const newState = { ...prev }
      delete newState[column]
      return newState
    })
  }

  const clearFilterNoPriorizados = (column: string) => {
    setFilterStateNoPriorizados((prev) => {
      const newState = { ...prev }
      delete newState[column]
      return newState
    })
  }

  // Agregar función para limpiar todos los filtros de ambas tablas
  const clearAllFilters = () => {
    setFilterStatePriorizados({})
    setSearchTermPriorizados("")
    setFilterStateNoPriorizados({})
    setSearchTermNoPriorizados("")
  }

  //Opciones para los select
  const opcionesDispersion = useMemo(
    () => [
      {
        descripcion: "Dispersión baja: Entre 15 y 30 minutos entre la vivienda y el centro de atención",
        nivelRiesgo: "BAJA",
        calificacion: 1,
      },
      {
        descripcion: "Dispersión media: Entre 30 y 60 minutos entre la vivienda y el centro de atención",
        nivelRiesgo: "MEDIA",
        calificacion: 2,
      },
      {
        descripcion: "Dispersión alta: Más de 60 minutos entre la vivienda y el centro de atención",
        nivelRiesgo: "ALTA",
        calificacion: 3,
      },
    ],
    [],
  )

  const opcionesNumeroAfiliados = useMemo(
    () => [
      {
        descripcion: "Territorio que registra menos de 2000 afiliados al régimen subsidiado",
        nivelRiesgo: "BAJA",
        calificacion: 1,
      },
      {
        descripcion: "Territorio que registra de 2000 a 5000 afiliados al régimen subsidiado",
        nivelRiesgo: "MEDIA",
        calificacion: 2,
      },
      {
        descripcion: "Territorio que registra más de 5000 afiliados al régimen subsidiado",
        nivelRiesgo: "ALTA",
        calificacion: 3,
      },
    ],
    [],
  )

  const opcionesZonaViolencia = useMemo(
    () => [
      { descripcion: "Territorio no registrado como zona de conflicto armado", nivelRiesgo: "BAJA", calificacion: 1 },
      {
        descripcion: "Territorio con presencia de grupos armados al margen de la ley",
        nivelRiesgo: "MEDIA",
        calificacion: 2,
      },
      {
        descripcion: "Territorio con alta presencia de grupos armados y desplazamiento forzado",
        nivelRiesgo: "ALTA",
        calificacion: 3,
      },
    ],
    [],
  )

  const opcionesAccesoServicios = useMemo(
    () => [
      { descripcion: "Territorio con acceso a servicios públicos básicos", nivelRiesgo: "BAJA", calificacion: 1 },
      {
        descripcion: "Territorio con acceso limitado a servicios públicos básicos",
        nivelRiesgo: "MEDIA",
        calificacion: 2,
      },
      { descripcion: "Territorio sin acceso a servicios públicos básicos", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  const opcionesAccesoTransporte = useMemo(
    () => [
      { descripcion: "Territorio con acceso a transporte público", nivelRiesgo: "BAJA", calificacion: 1 },
      { descripcion: "Territorio con acceso limitado a transporte público", nivelRiesgo: "MEDIA", calificacion: 2 },
      { descripcion: "Territorio sin acceso a transporte público", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  const opcionesConectividad = useMemo(
    () => [
      { descripcion: "Territorio con conectividad a internet", nivelRiesgo: "BAJA", calificacion: 1 },
      { descripcion: "Territorio con conectividad limitada a internet", nivelRiesgo: "MEDIA", calificacion: 2 },
      { descripcion: "Territorio sin conectividad a internet", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  const opcionesEventosInteres = useMemo(
    () => [
      { descripcion: "No se han reportado eventos de interés en salud pública", nivelRiesgo: "BAJA", calificacion: 1 },
      {
        descripcion: "Se han reportado eventos de interés en salud pública de baja severidad",
        nivelRiesgo: "MEDIA",
        calificacion: 2,
      },
      {
        descripcion: "Se han reportado eventos de interés en salud pública de alta severidad",
        nivelRiesgo: "ALTA",
        calificacion: 3,
      },
    ],
    [],
  )

  const opcionesPoblacionEventos = useMemo(
    () => [
      { descripcion: "Población sin eventos de seguimiento", nivelRiesgo: "BAJA", calificacion: 1 },
      { descripcion: "Población con eventos de seguimiento de baja severidad", nivelRiesgo: "MEDIA", calificacion: 2 },
      { descripcion: "Población con eventos de seguimiento de alta severidad", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  const opcionesPoblacionAltoCosto = useMemo(
    () => [
      { descripcion: "Población sin enfermedades de alto costo", nivelRiesgo: "BAJA", calificacion: 1 },
      {
        descripcion: "Población con enfermedades de alto costo de baja complejidad",
        nivelRiesgo: "MEDIA",
        calificacion: 2,
      },
      {
        descripcion: "Población con enfermedades de alto costo de alta complejidad",
        nivelRiesgo: "ALTA",
        calificacion: 3,
      },
    ],
    [],
  )

  const opcionesDisponibilidadRed = useMemo(
    () => [
      { descripcion: "Red de servicios disponible", nivelRiesgo: "BAJA", calificacion: 1 },
      { descripcion: "Red de servicios con limitaciones", nivelRiesgo: "MEDIA", calificacion: 2 },
      { descripcion: "Red de servicios no disponible", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  const opcionesCoberturas = useMemo(
    () => [
      { descripcion: "Coberturas de atención adecuadas", nivelRiesgo: "BAJA", calificacion: 1 },
      { descripcion: "Coberturas de atención con limitaciones", nivelRiesgo: "MEDIA", calificacion: 2 },
      { descripcion: "Coberturas de atención no adecuadas", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  const opcionesConcurrencia = useMemo(
    () => [
      { descripcion: "Concurrencia con otros programas", nivelRiesgo: "BAJA", calificacion: 1 },
      { descripcion: "Concurrencia limitada con otros programas", nivelRiesgo: "MEDIA", calificacion: 2 },
      { descripcion: "Sin concurrencia con otros programas", nivelRiesgo: "ALTA", calificacion: 3 },
    ],
    [],
  )

  // Añadir estas opciones justo después de opcionesConcurrencia
  const opcionesCondicionFamilia = useMemo(
    () => [
      {
        descripcion: "Vivienda que no cuenta con servicios públicos básicos",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Hacinamiento crítico (3 o más personas por habitación)",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Familia con más de 3 niños menores de 5 años",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Familia con más de 2 gestantes",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Familia con más de 3 adultos mayores",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Familia con personas con discapacidad severa",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Familia con personas con enfermedades crónicas descompensadas",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Familia con mujeres cabeza de hogar sin redes de apoyo",
        nivelRiesgo: "ALTA",
        calificacion: 5,
      },
      {
        descripcion: "Vivienda con algunos servicios públicos básicos",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Hacinamiento moderado (2-3 personas por habitación)",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Familia con 2-3 niños menores de 5 años",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Familia con 1-2 gestantes",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Familia con 1-3 adultos mayores",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Familia con personas con discapacidad moderada",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Familia con personas con enfermedades crónicas controladas",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Familia con mujeres cabeza de hogar con algunas redes de apoyo",
        nivelRiesgo: "MEDIA",
        calificacion: 3,
      },
      {
        descripcion: "Vivienda con todos los servicios públicos básicos",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Sin hacinamiento (menos de 2 personas por habitación)",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Familia con menos de 2 niños menores de 5 años",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Familia sin gestantes",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Familia sin adultos mayores",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Familia sin personas con discapacidad",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Familia sin personas con enfermedades crónicas",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
      {
        descripcion: "Familia con condiciones socioeconómicas estables",
        nivelRiesgo: "BAJO",
        calificacion: 1,
      },
    ],
    [],
  )

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 px-10 pt-10 pb-6">
        {/* Sección del encabezado */}
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Gestión de Priorización</h1>
            <p className="text-muted-foreground text-xs">
              Evalúe y gestione la priorización de pacientes según criterios de riesgo.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs"
              onClick={clearAllFilters}
              disabled={
                Object.keys(filterStatePriorizados).length === 0 &&
                Object.keys(filterStateNoPriorizados).length === 0 &&
                !searchTermPriorizados &&
                !searchTermNoPriorizados
              }
            >
              Limpiar filtros
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 text-xs">
                  <span>Columnas visibles</span>
                  <SlidersHorizontal className="h-3 w-3 ml-2" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 max-h-[400px] overflow-y-auto p-3">
                <div className="grid gap-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-sm">Mostrar columnas</h4>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAllColumns(true)}
                        className="h-7 text-xs"
                      >
                        Todas
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAllColumns(false)}
                        className="h-7 text-xs"
                      >
                        Ninguna
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {allColumns.map((column) => (
                      <div key={column.key} className="flex items-center space-x-2">
                        <Checkbox
                          id={`column-${column.key}`}
                          checked={columnVisibility[column.key]}
                          onCheckedChange={() => toggleColumnVisibility(column.key)}
                        />
                        <Label htmlFor={`column-${column.key}`} className="text-xs">
                          {column.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Sección de registros no priorizados */}
        <div className="mb-6">
          <div className="mb-4">
            <h2 className="text-base font-semibold mb-2">Registros Pendientes por Priorizar</h2>
          </div>

          <div className="rounded-md border overflow-hidden">
            <div className="overflow-y-auto" style={{ maxHeight: "350px" }}>
              <Table>
                {/* Sección de la tabla de registros no priorizados */}
                <TableHeader className="sticky top-0 bg-white z-10">
                  <TableRow className="hover:bg-transparent">
                    {visibleColumns
                      .filter(
                        (column) =>
                          !["totalNivelRiesgoTerritorio", "nivelRiesgoCondicionFamilia", "prioridadFinal"].includes(
                            column.key,
                          ),
                      )
                      .map((column) => (
                        <TableHead
                          key={column.key}
                          className={`whitespace-nowrap py-0.5 px-1 text-xs ${filterStateNoPriorizados[column.key] ? "bg-blue-50" : ""}`}
                        >
                          <div className="flex items-center gap-0.5">
                            <button
                              className="flex items-center gap-0.5 hover:text-primary"
                              onClick={() => handleSortNoPriorizados(column.key)}
                            >
                              {column.label}
                              {sortStateNoPriorizados.column === column.key ? (
                                sortStateNoPriorizados.direction === "asc" ? (
                                  <ArrowUp className="h-2.5 w-2.5" />
                                ) : sortStateNoPriorizados.direction === "desc" ? (
                                  <ArrowDown className="h-2.5 w-2.5" />
                                ) : (
                                  <ArrowUpDown className="h-2.5 w-2.5" />
                                )
                              ) : (
                                <ArrowUpDown className="h-2.5 w-2.5 opacity-20" />
                              )}
                            </button>

                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className={`h-4 w-4 p-0 ml-0.5 ${filterStateNoPriorizados[column.key] ? "text-blue-600" : ""}`}
                                >
                                  <Filter className="h-2.5 w-2.5" />
                                  <span className="sr-only">Filtrar {column.label}</span>
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-60 p-3" align="start">
                                <div className="space-y-2">
                                  <h4 className="font-medium text-sm">Filtrar por {column.label}</h4>
                                  <Input
                                    placeholder={`Buscar ${column.label.toLowerCase()}`}
                                    className="h-8 text-sm"
                                    value={filterStateNoPriorizados[column.key] || ""}
                                    onChange={(e) => handleFilterNoPriorizados(column.key, e.target.value)}
                                  />
                                  <div className="max-h-[200px] overflow-y-auto">
                                    {getUniqueValues(noPriorizadosData, column.key).map((value) => (
                                      <div key={value} className="flex items-center space-x-2 py-1">
                                        <Checkbox
                                          id={`${column.key}-${value}-no-priorizado`}
                                          checked={filterStateNoPriorizados[column.key] === value}
                                          onCheckedChange={(checked) => {
                                            if (checked) {
                                              handleFilterNoPriorizados(column.key, value)
                                            } else if (filterStateNoPriorizados[column.key] === value) {
                                              clearFilterNoPriorizados(column.key)
                                            }
                                          }}
                                        />
                                        <Label
                                          htmlFor={`column-${column.key}-${value}-no-priorizado`}
                                          className="text-xs"
                                        >
                                          {value}
                                        </Label>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </PopoverContent>
                            </Popover>

                            {filterStateNoPriorizados[column.key] && (
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 ml-0.5"></div>
                                  </TooltipTrigger>
                                  <TooltipContent side="top">
                                    <p className="text-xs">Filtrado por: {filterStateNoPriorizados[column.key]}</p>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => clearFilterNoPriorizados(column.key)}
                                      className="h-5 px-1 text-xs mt-1"
                                    >
                                      Quitar filtro
                                    </Button>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            )}
                          </div>
                        </TableHead>
                      ))}
                    <TableHead className="text-right whitespace-nowrap py-1 px-2 sticky right-0 bg-white">
                      Acciones
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedNoPriorizadosData.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={
                          visibleColumns.filter(
                            (column) =>
                              !["totalNivelRiesgoTerritorio", "nivelRiesgoCondicionFamilia", "prioridadFinal"].includes(
                                column.key,
                              ),
                          ).length + 1
                        }
                        className="h-20 text-center"
                      >
                        No se encontraron registros pendientes por priorizar.
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedNoPriorizadosData.map((item) => (
                      <TableRow
                        key={item.id}
                        className="h-5 hover:bg-muted/30 cursor-pointer text-xs"
                        onClick={() => handleRowClickNoPriorizado(item)}
                      >
                        {visibleColumns
                          .filter(
                            (column) =>
                              !["totalNivelRiesgoTerritorio", "nivelRiesgoCondicionFamilia", "prioridadFinal"].includes(
                                column.key,
                              ),
                          )
                          .map((column) => (
                            <TableCell key={column.key} className="py-0 px-1">
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <div className="max-w-[200px] truncate">
                                      {item[column.key as keyof typeof item]}
                                    </div>
                                  </TooltipTrigger>
                                  <TooltipContent side="top" className="max-w-sm">
                                    {item[column.key as keyof typeof item]}
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </TableCell>
                          ))}
                        <TableCell className="text-right py-0 px-1 sticky right-0 bg-white">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-4 px-1 text-xs"
                            onClick={() => handlePriorizar(item)}
                          >
                            <Plus className="h-2.5 w-2.5 mr-1" />
                            Priorizar
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2 mb-4">
            <div className="text-xs text-muted-foreground">
              Mostrando <strong>{paginatedNoPriorizadosData.length}</strong> de{" "}
              <strong>{filteredNoPriorizadosData.length}</strong> registros pendientes
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChangeNoPriorizados(pageNoPriorizados - 1)}
                disabled={pageNoPriorizados === 1}
                className="h-6 w-6 p-0"
                variant="outline"
                size="sm"
                onClick={() => handlePageChangeNoPriorizados(pageNoPriorizados - 1)}
                disabled={pageNoPriorizados === 1}
                className="h-6 w-6 p-0"
              >
                <span className="sr-only">Página anterior</span>
                <ChevronLeft className="h-3 w-3" />
              </Button>
              {Array.from({ length: totalPagesNoPriorizados }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={pageNoPriorizados === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChangeNoPriorizados(page)}
                  className="h-6 w-6 p-0 text-xs"
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChangeNoPriorizados(pageNoPriorizados + 1)}
                disabled={pageNoPriorizados === totalPagesNoPriorizados}
                className="h-6 w-6 p-0"
              >
                <span className="sr-only">Página siguiente</span>
                <ChevronRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Sección de registros priorizados */}
        <div>
          <div className="mb-4">
            <h2 className="text-base font-semibold mb-2">Registros Priorizados</h2>
          </div>

          <div className="rounded-md border overflow-hidden">
            <div className="overflow-y-auto" style={{ maxHeight: "350px" }}>
              <Table>
                {/* Sección de la tabla de registros priorizados */}
                <TableHeader className="sticky top-0 bg-white z-10">
                  <TableRow className="hover:bg-transparent">
                    {visibleColumns.map((column) => (
                      <TableHead
                        key={column.key}
                        className={`whitespace-nowrap py-0.5 px-1 text-xs ${filterStatePriorizados[column.key] ? "bg-blue-50" : ""}`}
                      >
                        <div className="flex items-center gap-0.5">
                          <button
                            className="flex items-center gap-0.5 hover:text-primary"
                            onClick={() => handleSortPriorizados(column.key)}
                          >
                            {column.label}
                            {sortStatePriorizados.column === column.key ? (
                              sortStatePriorizados.direction === "asc" ? (
                                <ArrowUp className="h-2.5 w-2.5" />
                              ) : sortStatePriorizados.direction === "desc" ? (
                                <ArrowDown className="h-2.5 w-2.5" />
                              ) : (
                                <ArrowUpDown className="h-2.5 w-2.5" />
                              )
                            ) : (
                              <ArrowUpDown className="h-2.5 w-2.5 opacity-20" />
                            )}
                          </button>

                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className={`h-4 w-4 p-0 ml-0.5 ${filterStatePriorizados[column.key] ? "text-blue-600" : ""}`}
                              >
                                <Filter className="h-2.5 w-2.5" />
                                <span className="sr-only">Filtrar {column.label}</span>
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-60 p-3" align="start">
                              <div className="space-y-2">
                                <h4 className="font-medium text-sm">Filtrar por {column.label}</h4>
                                <Input
                                  placeholder={`Buscar ${column.label.toLowerCase()}`}
                                  className="h-8 text-sm"
                                  value={filterStatePriorizados[column.key] || ""}
                                  onChange={(e) => handleFilterPriorizados(column.key, e.target.value)}
                                />
                                <div className="max-h-[200px] overflow-y-auto">
                                  {getUniqueValues(priorizadosData, column.key).map((value) => (
                                    <div key={value} className="flex items-center space-x-2 py-1">
                                      <Checkbox
                                        id={`${column.key}-${value}-priorizado`}
                                        checked={filterStatePriorizados[column.key] === value}
                                        onCheckedChange={(checked) => {
                                          if (checked) {
                                            handleFilterPriorizados(column.key, value)
                                          } else if (filterStatePriorizados[column.key] === value) {
                                            clearFilterPriorizados(column.key)
                                          }
                                        }}
                                      />
                                      <Label htmlFor={`column-${column.key}-${value}-priorizado`} className="text-xs">
                                        {column.label}
                                      </Label>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </PopoverContent>
                          </Popover>

                          {filterStatePriorizados[column.key] && (
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="h-1.5 w-1.5 rounded-full bg-blue-500 ml-0.5"></div>
                                </TooltipTrigger>
                                <TooltipContent side="top">
                                  <p className="text-xs">Filtrado por: {filterStatePriorizados[column.key]}</p>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => clearFilterPriorizados(column.key)}
                                    className="h-5 px-1 text-xs mt-1"
                                  >
                                    Quitar filtro
                                  </Button>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          )}
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedPriorizadosData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={visibleColumns.length} className="h-20 text-center">
                        No se encontraron registros priorizados.
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedPriorizadosData.map((item) => (
                      <TableRow
                        key={item.id}
                        className="h-5 hover:bg-muted/30 cursor-pointer text-xs"
                        onClick={() => handleRowClick(item)}
                      >
                        {visibleColumns.map((column) => (
                          <TableCell key={column.key} className="py-0 px-1">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div className="max-w-[200px] truncate">
                                    {column.key === "prioridadFinal" ? (
                                      <Badge
                                        variant={
                                          item.prioridadFinal === "ALTA"
                                            ? "destructive"
                                            : item.prioridadFinal === "MEDIA"
                                              ? "default"
                                              : "outline"
                                        }
                                        className={`${
                                          item.prioridadFinal === "ALTA"
                                            ? "bg-red-500"
                                            : item.prioridadFinal === "MEDIA"
                                              ? "bg-amber-500"
                                              : "bg-green-500 text-white"
                                        } text-[0.65rem] px-1 py-0 h-4`}
                                      >
                                        {item.prioridadFinal === "ALTA" && <AlertTriangle className="h-2 w-2 mr-0.5" />}
                                        {item.prioridadFinal === "MEDIA" && <AlertCircle className="h-2 w-2 mr-0.5" />}
                                        {item.prioridadFinal === "BAJA" && <CheckCircle2 className="h-2 w-2 mr-0.5" />}
                                        {item.prioridadFinal}
                                      </Badge>
                                    ) : column.key === "totalNivelRiesgoTerritorio" ||
                                      column.key === "nivelRiesgoCondicionFamilia" ? (
                                      <Badge
                                        variant={
                                          item[column.key as keyof typeof item] === "ALTA"
                                            ? "destructive"
                                            : item[column.key as keyof typeof item] === "MEDIA"
                                              ? "default"
                                              : "outline"
                                        }
                                        className={`${
                                          item[column.key as keyof typeof item] === "ALTA"
                                            ? "bg-red-500"
                                            : item[column.key as keyof typeof item] === "MEDIA"
                                              ? "bg-amber-500"
                                              : "bg-green-500 text-white"
                                        } text-[0.65rem] px-1 py-0 h-4`}
                                      >
                                        {item[column.key as keyof typeof item]}
                                      </Badge>
                                    ) : (
                                      item[column.key as keyof typeof item]
                                    )}
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="max-w-sm">
                                  {item[column.key as keyof typeof item]}
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2 mb-4">
            <div className="text-xs text-muted-foreground">
              Mostrando <strong>{paginatedPriorizadosData.length}</strong> de{" "}
              <strong>{filteredPriorizadosData.length}</strong> registros priorizados
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChangePriorizados(pagePriorizados - 1)}
                disabled={pagePriorizados === 1}
                className="h-6 w-6 p-0"
              >
                <span className="sr-only">Página anterior</span>
                <ChevronLeft className="h-3 w-3" />
              </Button>
              {Array.from({ length: totalPagesPriorizados }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={pagePriorizados === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChangePriorizados(page)}
                  className="h-6 w-6 p-0 text-xs"
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChangePriorizados(pagePriorizados + 1)}
                disabled={pagePriorizados === totalPagesPriorizados}
                className="h-6 w-6 p-0"
              >
                <span className="sr-only">Página siguiente</span>
                <ChevronRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Modal de detalles de priorización */}
      <Dialog open={isDetailModalOpen} onOpenChange={setIsDetailModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col">
          <DialogHeader>
            <DialogTitle className="text-xl">Detalle de Priorización</DialogTitle>
            <DialogDescription>Información detallada de la evaluación de priorización del paciente.</DialogDescription>
          </DialogHeader>

          {selectedRecord && (
            <>
              <div className="flex-grow overflow-y-auto pr-2 pb-16">
                <div className="mb-6 flex items-center gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">
                      {isEditMode ? (
                        <div className="flex gap-2">
                          <Input
                            value={editedRecord.primerNombre}
                            onChange={(e) => handleInputChange("primerNombre", e.target.value)}
                            className="w-32"
                          />
                          <Input
                            value={editedRecord.segundoNombre}
                            onChange={(e) => handleInputChange("segundoNombre", e.target.value)}
                            className="w-32"
                          />
                          <Input
                            value={editedRecord.primerApellido}
                            onChange={(e) => handleInputChange("primerApellido", e.target.value)}
                            className="w-32"
                          />
                          <Input
                            value={editedRecord.segundoApellido}
                            onChange={(e) => handleInputChange("segundoApellido", e.target.value)}
                            className="w-32"
                          />
                        </div>
                      ) : (
                        <>
                          {selectedRecord.primerNombre} {selectedRecord.segundoNombre} {selectedRecord.primerApellido}{" "}
                          {selectedRecord.segundoApellido}
                        </>
                      )}
                    </h2>
                    <p className="text-muted-foreground">
                      {isEditMode ? (
                        <div className="flex gap-2 mt-2">
                          <Select
                            value={editedRecord.tipoIdentificacion}
                            onChange={(value) => handleInputChange("tipoIdentificacion", value)}
                          >
                            <SelectTrigger className="w-40">
                              <SelectValue placeholder="Tipo ID" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                              <SelectItem value="TI">Tarjeta de Identidad</SelectItem>
                              <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                              <SelectItem value="PA">Pasaporte</SelectItem>
                            </SelectContent>
                          </Select>
                          <Input
                            value={editedRecord.numeroIdentificacion}
                            onChange={(e) => handleInputChange("numeroIdentificacion", e.target.value)}
                            className="w-40"
                          />
                          <span className="flex items-center">| Código Familia:</span>
                          <Input
                            value={editedRecord.codigoFamilia}
                            onChange={(e) => handleInputChange("codigoFamilia", e.target.value)}
                            className="w-40"
                          />
                        </div>
                      ) : (
                        <>
                          {selectedRecord.tipoIdentificacion}: {selectedRecord.numeroIdentificacion} | Código Familia:{" "}
                          {selectedRecord.codigoFamilia}
                        </>
                      )}
                    </p>
                  </div>
                  <Badge
                    variant={
                      selectedRecord.prioridadFinal === "ALTA"
                        ? "destructive"
                        : selectedRecord.prioridadFinal === "MEDIA"
                          ? "default"
                          : "outline"
                    }
                    className={
                      selectedRecord.prioridadFinal === "ALTA"
                        ? "bg-red-500"
                        : selectedRecord.prioridadFinal === "MEDIA"
                          ? "bg-amber-500"
                          : "bg-green-500 text-white"
                    }
                  >
                    {selectedRecord.prioridadFinal === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
                    {selectedRecord.prioridadFinal === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
                    {selectedRecord.prioridadFinal === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                    Prioridad {selectedRecord.prioridadFinal}
                  </Badge>
                </div>

                <Tabs value={activeDetailTab} onValueChange={setActiveDetailTab} className="mb-8">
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
                              <dd>
                                {isEditMode ? (
                                  <Select
                                    value={editedRecord.tipoIdentificacion}
                                    onChange={(value) => handleInputChange("tipoIdentificacion", value)}
                                  >
                                    <SelectTrigger className="h-8">
                                      <SelectValue placeholder="Tipo ID" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                                      <SelectItem value="TI">Tarjeta de Identidad</SelectItem>
                                      <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                                      <SelectItem value="PA">Pasaporte</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  selectedRecord.tipoIdentificacion
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Número de Identificación:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.numeroIdentificacion}
                                    onChange={(e) => handleInputChange("numeroIdentificacion", e.target.value)}
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.numeroIdentificacion
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Nombre Completo:</dt>
                              <dd>
                                {isEditMode ? (
                                  <div className="grid grid-cols-2 gap-1">
                                    <Input
                                      value={editedRecord.primerNombre}
                                      onChange={(e) => handleInputChange("primerNombre", e.target.value)}
                                      className="h-8 mb-1"
                                      placeholder="Primer nombre"
                                    />
                                    <Input
                                      value={editedRecord.segundoNombre}
                                      onChange={(e) => handleInputChange("segundoNombre", e.target.value)}
                                      className="h-8 mb-1"
                                      placeholder="Segundo nombre"
                                    />
                                    <Input
                                      value={editedRecord.primerApellido}
                                      onChange={(e) => handleInputChange("primerApellido", e.target.value)}
                                      className="h-8"
                                      placeholder="Primer apellido"
                                    />
                                    <Input
                                      value={editedRecord.segundoApellido}
                                      onChange={(e) => handleInputChange("segundoApellido", e.target.value)}
                                      className="h-8"
                                      placeholder="Segundo apellido"
                                    />
                                  </div>
                                ) : (
                                  <>
                                    {selectedRecord.primerNombre} {selectedRecord.segundoNombre}{" "}
                                    {selectedRecord.primerApellido} {selectedRecord.segundoApellido}
                                  </>
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Tipo de Usuario:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Select
                                    value={editedRecord.tipoUsuario}
                                    onChange={(value) => handleInputChange("tipoUsuario", value)}
                                  >
                                    <SelectTrigger className="h-8">
                                      <SelectValue placeholder="Tipo de Usuario" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Cotizante">Cotizante</SelectItem>
                                      <SelectItem value="Beneficiario">Beneficiario</SelectItem>
                                      <SelectItem value="Subsidiado">Subsidiado</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  selectedRecord.tipoUsuario
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Código de Familia:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.codigoFamilia}
                                    onChange={(e) => handleInputChange("codigoFamilia", e.target.value)}
                                    className
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.codigoFamilia
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Edad:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    type="number"
                                    value={editedRecord.edad}
                                    onChange={(e) => handleInputChange("edad", Number.parseInt(e.target.value))}
                                    className="h-8 w-20"
                                  />
                                ) : (
                                  `${selectedRecord.edad} años`
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Ciclo de Vida:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Select
                                    value={editedRecord.cicloVida}
                                    onChange={(value) => handleInputChange("cicloVida", value)}
                                  >
                                    <SelectTrigger className="h-8">
                                      <SelectValue placeholder="Ciclo de Vida" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="Primera infancia">Primera infancia</SelectItem>
                                      <SelectItem value="Infancia">Infancia</SelectItem>
                                      <SelectItem value="Adolescencia">Adolescencia</SelectItem>
                                      <SelectItem value="Juventud">Juventud</SelectItem>
                                      <SelectItem value="Adultez">Adultez</SelectItem>
                                      <SelectItem value="Vejez">Vejez</SelectItem>
                                    </SelectContent>
                                  </Select>
                                ) : (
                                  selectedRecord.cicloVida
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Teléfono de Contacto:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.telefonoContacto}
                                    onChange={(e) => handleInputChange("telefonoContacto", e.target.value)}
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.telefonoContacto
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Correo Electrónico:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.correoElectronico || ""}
                                    onChange={(e) => handleInputChange("correoElectronico", e.target.value)}
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.correoElectronico || "No registrado"
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Dirección:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.direccionResidencia}
                                    onChange={(e) => handleInputChange("direccionResidencia", e.target.value)}
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.direccionResidencia
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Barrio/Vereda:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.barrio || ""}
                                    onChange={(e) => handleInputChange("barrio", e.target.value)}
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.barrio || "No registrado"
                                )}
                              </dd>
                            </div>
                            <div className="grid grid-cols-2 gap-1">
                              <dt className="font-medium text-muted-foreground">Municipio:</dt>
                              <dd>
                                {isEditMode ? (
                                  <Input
                                    value={editedRecord.municipio}
                                    onChange={(e) => handleInputChange("municipio", e.target.value)}
                                    className="h-8"
                                  />
                                ) : (
                                  selectedRecord.municipio
                                )}
                              </dd>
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
                            {isEditMode ? (
                              <Select
                                value={editedRecord.prioridadFinal}
                                onChange={(value) => handleInputChange("prioridadFinal", value)}
                              >
                                <SelectTrigger className="w-40">
                                  <SelectValue placeholder="Prioridad" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="ALTA">Alta</SelectItem>
                                  <SelectItem value="MEDIA">Media</SelectItem>
                                  <SelectItem value="BAJA">Baja</SelectItem>
                                </SelectContent>
                              </Select>
                            ) : (
                              <Badge
                                variant={
                                  selectedRecord.prioridadFinal === "ALTA"
                                    ? "destructive"
                                    : selectedRecord.prioridadFinal === "MEDIA"
                                      ? "default"
                                      : "outline"
                                }
                                className={
                                  selectedRecord.prioridadFinal === "ALTA"
                                    ? "bg-red-500"
                                    : selectedRecord.prioridadFinal === "MEDIA"
                                      ? "bg-amber-500"
                                      : "bg-green-500 text-white"
                                }
                              >
                                {selectedRecord.prioridadFinal === "ALTA" && <AlertTriangle className="h-3 w-3 mr-1" />}
                                {selectedRecord.prioridadFinal === "MEDIA" && <AlertCircle className="h-3 w-3 mr-1" />}
                                {selectedRecord.prioridadFinal === "BAJA" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                                Prioridad {selectedRecord.prioridadFinal}
                              </Badge>
                            )}
                          </div>

                          <div className="mb-6">
                            <h3 className="text-lg font-semibold mb-2">Riesgo Territorio</h3>
                            {isEditMode ? (
                              <div className="space-y-2">
                                <Select
                                  value={editedRecord.totalNivelRiesgoTerritorio}
                                  onChange={(value) => handleInputChange("totalNivelRiesgoTerritorio", value)}
                                >
                                  <SelectTrigger className="w-40">
                                    <SelectValue placeholder="Nivel de Riesgo" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="ALTA">Alta</SelectItem>
                                    <SelectItem value="MEDIA">Media</SelectItem>
                                    <SelectItem value="BAJA">Baja</SelectItem>
                                  </SelectContent>
                                </Select>
                                <div className="flex items-center gap-2">
                                  <span>Calificación:</span>
                                  <Input
                                    type="number"
                                    value={editedRecord.totalCalificacionTerritorio}
                                    onChange={(e) =>
                                      handleInputChange("totalCalificacionTerritorio", Number.parseInt(e.target.value))
                                    }
                                    className="h-8 w-20"
                                  />
                                  <span>puntos</span>
                                </div>
                              </div>
                            ) : (
                              <>
                                <Badge
                                  variant={
                                    selectedRecord.totalNivelRiesgoTerritorio === "ALTA"
                                      ? "destructive"
                                      : selectedRecord.totalNivelRiesgoTerritorio === "MEDIA"
                                        ? "default"
                                        : "outline"
                                  }
                                  className={
                                    selectedRecord.totalNivelRiesgoTerritorio === "ALTA"
                                      ? "bg-red-500"
                                      : selectedRecord.totalNivelRiesgoTerritorio === "MEDIA"
                                        ? "bg-amber-500"
                                        : "bg-green-500 text-white"
                                  }
                                >
                                  {selectedRecord.totalNivelRiesgoTerritorio}
                                </Badge>
                                <p className="text-sm text-muted-foreground mt-1">
                                  Calificación: {selectedRecord.totalCalificacionTerritorio} puntos
                                </p>
                              </>
                            )}
                          </div>

                          <div>
                            <h3 className="text-lg font-semibold mb-2">Riesgo Familia</h3>
                            {isEditMode ? (
                              <div className="space-y-2">
                                <Select
                                  value={editedRecord.nivelRiesgoCondicionFamilia}
                                  onChange={(value) => handleInputChange("nivelRiesgoCondicionFamilia", value)}
                                >
                                  <SelectTrigger className="w-40">
                                    <SelectValue placeholder="Nivel de Riesgo" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="ALTA">Alta</SelectItem>
                                    <SelectItem value="MEDIA">Media</SelectItem>
                                    <SelectItem value="BAJA">Baja</SelectItem>
                                  </SelectContent>
                                </Select>
                                <div className="flex items-center gap-2">
                                  <span>Calificación:</span>
                                  <Input
                                    type="number"
                                    value={editedRecord.calificacionCondicionFamilia}
                                    onChange={(e) =>
                                      handleInputChange("calificacionCondicionFamilia", Number.parseInt(e.target.value))
                                    }
                                    className="h-8 w-20"
                                  />
                                  <span>puntos</span>
                                </div>
                                <div>
                                  <Textarea
                                    value={editedRecord.condicionFamilia}
                                    onChange={(e) => handleInputChange("condicionFamilia", e.target.value)}
                                    className="mt-2"
                                    rows={3}
                                  />
                                </div>
                              </div>
                            ) : (
                              <>
                                <Badge
                                  variant={
                                    selectedRecord.nivelRiesgoCondicionFamilia === "ALTA"
                                      ? "destructive"
                                      : selectedRecord.nivelRiesgoCondicionFamilia === "MEDIA"
                                        ? "default"
                                        : "outline"
                                  }
                                  className={
                                    selectedRecord.nivelRiesgoCondicionFamilia === "ALTA"
                                      ? "bg-red-500"
                                      : selectedRecord.nivelRiesgoCondicionFamilia === "MEDIA"
                                        ? "bg-amber-500"
                                        : "bg-green-500 text-white"
                                  }
                                >
                                  {selectedRecord.nivelRiesgoCondicionFamilia}
                                </Badge>
                                <p className="text-sm text-muted-foreground mt-1">
                                  Calificación: {selectedRecord.calificacionCondicionFamilia} puntos
                                </p>
                                <p className="text-sm mt-2">{selectedRecord.condicionFamilia}</p>
                              </>
                            )}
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
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.dispersion}
                                        onValueChange={(value) => {
                                          // Buscar el nivel de riesgo y calificación correspondiente
                                          const opcion = opcionesDispersion.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("dispersion", value)
                                            handleInputChange("nivelRiesgoDispersion", opcion.nivelRiesgo)
                                            handleInputChange("calificacionDispersion", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.dispersion
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoDispersion === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoDispersion === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoDispersion === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoDispersion}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">{editedRecord.calificacionDispersion}</TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Número de afiliados</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.numeroAfiliados}
                                        onValueChange={(value) => {
                                          const opcion = opcionesNumeroAfiliados.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("numeroAfiliados", value)
                                            handleInputChange("nivelRiesgoNumeroAfiliados", opcion.nivelRiesgo)
                                            handleInputChange("calificacionNumeroAfiliados", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.numeroAfiliados
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoNumeroAfiliados === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoNumeroAfiliados === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoNumeroAfiliados === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoNumeroAfiliados}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionNumeroAfiliados}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Zona de violencia o conflicto armado</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.zonaViolencia}
                                        onValueChange={(value) => {
                                          const opcion = opcionesZonaViolencia.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("zonaViolencia", value)
                                            handleInputChange("nivelRiesgoZonaViolencia", opcion.nivelRiesgo)
                                            handleInputChange("calificacionZonaViolencia", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.zonaViolencia
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoZonaViolencia === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoZonaViolencia === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoZonaViolencia === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoZonaViolencia}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionZonaViolencia}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Acceso a servicios públicos</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.accesoServicios}
                                        onValueChange={(value) => {
                                          const opcion = opcionesAccesoServicios.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("accesoServicios", value)
                                            handleInputChange("nivelRiesgoAccesoServicios", opcion.nivelRiesgo)
                                            handleInputChange("calificacionAccesoServicios", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.accesoServicios
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoAccesoServicios === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoAccesoServicios === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoAccesoServicios === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoAccesoServicios}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionAccesoServicios}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Acceso a transporte</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.accesoTransporte}
                                        onValueChange={(value) => {
                                          const opcion = opcionesAccesoTransporte.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("accesoTransporte", value)
                                            handleInputChange("nivelRiesgoAccesoTransporte", opcion.nivelRiesgo)
                                            handleInputChange("calificacionAccesoTransporte", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.accesoTransporte
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoAccesoTransporte === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoAccesoTransporte === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoAccesoTransporte === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoAccesoTransporte}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionAccesoTransporte}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Conectividad</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.conectividad}
                                        onValueChange={(value) => {
                                          const opcion = opcionesConectividad.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("conectividad", value)
                                            handleInputChange("nivelRiesgoConectividad", opcion.nivelRiesgo)
                                            handleInputChange("calificacionConectividad", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.conectividad
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoConectividad === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoConectividad === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoConectividad === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoConectividad}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">{editedRecord.calificacionConectividad}</TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Eventos de interés público en salud</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.eventosInteres}
                                        onValueChange={(value) => {
                                          const opcion = opcionesEventosInteres.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("eventosInteres", value)
                                            handleInputChange("nivelRiesgoEventosInteres", opcion.nivelRiesgo)
                                            handleInputChange("calificacionEventosInteres", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.eventosInteres
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoEventosInteres === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoEventosInteres === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoEventosInteres === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoEventosInteres}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionEventosInteres}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Población con eventos de seguimiento</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.poblacionEventos}
                                        onValueChange={(value) => {
                                          const opcion = opcionesPoblacionEventos.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("poblacionEventos", value)
                                            handleInputChange("nivelRiesgoPoblacionEventos", opcion.nivelRiesgo)
                                            handleInputChange("calificacionPoblacionEventos", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.poblacionEventos
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoPoblacionEventos === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoPoblacionEventos === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoPoblacionEventos === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoPoblacionEventos}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionPoblacionEventos}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">
                                    Población con enfermedades de alto costo
                                  </TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.poblacionAltoCosto}
                                        onValueChange={(value) => {
                                          const opcion = opcionesPoblacionAltoCosto.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("poblacionAltoCosto", value)
                                            handleInputChange("nivelRiesgoPoblacionAltoCosto", opcion.nivelRiesgo)
                                            handleInputChange("calificacionPoblacionAltoCosto", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.poblacionAltoCosto
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoPoblacionAltoCosto === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoPoblacionAltoCosto === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoPoblacionAltoCosto === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoPoblacionAltoCosto}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionPoblacionAltoCosto}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">Disponibilidad de la red</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.disponibilidadRed}
                                        onValueChange={(value) => {
                                          const opcion = opcionesDisponibilidadRed.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("disponibilidadRed", value)
                                            handleInputChange("nivelRiesgoDisponibilidadRed", opcion.nivelRiesgo)
                                            handleInputChange("calificacionDisponibilidadRed", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.disponibilidadRed
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoDisponibilidadRed === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoDisponibilidadRed === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoDisponibilidadRed === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoDisponibilidadRed}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionDisponibilidadRed}
                                  </TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">
                                    Coberturas de las atenciones para la promoción de la salud
                                  </TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.coberturas}
                                        onValueChange={(value) => {
                                          const opcion = opcionesCoberturas.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("coberturas", value)
                                            handleInputChange("nivelRiesgoCoberturas", opcion.nivelRiesgo)
                                            handleInputChange("calificacionCoberturas", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.coberturas
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoCoberturas === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoCoberturas === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoCoberturas === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoCoberturas}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">{editedRecord.calificacionCoberturas}</TableCell>
                                </TableRow>

                                <TableRow>
                                  <TableCell className="font-medium">
                                    Concurrencia de otros programas sectoriales e intersectoriales
                                  </TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.concurrencia}
                                        onValueChange={(value) => {
                                          const opcion = opcionesConcurrencia.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("concurrencia", value)
                                            handleInputChange("nivelRiesgoConcurrencia", opcion.nivelRiesgo)
                                            handleInputChange("calificacionConcurrencia", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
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
                                    ) : (
                                      editedRecord.concurrencia
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoConcurrencia === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoConcurrencia === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoConcurrencia === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoConcurrencia}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">{editedRecord.calificacionConcurrencia}</TableCell>
                                </TableRow>
                              </TableBody>
                            </Table>
                          </div>

                          <div className="mt-8 p-4 border rounded-md bg-slate-50">
                            <div className="flex justify-between items-center mb-2">
                              <h3 className="font-medium">Resultado Territorio</h3>
                              <Badge
                                variant={
                                  editedRecord.totalNivelRiesgoTerritorio === "ALTO"
                                    ? "destructive"
                                    : editedRecord.totalNivelRiesgoTerritorio === "MEDIA"
                                      ? "default"
                                      : "outline"
                                }
                                className={
                                  editedRecord.totalNivelRiesgoTerritorio === "ALTA"
                                    ? "bg-red-500"
                                    : editedRecord.totalNivelRiesgoTerritorio === "MEDIA"
                                      ? "bg-amber-500"
                                      : "bg-green-500 text-white"
                                }
                              >
                                {editedRecord.totalNivelRiesgoTerritorio === "ALTA" && (
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                )}
                                {editedRecord.totalNivelRiesgoTerritorio === "MEDIA" && (
                                  <AlertCircle className="h-3 w-3 mr-1" />
                                )}
                                {editedRecord.totalNivelRiesgoTerritorio === "BAJO" && (
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                )}
                                {editedRecord.totalNivelRiesgoTerritorio}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Calificación total:{" "}
                              <span className="font-medium">{editedRecord.totalCalificacionTerritorio}</span> puntos
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="family" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Criterios de Familia</CardTitle>
                        <CardDescription>
                          Evaluación de los criterios relacionados con la familia del paciente.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div className="rounded-md border">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className="w-[250px]">Elemento</TableHead>
                                  <TableHead>Condición</TableHead>
                                  <TableHead className="w-[150px]">Nivel de Riesgo</TableHead>
                                  <TableHead className="w-[100px]">Calificación</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                <TableRow>
                                  <TableCell className="font-medium">Condición familia a intervenir</TableCell>
                                  <TableCell>
                                    {isEditMode ? (
                                      <Select
                                        value={editedRecord.condicionFamilia}
                                        onValueChange={(value) => {
                                          // Buscar el nivel de riesgo y calificación correspondiente
                                          const opcion = opcionesCondicionFamilia.find((o) => o.descripcion === value)
                                          if (opcion) {
                                            handleInputChange("condicionFamilia", value)
                                            handleInputChange("nivelRiesgoCondicionFamilia", opcion.nivelRiesgo)
                                            handleInputChange("calificacionCondicionFamilia", opcion.calificacion)
                                          }
                                        }}
                                      >
                                        <SelectTrigger className="w-full">
                                          <SelectValue placeholder="Seleccione una condición familiar" />
                                        </SelectTrigger>
                                        <SelectContent className="max-h-[300px]">
                                          {opcionesCondicionFamilia.map((opcion) => (
                                            <SelectItem key={opcion.descripcion} value={opcion.descripcion}>
                                              {opcion.descripcion}
                                            </SelectItem>
                                          ))}
                                        </SelectContent>
                                      </Select>
                                    ) : (
                                      editedRecord.condicionFamilia
                                    )}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      variant="outline"
                                      className={
                                        editedRecord.nivelRiesgoCondicionFamilia === "ALTO"
                                          ? "bg-red-100 text-red-800 border-red-300"
                                          : editedRecord.nivelRiesgoCondicionFamilia === "MEDIA"
                                            ? "bg-amber-100 text-amber-800 border-amber-300"
                                            : editedRecord.nivelRiesgoCondicionFamilia === "BAJO"
                                              ? "bg-green-100 text-green-800 border-green-300"
                                              : ""
                                      }
                                    >
                                      {editedRecord.nivelRiesgoCondicionFamilia}
                                    </Badge>
                                  </TableCell>
                                  <TableCell className="text-center">
                                    {editedRecord.calificacionCondicionFamilia}
                                  </TableCell>
                                </TableRow>
                              </TableBody>
                            </Table>
                          </div>

                          <div className="mt-8 p-4 border rounded-md bg-slate-50">
                            <div className="flex justify-between items-center mb-2">
                              <h3 className="font-medium">Resultado Familia</h3>
                              <Badge
                                variant={
                                  editedRecord.nivelRiesgoCondicionFamilia === "ALTO"
                                    ? "destructive"
                                    : editedRecord.nivelRiesgoCondicionFamilia === "MEDIA"
                                      ? "default"
                                      : "outline"
                                }
                                className={
                                  editedRecord.nivelRiesgoCondicionFamilia === "ALTA"
                                    ? "bg-red-500"
                                    : editedRecord.nivelRiesgoCondicionFamilia === "MEDIA"
                                      ? "bg-amber-500"
                                      : "bg-green-500 text-white"
                                }
                              >
                                {editedRecord.nivelRiesgoCondicionFamilia === "ALTA" && (
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                )}
                                {editedRecord.nivelRiesgoCondicionFamilia === "MEDIA" && (
                                  <AlertCircle className="h-3 w-3 mr-1" />
                                )}
                                {editedRecord.nivelRiesgoCondicionFamilia === "BAJO" && (
                                  <CheckCircle2 className="h-3 w-3 mr-1" />
                                )}
                                {editedRecord.nivelRiesgoCondicionFamilia}
                              </Badge>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Calificación total:{" "}
                              <span className="font-medium">{editedRecord.calificacionCondicionFamilia}</span> puntos
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Footer fijo con botones */}
              <div className="sticky bottom-0 bg-white border-t p-4 mt-auto flex justify-end gap-2 z-10">
                <Button variant="outline" onClick={() => setIsDetailModalOpen(false)}>
                  Cerrar
                </Button>
                {!isEditMode && (
                  <Button variant="outline" asChild>
                    <Link href={`/dashboard/prioritization/${selectedRecord.id}`} target="_blank">
                      <DownloadIcon className="mr-2 h-4 w-4" />
                      Exportar PDF
                    </Link>
                  </Button>
                )}
                <Button onClick={toggleEditMode}>
                  {isEditMode ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Guardar
                    </>
                  ) : (
                    <>
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
