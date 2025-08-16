"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import DashboardHeader from "@/components/dashboard-header"
import {
  Download,
  Filter,
  Plus,
  Search,
  SlidersHorizontal,
  ChevronRight,
  FileUp,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Trash2,
  AlertTriangle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileSpreadsheet } from "lucide-react"
// Importación dinámica de XLSX para evitar problemas de carga
import dynamic from "next/dynamic"
const XLSX = dynamic(() => import("xlsx"), { ssr: false })
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"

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

// Tipo para un afiliado
interface Afiliado {
  id: number | string
  primerNombre?: string
  segundoNombre?: string
  primerApellido?: string
  segundoApellido?: string
  tipoDocumento?: string
  numeroDocumento: string
  celular?: string
  celular2?: string
  correo: string
  correo2?: string
  sexo?: string
  fechaAfiliacion?: string
  fechaNacimiento?: string
  edadCumplida?: number
  fechaActual?: string
  edadAnios?: number
  edadMeses?: number
  cicloVida?: string
  discapacidad?: string
  gradoDiscapacidad?: string
  tipoAfiliado?: string
  gestante?: string
  parentesco?: string
  tipoDocumentoCotizante?: string
  documentoCotizante?: string
  tipoCotizante?: string
  estadoAfiliacion: string
  ipsHorus?: string
  prestadorHorus?: string
  codigoHorus2?: string
  nitHorus?: string
  departamentoHorus?: string
  municipioHorus?: string
  firmado?: string
  document?: string
  name?: string
  age?: number
  gender?: string
  address?: string
  phone?: string
  email: string
  status: string
  type?: string
  lastUpdate?: string
  [key: string]: string | number | undefined
}

