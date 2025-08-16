"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import DashboardHeader from "@/components/dashboard-header"
import { ChevronLeft, FileUp, UserPlus, Search, Filter, CalendarIcon, Users } from "lucide-react"
import Link from "next/link"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { UnifiedFormsModal } from "@/components/unified-forms-modal"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

// Definir la interfaz para el usuario
interface User {
  id: number
  document: string
  documentType: string
  name: string
  address: string
  municipality: string
  department: string
  status: string
  priority: string
  completedForms: number
  pendingForms: number
  completedFormIds: number[]
}

// Datos de ejemplo para usuarios
const initialUsers: User[] = [
  {
    id: 1,
    document: "1234567890",
    documentType: "CC",
    name: "Juan Carlos Pérez Gómez",
    address: "Calle 123 # 45-67, Barrio Central",
    municipality: "Bogotá D.C.",
    department: "Cundinamarca",
    status: "Pendiente",
    priority: "Alta",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
  {
    id: 2,
    document: "0987654321",
    documentType: "CC",
    name: "María Fernanda López Rodríguez",
    address: "Carrera 78 # 23-45, Barrio Norte",
    municipality: "Medellín",
    department: "Antioquia",
    status: "Pendiente",
    priority: "Media",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
  {
    id: 3,
    document: "5678901234",
    documentType: "CC",
    name: "Carlos Martínez Díaz",
    address: "Avenida 56 # 89-12, Barrio Sur",
    municipality: "Cali",
    department: "Valle del Cauca",
    status: "Pendiente",
    priority: "Baja",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
  {
    id: 4,
    document: "9012345678",
    documentType: "TI",
    name: "Ana María García Sánchez",
    address: "Diagonal 34 # 12-56, Barrio Oriental",
    municipality: "Barranquilla",
    department: "Atlántico",
    status: "Pendiente",
    priority: "Alta",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
  {
    id: 5,
    document: "3456789012",
    documentType: "CC",
    name: "Pedro José Ramírez Vargas",
    address: "Transversal 90 # 67-34, Barrio Occidental",
    municipality: "Bucaramanga",
    department: "Santander",
    status: "Pendiente",
    priority: "Media",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
  {
    id: 6,
    document: "8901234567",
    documentType: "CE",
    name: "Laura Sofía Mendoza Torres",
    address: "Calle 45 # 23-78, Barrio Centro",
    municipality: "Cartagena",
    department: "Bolívar",
    status: "Pendiente",
    priority: "Alta",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
  {
    id: 7,
    document: "2345678901",
    documentType: "CC",
    name: "Roberto Andrés Jiménez Castro",
    address: "Carrera 12 # 34-56, Barrio Nuevo",
    municipality: "Pereira",
    department: "Risaralda",
    status: "Pendiente",
    priority: "Baja",
    completedForms: 0,
    pendingForms: 7,
    completedFormIds: [],
  },
]

export default function FormsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("users")
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null)
  const [selectedUserDocument, setSelectedUserDocument] = useState<string | null>(null)
  const [selectedUserName, setSelectedUserName] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [date, setDate] = useState<Date>(new Date())

  // Equipo ECIS simulado para el usuario logueado
  const equipoECIS = "Equipo Norte - ECIS-001"

  // Filtrar usuarios según los criterios de búsqueda y filtros
  const filteredUsers = users.filter((user) => {
    // Filtro de búsqueda
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.document.includes(searchTerm)

    // Filtro de estado
    const matchesStatus = statusFilter === "all" || user.status.toLowerCase() === statusFilter.toLowerCase()

    // Filtro de prioridad
    const matchesPriority = priorityFilter === "all" || user.priority.toLowerCase() === priorityFilter.toLowerCase()

    return matchesSearch && matchesStatus && matchesPriority
  })

  // Función para manejar la selección de un usuario
  const handleSelectUser = (userId: number, document: string, name: string) => {
    setSelectedUserId(userId)
    setSelectedUserDocument(document)
    setSelectedUserName(name)
    setIsModalOpen(true)
  }

  // Función para cerrar el modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedUserId(null)
    setSelectedUserDocument(null)
    setSelectedUserName(null)
  }

  // Función para actualizar los formularios completados de un usuario
  const handleFormsCompleted = (userId: number, completedForms: number[]) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id === userId) {
          // Crear un nuevo array con los formularios completados (sin duplicados)
          const newCompletedForms = [...new Set([...completedForms])]

          // Actualizar el estado del usuario
          const newStatus =
            newCompletedForms.length === 7 ? "Completado" : newCompletedForms.length > 0 ? "En progreso" : "Pendiente"

          return {
            ...user,
            completedFormIds: newCompletedForms,
            completedForms: newCompletedForms.length,
            pendingForms: 7 - newCompletedForms.length,
            status: newStatus,
          }
        }
        return user
      }),
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <ChevronLeft className="h-4 w-4" />
                  <span>Volver</span>
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileUp className="mr-2 h-4 w-4" />
              Importar Usuarios
            </Button>
            <Button>
              <UserPlus className="mr-2 h-4 w-4" />
              Nuevo Usuario
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsContent value="users">
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                  <div>
                    <CardTitle>Usuarios para Diligenciar Fichas</CardTitle>
                    <CardDescription>
                      Lista de usuarios a los que se les debe diligenciar fichas de caracterización.
                    </CardDescription>
                  </div>

                  {/* Campos de fecha y equipo ECIS en horizontal */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div>
                      <label htmlFor="date-picker" className="block text-sm font-medium text-gray-700 mb-1">
                        Fecha de visita:
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id="date-picker"
                            variant={"outline"}
                            className={cn(
                              "w-[200px] justify-start text-left font-normal",
                              !date && "text-muted-foreground",
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP", { locale: es }) : <span>Seleccionar fecha</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={(newDate) => newDate && setDate(newDate)}
                            initialFocus
                            locale={es}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div>
                      <label htmlFor="ecis-team" className="block text-sm font-medium text-gray-700 mb-1">
                        Equipo ECIS asignado:
                      </label>
                      <div className="flex items-center h-10 px-4 py-2 rounded-md border border-input bg-background text-sm text-muted-foreground w-[200px]">
                        <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>{equipoECIS}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0 sm:p-2">
                <div className="space-y-3">
                  <div className="flex flex-col md:flex-row gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Buscar por nombre o documento..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos los estados</SelectItem>
                        <SelectItem value="pendiente">Pendiente</SelectItem>
                        <SelectItem value="en progreso">En progreso</SelectItem>
                        <SelectItem value="completado">Completado</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                      <SelectTrigger className="w-full md:w-[180px]">
                        <SelectValue placeholder="Prioridad" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas las prioridades</SelectItem>
                        <SelectItem value="alta">Alta</SelectItem>
                        <SelectItem value="media">Media</SelectItem>
                        <SelectItem value="baja">Baja</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="icon" className="hidden md:flex">
                      <Filter className="h-4 w-4" />
                      <span className="sr-only">Más filtros</span>
                    </Button>
                  </div>

                  <div className="rounded-md border">
                    <Table className="border-collapse">
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="py-2">Documento</TableHead>
                          <TableHead className="py-2">Nombre</TableHead>
                          <TableHead className="hidden md:table-cell py-2">Dirección</TableHead>
                          <TableHead className="hidden md:table-cell py-2">Municipio</TableHead>
                          <TableHead className="py-2">Estado</TableHead>
                          <TableHead className="py-2">Prioridad</TableHead>
                          <TableHead className="text-center py-2">Fichas Diligenciadas</TableHead>
                          <TableHead className="text-center py-2">Fichas Pendientes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={8} className="text-center py-6 text-muted-foreground">
                              No se encontraron usuarios que coincidan con los criterios de búsqueda.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredUsers.map((user) => (
                            <TableRow
                              key={user.id}
                              className="cursor-pointer hover:bg-muted/50 py-1"
                              onClick={() => handleSelectUser(user.id, user.document, user.name)}
                            >
                              <TableCell className="font-medium py-2">
                                {user.documentType} {user.document}
                              </TableCell>
                              <TableCell className="py-2">{user.name}</TableCell>
                              <TableCell className="hidden md:table-cell py-2">{user.address}</TableCell>
                              <TableCell className="hidden md:table-cell py-2">{user.municipality}</TableCell>
                              <TableCell className="py-2">
                                <Badge
                                  variant={
                                    user.status === "Completado"
                                      ? "default"
                                      : user.status === "En progreso"
                                        ? "secondary"
                                        : "outline"
                                  }
                                >
                                  {user.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="py-2">
                                <Badge
                                  variant="outline"
                                  className={
                                    user.priority === "Alta"
                                      ? "border-red-500 text-red-500"
                                      : user.priority === "Media"
                                        ? "border-yellow-500 text-yellow-500"
                                        : "border-green-500 text-green-500"
                                  }
                                >
                                  {user.priority}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-center font-medium py-2">{user.completedForms}</TableCell>
                              <TableCell className="text-center font-medium py-2">
                                <span className={user.pendingForms > 0 ? "text-red-500" : "text-green-500"}>
                                  {user.pendingForms}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      Mostrando <strong>{filteredUsers.length}</strong> de <strong>{users.length}</strong> usuarios
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" disabled>
                        Anterior
                      </Button>
                      <Button variant="outline" size="sm" className="w-8 h-8 p-0">
                        1
                      </Button>
                      <Button variant="outline" size="sm">
                        Siguiente
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Modal unificado */}
        {selectedUserId !== null && (
          <UnifiedFormsModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            userId={selectedUserId}
            userDocument={selectedUserDocument || ""}
            userName={selectedUserName || ""}
            initialCompletedForms={users.find((u) => u.id === selectedUserId)?.completedFormIds || []}
            onFormsCompleted={(completedForms) => handleFormsCompleted(selectedUserId, completedForms)}
          />
        )}
      </main>
    </div>
  )
}
