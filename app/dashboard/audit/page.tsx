import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import DashboardHeader from "@/components/dashboard-header"
import { Download, Filter, Search, ChevronLeft } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

// Mock data for demonstration
const mockAuditLogs = [
  {
    id: 1,
    action: "Inicio de sesión",
    user: "Admin Principal",
    timestamp: "2023-04-03 10:45:22",
    ipAddress: "192.168.1.100",
    details: "Inicio de sesión exitoso",
    module: "Autenticación",
  },
  {
    id: 2,
    action: "Actualización de datos",
    user: "Juan Pérez",
    timestamp: "2023-04-03 09:30:15",
    ipAddress: "192.168.1.120",
    details: "Actualización de información de afiliado ID: 12345",
    module: "Gestión de Datos",
  },
  {
    id: 3,
    action: "Exportación de datos",
    user: "María López",
    timestamp: "2023-04-02 15:20:45",
    ipAddress: "192.168.1.105",
    details: "Exportación de reporte de afiliados",
    module: "Reportes",
  },
  {
    id: 4,
    action: "Importación de datos",
    user: "Carlos Rodríguez",
    timestamp: "2023-04-02 11:10:33",
    ipAddress: "192.168.1.110",
    details: "Importación de archivo 'afiliados_marzo.xlsx'",
    module: "Importación",
  },
  {
    id: 5,
    action: "Creación de usuario",
    user: "Admin Principal",
    timestamp: "2023-04-01 14:25:18",
    ipAddress: "192.168.1.100",
    details: "Creación de nuevo usuario: Ana Martínez",
    module: "Gestión de Usuarios",
  },
  {
    id: 6,
    action: "Modificación de permisos",
    user: "Admin Principal",
    timestamp: "2023-04-01 14:30:05",
    ipAddress: "192.168.1.100",
    details: "Actualización de permisos para rol: Analista",
    module: "Gestión de Usuarios",
  },
  {
    id: 7,
    action: "Eliminación de registro",
    user: "Juan Pérez",
    timestamp: "2023-03-31 16:45:12",
    ipAddress: "192.168.1.120",
    details: "Eliminación de registro duplicado ID: 54321",
    module: "Gestión de Datos",
  },
]

export default function AuditPage() {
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
            <h1 className="text-3xl font-bold tracking-tight">Auditoría</h1>
            <p className="text-muted-foreground">Registro de actividades y cambios en el sistema.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar Registros
            </Button>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Filtros de auditoría</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Buscar en registros..." className="pl-8" />
              </div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Módulo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los módulos</SelectItem>
                  <SelectItem value="auth">Autenticación</SelectItem>
                  <SelectItem value="data">Gestión de Datos</SelectItem>
                  <SelectItem value="users">Gestión de Usuarios</SelectItem>
                  <SelectItem value="import">Importación</SelectItem>
                  <SelectItem value="reports">Reportes</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Acción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las acciones</SelectItem>
                  <SelectItem value="login">Inicio de sesión</SelectItem>
                  <SelectItem value="create">Creación</SelectItem>
                  <SelectItem value="update">Actualización</SelectItem>
                  <SelectItem value="delete">Eliminación</SelectItem>
                  <SelectItem value="export">Exportación</SelectItem>
                  <SelectItem value="import">Importación</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Hoy</SelectItem>
                  <SelectItem value="yesterday">Ayer</SelectItem>
                  <SelectItem value="week">Última semana</SelectItem>
                  <SelectItem value="month">Último mes</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm" className="mt-4 text-xs">
              <Filter className="mr-2 h-3 w-3" />
              Más filtros
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Registros de auditoría</CardTitle>
            <CardDescription>Historial completo de actividades y cambios en el sistema.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Acción</TableHead>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Fecha y Hora</TableHead>
                  <TableHead>Dirección IP</TableHead>
                  <TableHead>Módulo</TableHead>
                  <TableHead>Detalles</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockAuditLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <Badge
                        variant={
                          log.action.includes("Eliminación")
                            ? "destructive"
                            : log.action.includes("Creación") || log.action.includes("Actualización")
                              ? "default"
                              : "secondary"
                        }
                      >
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.user}</TableCell>
                    <TableCell>{log.timestamp}</TableCell>
                    <TableCell>{log.ipAddress}</TableCell>
                    <TableCell>{log.module}</TableCell>
                    <TableCell className="max-w-xs truncate">{log.details}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-muted-foreground">
                Mostrando <strong>1-7</strong> de <strong>245</strong> registros
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>
                  Anterior
                </Button>
                <Button variant="outline" size="sm" className="w-8 h-8 p-0">
                  1
                </Button>
                <Button variant="outline" size="sm" className="w-8 h-8 p-0">
                  2
                </Button>
                <Button variant="outline" size="sm" className="w-8 h-8 p-0">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  Siguiente
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