// Datos de ejemplo ampliados con todos los campos solicitados
const mockData = [
  {
    id: 1,
    primerNombre: "Juan",
    segundoNombre: "Carlos",
    primerApellido: "Pérez",
    segundoApellido: "Gómez",
    tipoDocumento: "CC",
    numeroDocumento: "1234567890",
    celular: "3001234567",
    celular2: "3001234568",
    correo: "juan.perez@example.com",
    correo2: "juanc.perez@example.com",
    sexo: "M",
    fechaAfiliacion: "2022-05-15",
    fechaNacimiento: "1985-08-22",
    edadCumplida: 45,
    fechaActual: "2023-04-03",
    edadAnios: 38,
    edadMeses: 7,
    cicloVida: "Adulto",
    discapacidad: "No",
    gradoDiscapacidad: "",
    tipoAfiliado: "Cotizante",
    gestante: "No",
    parentesco: "",
    tipoDocumentoCotizante: "",
    documentoCotizante: "",
    tipoCotizante: "Dependiente",
    estadoAfiliacion: "Activo",
    ipsHorus: "IPS Central",
    prestadorHorus: "Prestador A",
    codigoHorus2: "H12345",
    nitHorus: "900123456",
    departamentoHorus: "Cundinamarca",
    municipioHorus: "Bogotá",
    firmado: "Sí",
  },
  {
    id: 2,
    primerNombre: "María",
    segundoNombre: "Fernanda",
    primerApellido: "López",
    segundoApellido: "Rodríguez",
    tipoDocumento: "CC",
    numeroDocumento: "0987654321",
    celular: "3109876543",
    celular2: "",
    correo: "maria.lopez@example.com",
    correo2: "",
    sexo: "F",
    fechaAfiliacion: "2021-11-30",
    fechaNacimiento: "1990-03-15",
    edadCumplida: 38,
    fechaActual: "2023-04-03",
    edadAnios: 33,
    edadMeses: 0,
    cicloVida: "Adulto",
    discapacidad: "No",
    gradoDiscapacidad: "",
    tipoAfiliado: "Beneficiario",
    gestante: "Sí",
    parentesco: "Cónyuge",
    tipoDocumentoCotizante: "CC",
    documentoCotizante: "1234567890",
    tipoCotizante: "",
    estadoAfiliacion: "Activo",
    ipsHorus: "IPS Norte",
    prestadorHorus: "Prestador B",
    codigoHorus2: "H67890",
    nitHorus: "900654321",
    departamentoHorus: "Antioquia",
    municipioHorus: "Medellín",
    firmado: "Sí",
  },
  {
    id: 3,
    primerNombre: "Carlos",
    segundoNombre: "",
    primerApellido: "Martínez",
    segundoApellido: "Díaz",
    tipoDocumento: "CC",
    numeroDocumento: "5678901234",
    celular: "3205678901",
    celular2: "3205678902",
    correo: "carlos.martinez@example.com",
    correo2: "c.martinez@example.com",
    sexo: "M",
    fechaAfiliacion: "2023-01-10",
    fechaNacimiento: "1975-11-05",
    edadCumplida: 52,
    fechaActual: "2023-04-03",
    edadAnios: 47,
    edadMeses: 4,
    cicloVida: "Adulto",
    discapacidad: "Sí",
    gradoDiscapacidad: "Moderada",
    tipoAfiliado: "Cotizante",
    gestante: "No",
    parentesco: "",
    tipoDocumentoCotizante: "",
    documentoCotizante: "",
    tipoCotizante: "Independiente",
    estadoAfiliacion: "Suspendido",
    ipsHorus: "IPS Sur",
    prestadorHorus: "Prestador C",
    codigoHorus2: "H24680",
    nitHorus: "900246810",
    departamentoHorus: "Valle del Cauca",
    municipioHorus: "Cali",
    firmado: "No",
  },
  {
    id: 4,
    primerNombre: "Ana",
    segundoNombre: "María",
    primerApellido: "García",
    segundoApellido: "Sánchez",
    tipoDocumento: "TI",
    numeroDocumento: "4321098765",
    celular: "3154321098",
    celular2: "",
    correo: "ana.garcia@example.com",
    correo2: "",
    sexo: "F",
    fechaAfiliacion: "2022-09-20",
    fechaNacimiento: "2010-07-12",
    edadCumplida: 29,
    fechaActual: "2023-04-03",
    edadAnios: 12,
    edadMeses: 8,
    cicloVida: "Adolescente",
    discapacidad: "No",
    gradoDiscapacidad: "",
    tipoAfiliado: "Beneficiario",
    gestante: "No",
    parentesco: "Hijo/a",
    tipoDocumentoCotizante: "CC",
    documentoCotizante: "5678901234",
    tipoCotizante: "",
    estadoAfiliacion: "Activo",
    ipsHorus: "IPS Pediátrica",
    prestadorHorus: "Prestador D",
    codigoHorus2: "H13579",
    nitHorus: "900135790",
    departamentoHorus: "Atlántico",
    municipioHorus: "Barranquilla",
    firmado: "Sí",
  },
  {
    id: 5,
    primerNombre: "Pedro",
    segundoNombre: "José",
    primerApellido: "Gómez",
    segundoApellido: "Vargas",
    tipoDocumento: "CC",
    numeroDocumento: "9012345678",
    celular: "3009012345",
    celular2: "3003456780",
    correo: "pedro.gomez@example.com",
    correo2: "p.ramirez@example.com",
    sexo: "M",
    fechaAfiliacion: "2020-03-05",
    fechaNacimiento: "1965-04-30",
    edadCumplida: 61,
    fechaActual: "2023-04-03",
    edadAnios: 57,
    edadMeses: 11,
    cicloVida: "Adulto mayor",
    discapacidad: "No",
    gradoDiscapacidad: "",
    tipoAfiliado: "Cotizante",
    gestante: "No",
    parentesco: "",
    tipoDocumentoCotizante: "",
    documentoCotizante: "",
    tipoCotizante: "Pensionado",
    estadoAfiliacion: "Retirado",
    ipsHorus: "IPS Central",
    prestadorHorus: "Prestador E",
    codigoHorus2: "H97531",
    nitHorus: "900975310",
    departamentoHorus: "Santander",
    municipioHorus: "Bucaramanga",
    firmado: "Sí",
  },
]

// Definición de todas las columnas disponibles
const allColumns = [
  { key: "primerNombre", label: "Primer Nombre" },
  { key: "segundoNombre", label: "Segundo Nombre" },
  { key: "primerApellido", label: "Primer Apellido" },
  { key: "segundoApellido", label: "Segundo Apellido" },
  { key: "tipoDocumento", label: "Tipo de Documento" },
  { key: "numeroDocumento", label: "Número de Documento" },
  { key: "celular", label: "Celular" },
  { key: "celular2", label: "Celular 2" },
  { key: "correo", label: "Correo" },
  { key: "correo2", label: "Correo 2" },
  { key: "sexo", label: "Sexo" },
  { key: "fechaAfiliacion", label: "Fecha de Afiliación" },
  { key: "fechaNacimiento", label: "Fecha Nacimiento" },
  { key: "edadCumplida", label: "Edad Cumplida" },
  { key: "fechaActual", label: "Fecha Actual" },
  { key: "edadAnios", label: "Edad en años" },
  { key: "edadMeses", label: "Edad en meses" },
  { key: "cicloVida", label: "Ciclo de vida" },
  { key: "discapacidad", label: "Discapacidad" },
  { key: "gradoDiscapacidad", label: "Grado Discapacidad" },
  { key: "tipoAfiliado", label: "Tipo Afiliado" },
  { key: "gestante", label: "Gestante" },
  { key: "parentesco", label: "Parentesco" },
  { key: "tipoDocumentoCotizante", label: "Tipo Documento Cotizante" },
  { key: "documentoCotizante", label: "Documento Cotizante" },
  { key: "tipoCotizante", label: "Tipo Cotizante" },
  { key: "estadoAfiliacion", label: "Estado Afiliación" },
  { key: "ipsHorus", label: "IPS Horus" },
  { key: "prestadorHorus", label: "Prestador Horus" },
  { key: "codigoHorus2", label: "Codigo Horus2" },
  { key: "nitHorus", label: "Nit Horus" },
  { key: "departamentoHorus", label: "Departamento Horus" },
  { key: "municipioHorus", label: "Municipio Horus" },
  { key: "firmado", label: "Firmado" },
]

