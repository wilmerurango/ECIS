"use client"

import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import DashboardHeader from "@/components/dashboard-header"
import { Plus, Search, UserCog, ChevronLeft, FileSignature } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { SignaturePad } from "@/components/signature-pad"
import { useToast } from "@/components/ui/use-toast"

// Mock data for demonstration
const mockUsersData = [
  {
    id: 1,
    name: "Admin Principal",
    email: "admin@weandata.com",
    role: "Administrador",
    department: "Tecnología",
    lastActive: "Hoy, 10:45 AM",
    status: "Activo",
    signature: null,
  },
  {
    id: 2,
    name: "Juan Pérez",
    email: "juan.perez@weandata.com",
    role: "Analista",
    department: "Operaciones",
    lastActive: "Ayer, 3:20 PM",
    status: "Activo",
    signature: null,
  },
  {
    id: 3,
    name: "María López",
    email: "maria.lopez@weandata.com",
    role: "Supervisor",
    department: "Afiliaciones",
    lastActive: "Hoy, 9:15 AM",
    status: "Activo",
    signature: null,
  },
  {
    id: 4,
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@weandata.com",
    role: "Auditor",
    department: "Auditoría",
    lastActive: "18/03/2023, 11:30 AM",
    status: "Inactivo",
    signature: null,
  },
  {
    id: 5,
    name: "Ana Martínez",
    email: "ana.martinez@weandata.com",
    role: "Analista",
    department: "Operaciones",
    lastActive: "Hoy, 8:45 AM",
    status: "Activo",
    signature: null,
  },
]

// Mock data for roles
const mockRoles = [
  {
    id: 1,
    name: "Administrador",
    users: 1,
    permissions: "Acceso completo al sistema",
  },
  {
    id: 2,
    name: "Supervisor",
    users: 3,
    permissions: "Gestión de datos, reportes, auditoría",
  },
  {
    id: 3,
    name: "Analista",
    users: 8,
    permissions: "Consulta y edición de datos, reportes básicos",
  },
  {
    id: 4,
    name: "Auditor",
    users: 2,
    permissions: "Consulta de datos, reportes de auditoría",
  },
  {
    id: 5,
    name: "Consulta",
    users: 5,
    permissions: "Solo consulta de datos",
  },
]

export default function UsersPage() {
  const [isSignatureDialogOpen, setIsSignatureDialogOpen] = useState(false)
  const [currentUserForSignature, setCurrentUserForSignature] = useState<any>(null)
  const [savedSignature, setSavedSignature] = useState<string | null>(null)
  const [mockUsers, setMockUsers] = useState(mockUsersData)
  const { toast } = useToast()

  const handleOpenSignatureDialog = (user: any) => {
    setCurrentUserForSignature(user)
    // Cargar la firma guardada si existe
    const existingSignature = user.signature || null
    setSavedSignature(existingSignature)
    setIsSignatureDialogOpen(true)
  }

  const handleSaveSignature = (signature: string | null) => {
    if (currentUserForSignature && signature) {
      // Actualizar la firma en los datos del usuario
      const updatedUsers = mockUsers.map((user) =>
        user.id === currentUserForSignature.id ? { ...user, signature } : user,
      )
      setMockUsers(updatedUsers)

      toast({
        title: "Firma guardada",
        description: "La firma ha sido guardada correctamente y se usará en documentos automáticamente.",
      })
    }
    setIsSignatureDialogOpen(false)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard">
                  <ChevronLeft className="h-4 w-4" />
                  <span>Volver</span>
                </Link>
              </Button>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Usuarios</h1>
            <p className="text-muted-foreground">Administre usuarios y roles del sistema.</p>
          </div>
          <div className="flex gap-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Usuario
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium">Usuarios</CardTitle>
                  <div className="relative w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Buscar usuarios..." className="pl-8 w-full" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Usuario</TableHead>
                      <TableHead>Rol</TableHead>
                      <TableHead>Departamento</TableHead>
                      <TableHead>Última Actividad</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">{user.name}</span>
                            <span className="text-xs text-muted-foreground">{user.email}</span>
                          </div>
                        </TableCell>
                        <TableCell>{user.role}</TableCell>
                        <TableCell>{user.department}</TableCell>
                        <TableCell>{user.lastActive}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === "Activo" ? "default" : "secondary"}>{user.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                            }}
                          >
                            <UserCog className="h-4 w-4" />
                            <span className="sr-only">Editar</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleOpenSignatureDialog(user)
                            }}
                          >
                            <FileSignature className="h-4 w-4" />
                            <span className="sr-only">Gestionar Firma</span>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-medium">Roles y Permisos</CardTitle>
                <CardDescription>Gestione los roles del sistema y sus permisos asociados.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRoles.map((role) => (
                    <div key={role.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">{role.name}</h3>
                        <Badge variant="outline">{role.users} usuarios</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{role.permissions}</p>
                      <div className="mt-3 flex justify-end">
                        <Button variant="ghost" size="sm">
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      {/* Diálogo para gestionar firma digitalizada */}
      <Dialog open={isSignatureDialogOpen} onOpenChange={setIsSignatureDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Gestionar Firma Digitalizada</DialogTitle>
            <DialogDescription>
              Esta firma se utilizará automáticamente en documentos y consentimientos informados.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {currentUserForSignature && (
              <div className="text-sm">
                <p>
                  <strong>Usuario:</strong> {currentUserForSignature.name}
                </p>
                <p>
                  <strong>Cargo:</strong> {currentUserForSignature.role}
                </p>
              </div>
            )}

            {savedSignature && (
              <div className="space-y-2">
                <Label>Firma actual:</Label>
                <div className="border rounded-md p-2 bg-white">
                  <img
                    src={savedSignature || "/placeholder.svg"}
                    alt="Firma actual"
                    className="max-h-[100px] mx-auto"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label>Nueva firma:</Label>
              <SignaturePad onChange={setSavedSignature} width={500} height={200} />
            </div>
          </div>

          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setIsSignatureDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => handleSaveSignature(savedSignature)}>Guardar Firma</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
