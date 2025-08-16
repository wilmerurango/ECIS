"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, UserPlus, ArrowUpDown, ArrowUp, ArrowDown, Filter, Check, AlertTriangle } from "lucide-react"
import { getEquiposECIS } from "@/lib/ecis-data"
import { getProfesionales, type Profesional } from "@/lib/profesionales-data"
import { ECISForm } from "@/components/forms/ecis-form"
import { ProfesionalForm } from "@/components/forms/profesional-form"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"

// Importar los componentes necesarios de react-leaflet al inicio del archivo
import dynamic from "next/dynamic"

// Importar los colores para los equipos
const equipoColors = {
  "ecis-001": "#FF5733", // Rojo-naranja
  "ecis-002": "#33A8FF", // Azul
  "ecis-003": "#33FF57", // Verde
}

// Cargar el mapa dinámicamente para evitar problemas de SSR
const MapComponent = dynamic(() => import("@/components/map-component"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] flex items-center justify-center bg-gray-50 rounded-md">
      <p className="text-muted-foreground">Cargando mapa...</p>
    </div>
  ),
})

// Definir tipos para el ordenamiento y filtrado
type SortDirection = "asc" | "desc" | null
type SortField = string | null
type FilterState = Record<string, any>

export default function ECISPage() {
  const equiposECIS = getEquiposECIS()
  const profesionales = getProfesionales()

  // Estados para la pestaña de Equipos ECIS
  const [searchTerm, setSearchTerm] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [selectedEquipo, setSelectedEquipo] = useState<any>(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [sortField, setSortField] = useState<SortField>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>(null)
  const [columnFilters, setColumnFilters] = useState<FilterState>({})

  // Estados para la pestaña de Profesionales
  const [searchTermProf, setSearchTermProf] = useState("")
  const [isProfFormOpen, setIsProfFormOpen] = useState(false)
  const [isDeleteProfDialogOpen, setIsDeleteProfDialogOpen] = useState(false)
  const [selectedProfesional, setSelectedProfesional] = useState<Profesional | null>(null)
  const [isEditProfMode, setIsEditProfMode] = useState(false)
  const [currentPageProf, setCurrentPageProf] = useState(1)
  const [itemsPerPageProf] = useState(10)
  const [sortFieldProf, setSortFieldProf] = useState<SortField>(null)
  const [sortDirectionProf, setSortDirectionProf] = useState<SortDirection>(null)
  const [columnFiltersProf, setColumnFiltersProf] = useState<FilterState>({})

  // Función para alternar el ordenamiento (Equipos)
  const toggleSort = (field: string) => {
    if (sortField === field) {
      if (sortDirection === "asc") {
        setSortDirection("desc")
      } else if (sortDirection === "desc") {
        setSortField(null)
        setSortDirection(null)
      } else {
        setSortDirection("asc")
      }
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  // Función para alternar el ordenamiento (Profesionales)
  const toggleSortProf = (field: string) => {
    if (sortFieldProf === field) {
      if (sortDirectionProf === "asc") {
        setSortDirectionProf("desc")
      } else if (sortDirectionProf === "desc") {
        setSortFieldProf(null)
        setSortDirectionProf(null)
      } else {
        setSortDirectionProf("asc")
      }
    } else {
      setSortFieldProf(field)
      setSortDirectionProf("asc")
    }
  }

  // Función para aplicar filtro de columna (Equipos)
  const applyColumnFilter = (field: string, value: any) => {
    if (value === "" || value === "all") {
      // Si el valor está vacío o es "all", eliminar el filtro
      const newFilters = { ...columnFilters }
      delete newFilters[field]
      setColumnFilters(newFilters)
    } else {
      // Aplicar el filtro
      setColumnFilters({
        ...columnFilters,
        [field]: value,
      })
    }
  }

  // Función para aplicar filtro de columna (Profesionales)
  const applyColumnFilterProf = (field: string, value: any) => {
    if (value === "" || value === "all") {
      // Si el valor está vacío o es "all", eliminar el filtro
      const newFilters = { ...columnFiltersProf }
      delete newFilters[field]
      setColumnFiltersProf(newFilters)
    } else {
      // Aplicar el filtro
      setColumnFiltersProf({
        ...columnFiltersProf,
        [field]: value,
      })
    }
  }

  // Función para aplicar filtro de selección múltiple (Equipos)
  const applyMultiSelectFilter = (field: string, value: string, isChecked: boolean) => {
    const currentValues = columnFilters[field] || []
    let newValues

    if (isChecked) {
      newValues = [...currentValues, value]
    } else {
      newValues = currentValues.filter((v: string) => v !== value)
    }

    if (newValues.length === 0) {
      const newFilters = { ...columnFilters }
      delete newFilters[field]
      setColumnFilters(newFilters)
    } else {
      setColumnFilters({
        ...columnFilters,
        [field]: newValues,
      })
    }
  }

  // Función para aplicar filtro de selección múltiple (Profesionales)
  const applyMultiSelectFilterProf = (field: string, value: string, isChecked: boolean) => {
    const currentValues = columnFiltersProf[field] || []
    let newValues

    if (isChecked) {
      newValues = [...currentValues, value]
    } else {
      newValues = currentValues.filter((v: string) => v !== value)
    }

    if (newValues.length === 0) {
      const newFilters = { ...columnFiltersProf }
      delete newFilters[field]
      setColumnFiltersProf(newFilters)
    } else {
      setColumnFiltersProf({
        ...columnFiltersProf,
        [field]: newValues,
      })
    }
  }

  // Función para limpiar un filtro específico (Equipos)
  const clearColumnFilter = (field: string) => {
    const newFilters = { ...columnFilters }
    delete newFilters[field]
    setColumnFilters(newFilters)
  }

  // Función para limpiar un filtro específico (Profesionales)
  const clearColumnFilterProf = (field: string) => {
    const newFilters = { ...columnFiltersProf }
    delete newFilters[field]
    setColumnFiltersProf(newFilters)
  }

  // Función para limpiar todos los filtros (Equipos)
  const clearAllFilters = () => {
    setColumnFilters({})
    setSearchTerm("")
  }

  // Función para limpiar todos los filtros (Profesionales)
  const clearAllFiltersProf = () => {
    setColumnFiltersProf({})
    setSearchTermProf("")
  }

  // Filtrar equipos según los criterios de búsqueda y filtros
  const filteredEquipos = equiposECIS.filter((equipo) => {
    // Filtro de búsqueda global
    const searchMatch =
      searchTerm === "" ||
      equipo.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipo.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipo.zonaGeografica.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (equipo.descripcion && equipo.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))

    // Filtros por columna
    let columnFilterMatch = true

    for (const [field, filterValue] of Object.entries(columnFilters)) {
      if (field === "codigo" && !equipo.codigo.toLowerCase().includes(filterValue.toLowerCase())) {
        columnFilterMatch = false
      } else if (field === "nombre" && !equipo.nombre.toLowerCase().includes(filterValue.toLowerCase())) {
        columnFilterMatch = false
      } else if (
        field === "descripcion" &&
        (!equipo.descripcion || !equipo.descripcion.toLowerCase().includes(filterValue.toLowerCase()))
      ) {
        columnFilterMatch = false
      } else if (field === "zonaGeografica") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.includes(equipo.zonaGeografica)) {
            columnFilterMatch = false
          }
        } else if (equipo.zonaGeografica !== filterValue) {
          columnFilterMatch = false
        }
      } else if (
        field === "municipios" &&
        !equipo.municipios.some((m: string) => m.toLowerCase().includes(filterValue.toLowerCase()))
      ) {
        columnFilterMatch = false
      } else if (field === "capacidadDiaria" && equipo.capacidadDiaria < Number.parseInt(filterValue)) {
        columnFilterMatch = false
      } else if (
        field === "horario" &&
        !equipo.horaInicioJornada.includes(filterValue) &&
        !equipo.horaFinJornada.includes(filterValue)
      ) {
        columnFilterMatch = false
      } else if (field === "diasDisponibles") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.some((day: string) => equipo.diasDisponibles.includes(day))) {
            columnFilterMatch = false
          }
        } else if (!equipo.diasDisponibles.includes(filterValue)) {
          columnFilterMatch = false
        }
      } else if (field === "estado") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.includes(equipo.estado)) {
            columnFilterMatch = false
          }
        } else if (equipo.estado !== filterValue) {
          columnFilterMatch = false
        }
      }
    }

    return searchMatch && columnFilterMatch
  })

  // Filtrar profesionales según los criterios de búsqueda y filtros
  const filteredProfesionales = profesionales.filter((profesional) => {
    // Filtro de búsqueda global
    const searchMatch =
      searchTermProf === "" ||
      profesional.nombreCompleto.toLowerCase().includes(searchTermProf.toLowerCase()) ||
      profesional.especialidad.toLowerCase().includes(searchTermProf.toLowerCase()) ||
      profesional.documento.toLowerCase().includes(searchTermProf.toLowerCase())

    // Filtros por columna
    let columnFilterMatch = true

    for (const [field, filterValue] of Object.entries(columnFiltersProf)) {
      if (field === "nombreCompleto" && !profesional.nombreCompleto.toLowerCase().includes(filterValue.toLowerCase())) {
        columnFilterMatch = false
      } else if (field === "especialidad") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.includes(profesional.especialidad)) {
            columnFilterMatch = false
          }
        } else if (profesional.especialidad !== filterValue) {
          columnFilterMatch = false
        }
      } else if (field === "equipoECIS") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.includes(profesional.equipoECIS)) {
            columnFilterMatch = false
          }
        } else if (profesional.equipoECIS !== filterValue) {
          columnFilterMatch = false
        }
      } else if (field === "disponibilidad") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.some((day: string) => profesional.disponibilidad.includes(day))) {
            columnFilterMatch = false
          }
        } else if (!profesional.disponibilidad.includes(filterValue)) {
          columnFilterMatch = false
        }
      } else if (field === "estado") {
        if (Array.isArray(filterValue)) {
          if (!filterValue.includes(profesional.estado)) {
            columnFilterMatch = false
          }
        } else if (profesional.estado !== filterValue) {
          columnFilterMatch = false
        }
      }
    }

    return searchMatch && columnFilterMatch
  })

  // Ordenar equipos
  const sortedEquipos = [...filteredEquipos].sort((a, b) => {
    if (!sortField || !sortDirection) return 0

    let valueA, valueB

    if (sortField === "codigo") {
      valueA = a.codigo
      valueB = b.codigo
    } else if (sortField === "nombre") {
      valueA = a.nombre
      valueB = b.nombre
    } else if (sortField === "descripcion") {
      valueA = a.descripcion || ""
      valueB = b.descripcion || ""
    } else if (sortField === "zonaGeografica") {
      valueA = a.zonaGeografica
      valueB = b.zonaGeografica
    } else if (sortField === "municipios") {
      valueA = a.municipios.join(", ")
      valueB = b.municipios.join(", ")
    } else if (sortField === "capacidadDiaria") {
      valueA = a.capacidadDiaria
      valueB = b.capacidadDiaria
    } else if (sortField === "horario") {
      valueA = a.horaInicioJornada
      valueB = b.horaInicioJornada
    } else if (sortField === "diasDisponibles") {
      valueA = a.diasDisponibles.join(", ")
      valueB = b.diasDisponibles.join(", ")
    } else if (sortField === "estado") {
      valueA = a.estado
      valueB = b.estado
    } else {
      return 0
    }

    if (valueA < valueB) {
      return sortDirection === "asc" ? -1 : 1
    }
    if (valueA > valueB) {
      return sortDirection === "asc" ? 1 : -1
    }
    return 0
  })

  // Ordenar profesionales
  const sortedProfesionales = [...filteredProfesionales].sort((a, b) => {
    if (!sortFieldProf || !sortDirectionProf) return 0

    let valueA, valueB

    if (sortFieldProf === "nombreCompleto") {
      valueA = a.nombreCompleto
      valueB = b.nombreCompleto
    } else if (sortFieldProf === "especialidad") {
      valueA = a.especialidad
      valueB = b.especialidad
    } else if (sortFieldProf === "equipoECIS") {
      valueA = a.equipoECIS
      valueB = b.equipoECIS
    } else if (sortFieldProf === "disponibilidad") {
      valueA = a.disponibilidad.join(", ")
      valueB = b.disponibilidad.join(", ")
    } else if (sortFieldProf === "estado") {
      valueA = a.estado
      valueB = b.estado
    } else {
      return 0
    }

    if (valueA < valueB) {
      return sortDirectionProf === "asc" ? -1 : 1
    }
    if (valueA > valueB) {
      return sortDirectionProf === "asc" ? 1 : -1
    }
    return 0
  })

  // Calcular equipos paginados
  const paginatedEquipos = sortedEquipos.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  // Calcular profesionales paginados
  const paginatedProfesionales = sortedProfesionales.slice(
    (currentPageProf - 1) * itemsPerPageProf,
    currentPageProf * itemsPerPageProf,
  )

  // Función para manejar el clic en un equipo
  const handleTeamClick = (equipo: any) => {
    setSelectedEquipo(equipo)
    setIsEditMode(true)
    setIsFormOpen(true)
  }

  // Manejar la edición de un equipo
  const handleEditEquipo = (equipo: any) => {
    setSelectedEquipo(equipo)
    setIsEditMode(true)
    setIsFormOpen(true)
  }

  // Manejar la edición de un profesional
  const handleEditProfesional = (profesional: Profesional) => {
    setSelectedProfesional(profesional)
    setIsEditProfMode(true)
    setIsProfFormOpen(true)
  }

  // Manejar la eliminación de un equipo
  const handleDeleteEquipo = () => {
    // Aquí iría la lógica para eliminar el equipo
    console.log("Eliminando equipo:", selectedEquipo)
    setIsDeleteDialogOpen(false)
    alert("Equipo eliminado con éxito")
  }

  // Manejar la eliminación de un profesional
  const handleDeleteProfesional = () => {
    // Aquí iría la lógica para eliminar el profesional
    console.log("Eliminando profesional:", selectedProfesional)
    setIsDeleteProfDialogOpen(false)
    alert("Profesional eliminado con éxito")
  }

  // Manejar el envío del formulario de equipo
  const handleSubmit = (data: any) => {
    if (isEditMode) {
      console.log("Actualizando equipo:", data)
      // Aquí iría la lógica para actualizar el equipo
      alert("Equipo actualizado con éxito")
    } else {
      console.log("Nuevo equipo ECIS:", data)
      // Aquí iría la lógica para guardar el nuevo equipo
      alert("Equipo ECIS creado con éxito")
    }
    setIsFormOpen(false)
    setIsEditMode(false)
    setSelectedEquipo(null)
  }

  // Manejar el envío del formulario de profesional
  const handleSubmitProfesional = (data: any) => {
    if (isEditProfMode) {
      console.log("Actualizando profesional:", data)
      // Aquí iría la lógica para actualizar el profesional
      alert("Profesional actualizado con éxito")
    } else {
      console.log("Nuevo profesional:", data)
      // Aquí iría la lógica para guardar el nuevo profesional
      alert("Profesional creado con éxito")
    }
    setIsProfFormOpen(false)
    setIsEditProfMode(false)
    setSelectedProfesional(null)
  }

  // Cerrar el formulario de equipo
  const handleCloseForm = () => {
    setIsFormOpen(false)
    setIsEditMode(false)
    setSelectedEquipo(null)
  }

  // Cerrar el formulario de profesional
  const handleCloseProfForm = () => {
    setIsProfFormOpen(false)
    setIsEditProfMode(false)
    setSelectedProfesional(null)
  }

  // Renderizar icono de ordenamiento (Equipos)
  const renderSortIcon = (field: string) => {
    if (sortField !== field) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />
    }
    return sortDirection === "asc" ? <ArrowUp className="ml-2 h-4 w-4" /> : <ArrowDown className="ml-2 h-4 w-4" />
  }

  // Renderizar icono de ordenamiento (Profesionales)
  const renderSortIconProf = (field: string) => {
    if (sortFieldProf !== field) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />
    }
    return sortDirectionProf === "asc" ? <ArrowUp className="ml-2 h-4 w-4" /> : <ArrowDown className="ml-2 h-4 w-4" />
  }

  // Obtener valores únicos para filtros (Equipos)
  const getUniqueValues = (field: string) => {
    const values = new Set<string>()

    equiposECIS.forEach((equipo) => {
      if (field === "zonaGeografica") {
        values.add(equipo.zonaGeografica)
      } else if (field === "estado") {
        values.add(equipo.estado)
      } else if (field === "diasDisponibles") {
        equipo.diasDisponibles.forEach((day: string) => values.add(day))
      } else if (field === "municipios") {
        equipo.municipios.forEach((municipio: string) => values.add(municipio))
      }
    })

    return Array.from(values).sort()
  }

  // Obtener valores únicos para filtros (Profesionales)
  const getUniqueValuesProf = (field: string) => {
    const values = new Set<string>()

    profesionales.forEach((profesional) => {
      if (field === "especialidad") {
        values.add(profesional.especialidad)
      } else if (field === "estado") {
        values.add(profesional.estado)
      } else if (field === "disponibilidad") {
        profesional.disponibilidad.forEach((day: string) => values.add(day))
      } else if (field === "equipoECIS") {
        values.add(profesional.equipoECIS)
      }
    })

    return Array.from(values).sort()
  }

  // Obtener nombre de equipo por ID
  const getEquipoNombre = (equipoId: string) => {
    const equipo = equiposECIS.find((e) => e.id === equipoId)
    return equipo ? equipo.nombre : equipoId
  }

  // Renderizar encabezado de columna con ordenamiento y filtrado (Equipos)
  const renderColumnHeader = (
    field: string,
    label: string,
    filterType: "text" | "select" | "number" | "multiselect",
  ) => {
    const isFiltered = field in columnFilters
    const filterValues = columnFilters[field]

    return (
      <TableHead>
        <div className="flex items-center justify-between">
          <button
            onClick={() => toggleSort(field)}
            className="flex items-center font-medium"
            title={`Ordenar por ${label}`}
          >
            {label}
            {renderSortIcon(field)}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={`h-6 w-6 p-0 ml-1 ${isFiltered ? "text-primary" : "text-muted-foreground"}`}
              >
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Filtrar por {label}</DropdownMenuLabel>
              <DropdownMenuSeparator />

              {filterType === "text" && (
                <div className="px-2 py-1.5">
                  <Input
                    placeholder={`Buscar ${label.toLowerCase()}...`}
                    value={filterValues || ""}
                    onChange={(e) => applyColumnFilter(field, e.target.value)}
                    className="h-8 text-sm"
                  />
                </div>
              )}

              {filterType === "number" && (
                <div className="px-2 py-1.5">
                  <Input
                    type="number"
                    placeholder="Valor mínimo"
                    value={filterValues || ""}
                    onChange={(e) => applyColumnFilter(field, e.target.value)}
                    className="h-8 text-sm"
                  />
                </div>
              )}

              {filterType === "select" && (
                <DropdownMenuGroup>
                  {getUniqueValues(field).map((value) => (
                    <DropdownMenuItem
                      key={value}
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => applyColumnFilter(field, value)}
                    >
                      {value}
                      {filterValues === value && <Check className="h-4 w-4 ml-2" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              )}

              {filterType === "multiselect" && (
                <div className="px-2 py-1.5 max-h-60 overflow-y-auto">
                  {getUniqueValues(field).map((value) => {
                    const isChecked = Array.isArray(filterValues) && filterValues.includes(value)
                    return (
                      <div key={value} className="flex items-center space-x-2 py-1">
                        <Checkbox
                          id={`${field}-${value}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => applyMultiSelectFilter(field, value, checked === true)}
                        />
                        <label htmlFor={`${field}-${value}`} className="text-sm cursor-pointer flex-1">
                          {value}
                        </label>
                      </div>
                    )
                  })}
                </div>
              )}

              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-primary justify-center font-medium"
                onClick={() => clearColumnFilter(field)}
                disabled={!isFiltered}
              >
                Limpiar filtro
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {isFiltered && (
          <div className="flex items-center mt-1">
            <Badge variant="outline" className="text-xs bg-primary/10 border-primary/20 text-primary">
              {Array.isArray(filterValues)
                ? `${filterValues.length} seleccionados`
                : typeof filterValues === "string"
                  ? filterValues
                  : `Min: ${filterValues}`}
            </Badge>
          </div>
        )}
      </TableHead>
    )
  }

  // Renderizar encabezado de columna con ordenamiento y filtrado (Profesionales)
  const renderColumnHeaderProf = (
    field: string,
    label: string,
    filterType: "text" | "select" | "number" | "multiselect",
  ) => {
    const isFiltered = field in columnFiltersProf
    const filterValues = columnFiltersProf[field]

    return (
      <TableHead>
        <div className="flex items-center justify-between">
          <button
            onClick={() => toggleSortProf(field)}
            className="flex items-center font-medium"
            title={`Ordenar por ${label}`}
          >
            {label}
            {renderSortIconProf(field)}
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={`h-6 w-6 p-0 ml-1 ${isFiltered ? "text-primary" : "text-muted-foreground"}`}
              >
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Filtrar por {label}</DropdownMenuLabel>
              <DropdownMenuSeparator />

              {filterType === "text" && (
                <div className="px-2 py-1.5">
                  <Input
                    placeholder={`Buscar ${label.toLowerCase()}...`}
                    value={filterValues || ""}
                    onChange={(e) => applyColumnFilterProf(field, e.target.value)}
                    className="h-8 text-sm"
                  />
                </div>
              )}

              {filterType === "select" && (
                <DropdownMenuGroup>
                  {getUniqueValuesProf(field).map((value) => (
                    <DropdownMenuItem
                      key={value}
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => applyColumnFilterProf(field, value)}
                    >
                      {field === "equipoECIS" ? getEquipoNombre(value) : value}
                      {filterValues === value && <Check className="h-4 w-4 ml-2" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              )}

              {filterType === "multiselect" && (
                <div className="px-2 py-1.5 max-h-60 overflow-y-auto">
                  {getUniqueValuesProf(field).map((value) => {
                    const isChecked = Array.isArray(filterValues) && filterValues.includes(value)
                    return (
                      <div key={value} className="flex items-center space-x-2 py-1">
                        <Checkbox
                          id={`${field}-prof-${value}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => applyMultiSelectFilterProf(field, value, checked === true)}
                        />
                        <label htmlFor={`${field}-prof-${value}`} className="text-sm cursor-pointer flex-1">
                          {field === "equipoECIS" ? getEquipoNombre(value) : value}
                        </label>
                      </div>
                    )
                  })}
                </div>
              )}

              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-primary justify-center font-medium"
                onClick={() => clearColumnFilterProf(field)}
                disabled={!isFiltered}
              >
                Limpiar filtro
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {isFiltered && (
          <div className="flex items-center mt-1">
            <Badge variant="outline" className="text-xs bg-primary/10 border-primary/20 text-primary">
              {Array.isArray(filterValues)
                ? `${filterValues.length} seleccionados`
                : typeof filterValues === "string"
                  ? filterValues
                  : `Min: ${filterValues}`}
            </Badge>
          </div>
        )}
      </TableHead>
    )
  }

  return (
    <div>
      {/* Se eliminó el botón superior */}

      <Tabs defaultValue="equipos" className="mb-8">
        <TabsList>
          <TabsTrigger value="equipos">Equipos ECIS</TabsTrigger>
          <TabsTrigger value="profesionales">Profesionales</TabsTrigger>
        </TabsList>
        <TabsContent value="equipos">
          <Card>
            <CardHeader className="pb-0">
              <div className="flex items-center justify-between">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar equipos..."
                    className="pl-8"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  {Object.keys(columnFilters).length > 0 && (
                    <Button variant="outline" size="sm" onClick={clearAllFilters}>
                      Limpiar filtros ({Object.keys(columnFilters).length})
                    </Button>
                  )}
                  <Button onClick={() => setIsFormOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo Equipo ECIS
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {renderColumnHeader("codigo", "Código", "text")}
                      {renderColumnHeader("nombre", "Nombre", "text")}
                      {renderColumnHeader("descripcion", "Descripción", "text")}
                      {renderColumnHeader("zonaGeografica", "Zona Geográfica", "select")}
                      {renderColumnHeader("municipios", "Municipios", "multiselect")}
                      {renderColumnHeader("capacidadDiaria", "Capacidad", "number")}
                      {renderColumnHeader("horario", "Horario", "text")}
                      {renderColumnHeader("diasDisponibles", "Días Disponibles", "multiselect")}
                      {renderColumnHeader("estado", "Estado", "select")}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedEquipos.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="text-center py-6">
                          No se encontraron equipos ECIS
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedEquipos.map((equipo) => (
                        <TableRow
                          key={equipo.id}
                          onClick={() => handleTeamClick(equipo)}
                          className="cursor-pointer hover:bg-muted/50"
                        >
                          <TableCell className="font-medium">{equipo.codigo}</TableCell>
                          <TableCell>{equipo.nombre}</TableCell>
                          <TableCell className="max-w-[200px] truncate" title={equipo.descripcion}>
                            {equipo.descripcion || "-"}
                          </TableCell>
                          <TableCell>{equipo.zonaGeografica}</TableCell>
                          <TableCell className="max-w-[150px] truncate" title={equipo.municipios.join(", ")}>
                            {equipo.municipios.join(", ")}
                          </TableCell>
                          <TableCell>{equipo.capacidadDiaria} visitas/día</TableCell>
                          <TableCell>
                            {equipo.horaInicioJornada} - {equipo.horaFinJornada}
                          </TableCell>
                          <TableCell className="max-w-[150px] truncate" title={equipo.diasDisponibles.join(", ")}>
                            {equipo.diasDisponibles.join(", ")}
                          </TableCell>
                          <TableCell>
                            <Badge variant={equipo.estado === "Activo" ? "success" : "secondary"}>
                              {equipo.estado}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-muted-foreground">
                  Mostrando <strong>{paginatedEquipos.length}</strong> de <strong>{filteredEquipos.length}</strong>{" "}
                  equipos
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Anterior
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage * itemsPerPage >= filteredEquipos.length}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Siguiente
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="profesionales">
          <Card>
            <CardHeader className="pb-0">
              <div className="flex items-center justify-between">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar profesionales..."
                    className="pl-8"
                    value={searchTermProf}
                    onChange={(e) => setSearchTermProf(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  {Object.keys(columnFiltersProf).length > 0 && (
                    <Button variant="outline" size="sm" onClick={clearAllFiltersProf}>
                      Limpiar filtros ({Object.keys(columnFiltersProf).length})
                    </Button>
                  )}
                  <Button onClick={() => setIsProfFormOpen(true)}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Nuevo Profesional
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {renderColumnHeaderProf("nombreCompleto", "Nombre", "text")}
                      {renderColumnHeaderProf("especialidad", "Especialidad", "select")}
                      {renderColumnHeaderProf("equipoECIS", "Equipo ECIS", "select")}
                      {renderColumnHeaderProf("disponibilidad", "Disponibilidad", "multiselect")}
                      {renderColumnHeaderProf("estado", "Estado", "select")}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedProfesionales.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center py-6">
                          No hay profesionales registrados
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedProfesionales.map((profesional) => (
                        <TableRow
                          key={profesional.id}
                          onDoubleClick={() => handleEditProfesional(profesional)}
                          className="cursor-pointer hover:bg-muted/50"
                        >
                          <TableCell className="font-medium">{profesional.nombreCompleto}</TableCell>
                          <TableCell>{profesional.especialidad}</TableCell>
                          <TableCell>{getEquipoNombre(profesional.equipoECIS)}</TableCell>
                          <TableCell className="max-w-[150px] truncate" title={profesional.disponibilidad.join(", ")}>
                            {profesional.disponibilidad.join(", ")}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                profesional.estado === "Activo"
                                  ? "success"
                                  : profesional.estado === "Licencia" || profesional.estado === "Vacaciones"
                                    ? "warning"
                                    : "secondary"
                              }
                            >
                              {profesional.estado}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-muted-foreground">
                  Mostrando <strong>{paginatedProfesionales.length}</strong> de{" "}
                  <strong>{filteredProfesionales.length}</strong> profesionales
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPageProf === 1}
                    onClick={() => setCurrentPageProf(currentPageProf - 1)}
                  >
                    Anterior
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPageProf * itemsPerPageProf >= filteredProfesionales.length}
                    onClick={() => setCurrentPageProf(currentPageProf + 1)}
                  >
                    Siguiente
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Diálogo de confirmación para eliminar equipo */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar eliminación</DialogTitle>
            <DialogDescription>
              ¿Está seguro de que desea eliminar el equipo <strong>{selectedEquipo?.nombre}</strong>? Esta acción no se
              puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Advertencia</AlertTitle>
            <AlertDescription>
              La eliminación de este equipo afectará a todas las rutas y visitas asociadas.
            </AlertDescription>
          </Alert>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDeleteEquipo}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de confirmación para eliminar profesional */}
      <Dialog open={isDeleteProfDialogOpen} onOpenChange={setIsDeleteProfDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar eliminación</DialogTitle>
            <DialogDescription>
              ¿Está seguro de que desea eliminar al profesional <strong>{selectedProfesional?.nombreCompleto}</strong>?
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Advertencia</AlertTitle>
            <AlertDescription>
              La eliminación de este profesional afectará a todas las rutas y visitas asociadas.
            </AlertDescription>
          </Alert>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteProfDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDeleteProfesional}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Formulario para nuevo/editar equipo ECIS */}
      <ECISForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
        equipo={selectedEquipo}
        isEditMode={isEditMode}
        onDelete={selectedEquipo ? () => setIsDeleteDialogOpen(true) : undefined}
      />

      {/* Formulario para nuevo/editar profesional */}
      <ProfesionalForm
        isOpen={isProfFormOpen}
        onClose={handleCloseProfForm}
        onSubmit={handleSubmitProfesional}
        profesional={selectedProfesional}
        isEditMode={isEditProfMode}
        onDelete={selectedProfesional ? () => setIsDeleteProfDialogOpen(true) : undefined}
      />
    </div>
  )
}