// Función para truncar texto
const truncateText = (text: string, maxLength = 20) => {
  if (!text) return ""
  if (text.length <= maxLength) return text
  return `${text.substring(0, maxLength)}...`
}

// Componente para mostrar texto truncado con tooltip
const TruncatedText = ({ text, maxLength = 20 }: { text: string; maxLength?: number }) => {
  if (!text) return null
  const shouldTruncate = text.length > maxLength

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="cursor-default">{shouldTruncate ? truncateText(text, maxLength) : text}</span>
        </TooltipTrigger>
        {shouldTruncate && (
          <TooltipContent>
            <p className="max-w-xs break-words">{text}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}

// Función para descargar datos como archivo
const downloadExcelFile = (data: any, filename: string, sheetName: string) => {
  // Crear un elemento <a> para la descarga
  const downloadLink = document.createElement("a")

  // Convertir los datos a un Blob
  const blob = new Blob([data], { type: "application/octet-stream" })

  // Crear una URL para el Blob
  const url = window.URL.createObjectURL(blob)

  // Configurar el enlace de descarga
  downloadLink.href = url
  downloadLink.download = filename

  // Añadir el enlace al DOM, hacer clic y luego eliminarlo
  document.body.appendChild(downloadLink)
  downloadLink.click()
  document.body.removeChild(downloadLink)

  // Liberar la URL del objeto
  setTimeout(() => {
    window.URL.revokeObjectURL(url)
  }, 100)
}

// Modificar el componente AfiliadoForm para quitar los botones del formulario
const AfiliadoForm = ({
  afiliado,
  onSave,
  onCancel,
}: {
  afiliado: Partial<Afiliado>
  onSave: (data: Partial<Afiliado>) => void
  onCancel: () => void
}) => {
  const [formData, setFormData] = useState<Partial<Afiliado>>(afiliado)

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {allColumns.map((column) => (
          <div key={column.key} className="space-y-2">
            <Label htmlFor={column.key}>{column.label}</Label>
            {column.key === "sexo" ? (
              <Select
                value={String(formData[column.key] || "")}
                onValueChange={(value) => handleChange(column.key, value)}
              >
                <SelectTrigger id={column.key}>
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Masculino</SelectItem>
                  <SelectItem value="F">Femenino</SelectItem>
                </SelectContent>
              </Select>
            ) : column.key === "tipoDocumento" ? (
              <Select
                value={String(formData[column.key] || "")}
                onValueChange={(value) => handleChange(column.key, value)}
              >
                <SelectTrigger id={column.key}>
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                  <SelectItem value="TI">Tarjeta de Identidad</SelectItem>
                  <SelectItem value="RC">Registro Civil</SelectItem>
                  <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                </SelectContent>
              </Select>
            ) : column.key === "estadoAfiliacion" ? (
              <Select
                value={String(formData[column.key] || "")}
                onValueChange={(value) => handleChange(column.key, value)}
              >
                <SelectTrigger id={column.key}>
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Suspendido">Suspendido</SelectItem>
                  <SelectItem value="Retirado">Retirado</SelectItem>
                </SelectContent>
              </Select>
            ) : column.key === "tipoAfiliado" ? (
              <Select
                value={String(formData[column.key] || "")}
                onValueChange={(value) => handleChange(column.key, value)}
              >
                <SelectTrigger id={column.key}>
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cotizante">Cotizante</SelectItem>
                  <SelectItem value="Beneficiario">Beneficiario</SelectItem>
                </SelectContent>
              </Select>
            ) : column.key === "discapacidad" || column.key === "gestante" || column.key === "firmado" ? (
              <Select
                value={String(formData[column.key] || "")}
                onValueChange={(value) => handleChange(column.key, value)}
              >
                <SelectTrigger id={column.key}>
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sí">Sí</SelectItem>
                  <SelectItem value="No">No</SelectItem>
                </SelectContent>
              </Select>
            ) : column.key === "fechaNacimiento" || column.key === "fechaAfiliacion" || column.key === "fechaActual" ? (
              <Input
                id={column.key}
                type="date"
                value={String(formData[column.key] || "")}
                onChange={(e) => handleChange(column.key, e.target.value)}
              />
            ) : column.key === "edadCumplida" || column.key === "edadAnios" || column.key === "edadMeses" ? (
              <Input
                id={column.key}
                type="number"
                value={String(formData[column.key] || "")}
                onChange={(e) => handleChange(column.key, Number.parseInt(e.target.value) || 0)}
              />
            ) : (
              <Input
                id={column.key}
                value={String(formData[column.key] || "")}
                onChange={(e) => handleChange(column.key, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
    </form>
  )
}

// Valores únicos para filtros de columnas
const getUniqueValues = (data: any[], column: string) => {
  const values = new Set<string>()
  data.forEach((item) => {
    const value = item[column as keyof typeof item]
    if (value) values.add(String(value))
  })
  return Array.from(values).sort()
}

export default function DataPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [isImporting, setIsImporting] = useState(false)
  const [importProgress, setImportProgress] = useState(0)
  const [importStatus, setImportStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [importErrors, setImportErrors] = useState<string[]>([])
  const [currentData, setCurrentData] = useState<Afiliado[]>(mockData)
  const { toast } = useToast()
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false)
  const [importData, setImportData] = useState("")
  const [data, setData] = useState(mockData)
  const [filteredData, setFilteredData] = useState(mockData)
  const [sortState, setSortState] = useState<SortState>({ column: null, direction: null })
  const [filterState, setFilterState] = useState<FilterState>({})
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibility>(() => {
    // Por defecto, mostrar solo algunas columnas para no sobrecargar la vista inicial
    const initialVisibility: ColumnVisibility = {}
    allColumns.forEach((col) => {
      initialVisibility[col.key] = [
        "primerNombre",
        "primerApellido",
        "tipoDocumento",
        "numeroDocumento",
        "celular",
        "correo",
        "sexo",
        "cicloVida",
        "tipoAfiliado",
        "estadoAfiliacion",
        "ipsHorus",
      ].includes(col.key)
    })
    return initialVisibility
  })

  // Estados para el manejo de edición y creación de afiliados
  const [selectedAfiliado, setSelectedAfiliado] = useState<Afiliado | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isNewDialogOpen, setIsNewDialogOpen] = useState(false)
  const [newAfiliado, setNewAfiliado] = useState<Partial<Afiliado>>({})
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [itemsPerPage] = useState(15)
  const [currentPage, setCurrentPage] = useState(1)

  // Simular carga inicial
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  // Filtrar datos según término de búsqueda
  const filteredData2 = currentData.filter(
    (item) =>
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.numeroDocumento?.includes(searchTerm) ||
      item.correo?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Manejar selección de filas
  const handleSelectRow = (id: string) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]))
  }

  // Manejar selección de todas las filas
  const handleSelectAll = () => {
    if (selectedRows.length === filteredData2.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filteredData2.map((item) => item.numeroDocumento))
    }
  }

  // Función para manejar la importación de datos
  const handleImport = () => {
    console.log("Importando datos...")
    setIsImportDialogOpen(false)
    setImportData("")
  }

  // Función para exportar la plantilla de Excel
  const exportExcelTemplate = async () => {
    try {
      // Asegurarse de que XLSX esté cargado
      const XLSX_Module = await import("xlsx")

      const templateFields = allColumns.map((col) => col.label)
      const workbook = XLSX_Module.utils.book_new()
      const worksheet = XLSX_Module.utils.aoa_to_sheet([templateFields])
      XLSX_Module.utils.book_append_sheet(workbook, worksheet, "Plantilla Afiliados")

      // Generar el archivo Excel como array buffer
      const excelBuffer = XLSX_Module.write(workbook, { bookType: "xlsx", type: "array" })

      // Descargar el archivo
      downloadExcelFile(excelBuffer, "Plantilla_Afiliados.xlsx", "Plantilla Afiliados")

      toast({
        title: "Éxito",
        description: "Plantilla de Excel descargada correctamente.",
      })
    } catch (error) {
      console.error("Error al exportar plantilla:", error)
      toast({
        title: "Error",
        description: "No se pudo exportar la plantilla. Intente nuevamente.",
        variant: "destructive",
      })
    }
  }

  // Función para exportar los datos actuales
  const exportCurrentData = async () => {
    try {
      setIsExporting(true)

      // Crear un libro de trabajo y una hoja
      const wb = XLSX.utils.book_new()
      const ws = XLSX.utils.json_to_sheet(
        selectedRows.length > 0
          ? currentData.filter((item) => selectedRows.includes(item.numeroDocumento))
          : currentData,
      )

      // Añadir la hoja al libro
      XLSX.utils.book_append_sheet(wb, ws, "Afiliados")

      // Generar el archivo y descargarlo usando el método de navegador
      const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" })

      // Crear un blob con los datos
      const blob = new Blob([wbout], { type: "application/octet-stream" })

      // Crear una URL para el blob
      const url = window.URL.createObjectURL(blob)

      // Crear un enlace temporal y hacer clic en él para descargar
      const a = document.createElement("a")
      a.href = url
      a.download = "afiliados_export.xlsx"
      document.body.appendChild(a)
      a.click()

      // Limpiar
      setTimeout(() => {
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
      }, 0)

      toast({
        title: "Exportación completada",
        description: "Los datos han sido exportados exitosamente.",
      })
    } catch (error) {
      console.error("Error al exportar datos:", error)
      toast({
        title: "Error en la exportación",
        description: "No se pudieron exportar los datos. Intente nuevamente.",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  // Simular importación de datos
  const simulateImport = () => {
    setImportStatus("processing")
    setImportProgress(0)
    setImportErrors([])

    const interval = setInterval(() => {
      setImportProgress((prev) => {
        const newProgress = prev + 10
        if (newProgress >= 100) {
          clearInterval(interval)
          // Simular algunos errores aleatorios
          const hasErrors = Math.random() > 0.7
          if (hasErrors) {
            setImportStatus("error")
            setImportErrors([
              "Error en la fila 5: Formato de documento inválido",
              "Error en la fila 12: Correo electrónico duplicado",
              "Error en la fila 18: Fecha de nacimiento inválida",
            ])
          } else {
            setImportStatus("success")
            // Simular datos importados
            const newData = [
              ...currentData,
              {
                id: "6",
                document: "1122334455",
                name: "Laura Sánchez",
                age: 34,
                gender: "Femenino",
                address: "Calle 56 #78-90",
                phone: "3151122334",
                email: "laura.sanchez@example.com",
                status: "Activo",
                type: "Cotizante",
                lastUpdate: "2023-05-20",
                numeroDocumento: "1122334455",
                estadoAfiliacion: "Activo",
              },
              {
                id: "7",
                document: "6677889900",
                name: "Roberto Díaz",
                age: 42,
                gender: "Masculino",
                address: "Carrera 12 #34-56",
                phone: "3006677889",
                email: "roberto.diaz@example.com",
                status: "Activo",
                type: "Beneficiario",
                lastUpdate: "2023-05-19",
                numeroDocumento: "6677889900",
                estadoAfiliacion: "Activo",
              },
            ]
            setCurrentData(newData)
            toast({
              title: "Importación completada",
              description: "Se han importado 2 nuevos registros.",
            })
          }
          setIsImporting(false)
        }
        return newProgress
      })
    }, 300)

    return () => clearInterval(interval)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setIsImporting(true)
      // Aquí normalmente procesaríamos el archivo
      // Por ahora solo simulamos el proceso
      simulateImport()
    }
  }

  // Función para ordenar los datos
  const handleSort = (column: string) => {
    setSortState((prev) => {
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

  // Función para filtrar los datos
  const handleFilter = (column: string, value: string) => {
    setFilterState((prev) => ({
      ...prev,
      [column]: value,
    }))
  }

  // Función para cambiar la visibilidad de las columnas
  const toggleColumnVisibility = (column: string) => {
    setColumnVisibility((prev) => ({
      ...prev,
      [column]: !prev[column],
    }))
  }

  // Función para mostrar/ocultar todas las columnas
  const toggleAllColumns = (visible: boolean) => {
    const newVisibility: ColumnVisibility = {}
    allColumns.forEach((col) => {
      newVisibility[col.key] = visible
    })
    setColumnVisibility(newVisibility)
  }

  // Función para manejar el clic en una fila
  const handleRowClick = (afiliado: Afiliado) => {
    setSelectedAfiliado(afiliado)
    setIsEditDialogOpen(true)
  }

  // Función para guardar cambios en un afiliado
  const handleSaveAfiliado = (updatedAfiliado: Partial<Afiliado>) => {
    if (selectedAfiliado) {
      // Actualizar afiliado existente
      const updatedData = data.map((item) => (item.id === selectedAfiliado.id ? { ...item, ...updatedAfiliado } : item))
      setData(updatedData)
      setFilteredData(updatedData)
      setIsEditDialogOpen(false)
      setSelectedAfiliado(null)

      toast({
        title: "Afiliado actualizado",
        description: "Los datos del afiliado han sido actualizados correctamente.",
      })
    }
  }

  // Función para eliminar un afiliado
  const handleDeleteAfiliado = () => {
    if (!selectedAfiliado) return

    try {
      // Guardar el ID antes de limpiar el estado
      const idToDelete = selectedAfiliado.id
      const nombreAfiliado = `${selectedAfiliado.primerNombre} ${selectedAfiliado.primerApellido}`

      // Actualizar los datos
      const updatedData = data.filter((item) => item.id !== idToDelete)

      // Cerrar todos los diálogos y limpiar estados
      setShowDeleteConfirm(false)
      setIsEditDialogOpen(false)
      setSelectedAfiliado(null)

      // Actualizar los datos después de cerrar los diálogos
      setData(updatedData)
      setFilteredData(updatedData)

      // Mostrar notificación de éxito
      toast({
        title: "Afiliado eliminado",
        description: `${nombreAfiliado} ha sido eliminado correctamente.`,
      })
    } catch (error) {
      console.error("Error al eliminar afiliado:", error)
      toast({
        title: "Error",
        description: "Ocurrió un error al eliminar el afiliado. Intente nuevamente.",
        variant: "destructive",
      })
    }
  }

  // Función para crear un nuevo afiliado
  const handleCreateAfiliado = (newAfiliadoData: Partial<Afiliado>) => {
    const newId = Math.max(...data.map((item) => item.id)) + 1
    const afiliadoToAdd = {
      id: newId,
      ...newAfiliadoData,
    } as Afiliado

    const updatedData = [...data, afiliadoToAdd]
    setData(updatedData)
    setFilteredData(updatedData)
    setIsNewDialogOpen(false)
    setNewAfiliado({})

    toast({
      title: "Afiliado creado",
      description: "El nuevo afiliado ha sido creado correctamente.",
    })
  }

  // Función para limpiar un filtro específico
  const clearFilter = (column: string) => {
    setFilterState((prev) => {
      const newState = { ...prev }
      delete newState[column]
      return newState
    })
  }

  // Función para limpiar todos los filtros
  const clearAllFilters = () => {
    setFilterState({})
  }

  // Efecto para aplicar filtros y ordenamiento
  useEffect(() => {
    let result = [...data]

    // Aplicar filtros
    Object.entries(filterState).forEach(([column, value]) => {
      if (value && value.trim() !== "" && value !== "all") {
        result = result.filter((item) => {
          const itemValue = String(item[column as keyof typeof item] || "").toLowerCase()
          return itemValue.includes(value.toLowerCase())
        })
      }
    })

    // Aplicar ordenamiento
    if (sortState.column && sortState.direction) {
      result.sort((a, b) => {
        const valueA = a[sortState.column as keyof typeof a]
        const valueB = b[sortState.column as keyof typeof b]

        if (valueA < valueB) return sortState.direction === "asc" ? -1 : 1
        if (valueA > valueB) return sortState.direction === "asc" ? 1 : -1
        return 0
      })
    }

    setFilteredData(result)
  }, [filterState, sortState, data])

  // Obtener columnas visibles
  const visibleColumns = allColumns.filter((col) => columnVisibility[col.key])

  // Calcular datos paginados
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  // Calcular total de páginas
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 ml-[1cm] mt-[1cm] pr-[1cm] w-[calc(100%-1cm)]">
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-2xl font-bold tracking-tight">Gestión de Datos</h1>
          <div className="flex gap-2">
            <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 text-xs">
                  <FileUp className="mr-2 h-3 w-3" />
                  Importar
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                  <DialogTitle>Importar Datos de Afiliados</DialogTitle>
                  <DialogDescription>
                    Seleccione un método para importar los datos de afiliados al sistema.
                  </DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="excel" className="mt-4">
                  <TabsList className="grid grid-cols-2">
                    <TabsTrigger value="excel">Archivo Excel</TabsTrigger>
                    <TabsTrigger value="paste">Pegar Datos</TabsTrigger>
                  </TabsList>

                  <TabsContent value="excel" className="space-y-4 pt-4">
                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <FileSpreadsheet className="h-12 w-12 text-muted-foreground" />
                        <div className="space-y-2">
                          <h3 className="font-medium">Arrastre su archivo Excel aquí o haga clic para seleccionar</h3>
                          <p className="text-sm text-muted-foreground">Formatos soportados: .xlsx, .xls</p>
                        </div>
                        <Input
                          type="file"
                          accept=".xlsx,.xls"
                          className="max-w-xs"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              console.log("Archivo seleccionado:", e.target.files[0].name)
                            }
                          }}
                        />
                      </div>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium mb-2">El archivo Excel debe contener los siguientes campos:</p>
                      <p className="text-xs">{allColumns.map((col) => col.label).join(", ")}</p>
                    </div>
                  </TabsContent>

                  <TabsContent value="paste" className="space-y-4 pt-4">
                    <div className="grid gap-2">
                      <Label htmlFor="import-format">Formato de Datos</Label>
                      <Select defaultValue="csv">
                        <SelectTrigger id="import-format">
                          <SelectValue placeholder="Seleccione formato" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="csv">CSV (valores separados por comas)</SelectItem>
                          <SelectItem value="tsv">TSV (valores separados por tabulaciones)</SelectItem>
                          <SelectItem value="json">JSON</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="import-data">Datos a Importar</Label>
                      <Textarea
                        id="import-data"
                        placeholder="Pegue aquí los datos a importar..."
                        className="min-h-[200px]"
                        value={importData}
                        onChange={(e) => setImportData(e.target.value)}
                      />
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium mb-2">Campos requeridos:</p>
                      <p className="text-xs">{allColumns.map((col) => col.label).join(", ")}</p>
                    </div>
                  </TabsContent>
                </Tabs>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={handleImport}>Importar Datos</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 text-xs">
                  <Download className="mr-2 h-3 w-3" />
                  Exportar
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Button variant="outline" onClick={exportExcelTemplate}>
                      <FileSpreadsheet className="mr-2 h-3 w-3" />
                      Plantilla Excel
                    </Button>
                    <Button variant="outline" onClick={exportCurrentData}>
                      <Download className="mr-2 h-3 w-3" />
                      Datos Actuales
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            <Button size="sm" className="h-8 text-xs" onClick={() => setIsNewDialogOpen(true)}>
              <Plus className="mr-2 h-3 w-3" />
              Nuevo Afiliado
            </Button>
          </div>
        </div>

        <Card className="mb-3">
          <CardHeader className="py-2 px-3">
            <CardTitle className="text-sm font-medium">Filtros de búsqueda</CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3 w-3 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Buscar por nombre o documento..."
                  className="pl-8 h-8 text-xs"
                  onChange={(e) => {
                    handleFilter("primerNombre", e.target.value)
                    handleFilter("segundoNombre", e.target.value)
                    handleFilter("primerApellido", e.target.value)
                    handleFilter("segundoApellido", e.target.value)
                    handleFilter("numeroDocumento", e.target.value)
                  }}
                />
              </div>
              <Select onValueChange={(value) => handleFilter("estadoAfiliacion", value)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Estado de afiliación" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Activo">Activo</SelectItem>
                  <SelectItem value="Suspendido">Suspendido</SelectItem>
                  <SelectItem value="Retirado">Retirado</SelectItem>
                </SelectContent>
              </Select>
              <Select onValueChange={(value) => handleFilter("tipoAfiliado", value)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Tipo de afiliado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="Cotizante">Cotizante</SelectItem>
                  <SelectItem value="Beneficiario">Beneficiario</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-between">
              <Button
                variant="outline"
                size="sm"
                className="text-xs h-7"
                onClick={clearAllFilters}
                disabled={Object.keys(filterState).length === 0}
              >
                <Filter className="mr-2 h-3 w-3" />
                Limpiar filtros
              </Button>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs h-7">
                    <SlidersHorizontal className="mr-2 h-3 w-3" />
                    Columnas visibles
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 max-h-[400px] overflow-y-auto">
                  <div className="grid gap-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Mostrar columnas</h4>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => toggleAllColumns(true)}>
                          Todas
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => toggleAllColumns(false)}>
                          Ninguna
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {allColumns.map((column) => (
                        <div key={column.key} className="flex items-center space-x-2">
                          <Checkbox
                            id={`column-${column.key}`}
                            checked={columnVisibility[column.key]}
                            onCheckedChange={() => toggleColumnVisibility(column.key)}
                          />
                          <Label htmlFor={`column-${column.key}`} className="text-sm">
                            {column.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </CardContent>
        </Card>

        <div className="rounded-md border overflow-hidden">
          <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
            <Table>
              <TableHeader className="sticky top-0 bg-white z-10">
                <TableRow className="hover:bg-muted/50">
                  {visibleColumns.map((column) => (
                    <TableHead
                      key={column.key}
                      className={`whitespace-nowrap py-0.5 px-1 text-xs ${filterState[column.key] ? "bg-blue-50" : ""}`}
                    >
                      <div className="flex items-center gap-0.5">
                        <button
                          className="flex items-center gap-0.5 hover:text-primary"
                          onClick={() => handleSort(column.key)}
                        >
                          {column.label}
                          {sortState.column === column.key ? (
                            sortState.direction === "asc" ? (
                              <ArrowUp className="h-2.5 w-2.5" />
                            ) : sortState.direction === "desc" ? (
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
                              className={`h-4 w-4 p-0 ml-0.5 ${filterState[column.key] ? "text-blue-600" : ""}`}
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
                                value={filterState[column.key] || ""}
                                onChange={(e) => handleFilter(column.key, e.target.value)}
                              />
                              <div className="max-h-[200px] overflow-y-auto">
                                {getUniqueValues(data, column.key).map((value) => (
                                  <div key={value} className="flex items-center space-x-2 py-1">
                                    <Checkbox
                                      id={`${column.key}-${value}`}
                                      checked={filterState[column.key] === value}
                                      onCheckedChange={(checked) => {
                                        if (checked) {
                                          handleFilter(column.key, value)
                                        } else if (filterState[column.key] === value) {
                                          clearFilter(column.key)
                                        }
                                      }}
                                    />
                                    <Label htmlFor={`${column.key}-${value}`} className="text-xs">
                                      {value}
                                    </Label>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>

                        {filterState[column.key] && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div className="h-1.5 w-1.5 rounded-full bg-blue-500 ml-0.5"></div>
                              </TooltipTrigger>
                              <TooltipContent side="top">
                                <p className="text-xs">Filtrado por: {filterState[column.key]}</p>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => clearFilter(column.key)}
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
                {paginatedData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={visibleColumns.length} className="h-24 text-center">
                      No se encontraron resultados.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedData.map((afiliado) => (
                    <TableRow
                      key={afiliado.id}
                      className="h-5 hover:bg-muted/30 cursor-pointer text-xs"
                      onClick={() => handleRowClick(afiliado)}
                    >
                      {visibleColumns.map((column) => (
                        <TableCell key={column.key} className="py-0 px-1">
                          {column.key === "estadoAfiliacion" ? (
                            <Badge
                              variant={
                                afiliado.estadoAfiliacion === "Activo"
                                  ? "default"
                                  : afiliado.estadoAfiliacion === "Suspendido"
                                    ? "destructive"
                                    : "outline"
                              }
                              className={`text-[0.65rem] px-1 py-0 h-4 ${
                                afiliado.estadoAfiliacion === "Activo"
                                  ? "bg-green-500 text-white"
                                  : afiliado.estadoAfiliacion === "Suspendido"
                                    ? "bg-red-500"
                                    : ""
                              }`}
                            >
                              {afiliado.estadoAfiliacion}
                            </Badge>
                          ) : (
                            <TruncatedText
                              text={String(afiliado[column.key as keyof typeof afiliado] || "")}
                              maxLength={20}
                            />
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="text-xs text-muted-foreground">
            Mostrando <strong>{paginatedData.length}</strong> de <strong>{filteredData.length}</strong> registros
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-6 w-6 p-0"
            >
              <ChevronRight className="h-3 w-3 rotate-180" />
              <span className="sr-only">Página anterior</span>
            </Button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const pageNumber = i + 1
              return (
                <Button
                  key={pageNumber}
                  variant={currentPage === pageNumber ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNumber)}
                  className="h-6 w-6 p-0 text-xs"
                >
                  {pageNumber}
                </Button>
              )
            })}
            {totalPages > 5 && <span className="text-xs">...</span>}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-6 w-6 p-0"
            >
              <ChevronRight className="h-3 w-3" />
              <span className="sr-only">Página siguiente</span>
            </Button>
          </div>
        </div>
      </main>

      {/* Diálogo para editar afiliado */}
      <Dialog
        open={isEditDialogOpen}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedAfiliado(null)
          }
          setIsEditDialogOpen(open)
        }}
      >
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle>Editar Afiliado</DialogTitle>
            <DialogDescription>Modifique la información del afiliado o elimínelo del sistema.</DialogDescription>
          </DialogHeader>

          {selectedAfiliado && (
            <>
              <AfiliadoForm
                afiliado={selectedAfiliado}
                onSave={handleSaveAfiliado}
                onCancel={() => setIsEditDialogOpen(false)}
              />

              <DialogFooter className="flex justify-between items-center border-t pt-4 mt-4 w-full">
                <Button
                  variant="destructive"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex items-center"
                  type="button"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar Afiliado
                </Button>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      // Simular el envío del formulario
                      handleSaveAfiliado(selectedAfiliado)
                    }}
                  >
                    Guardar Cambios
                  </Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Diálogo de confirmación para eliminar */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
              Confirmar eliminación
            </DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar este afiliado? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleDeleteAfiliado}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo para nuevo afiliado */}
      <Dialog open={isNewDialogOpen} onOpenChange={setIsNewDialogOpen}>
        <DialogContent className="sm:max-w-[900px]">
          <DialogHeader>
            <DialogTitle>Nuevo Afiliado</DialogTitle>
            <DialogDescription>Complete la información para crear un nuevo afiliado en el sistema.</DialogDescription>
          </DialogHeader>

          <AfiliadoForm
            afiliado={newAfiliado}
            onSave={handleCreateAfiliado}
            onCancel={() => setIsNewDialogOpen(false)}
          />

          <DialogFooter className="border-t pt-4 mt-4">
            <Button type="button" variant="outline" onClick={() => setIsNewDialogOpen(false)}>
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={() => {
                // Simular el envío del formulario
                handleCreateAfiliado(newAfiliado)
              }}
            >
              Crear Afiliado
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
