import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

// Mock data for demonstration
const mockActivities = [
  {
    id: 1,
    action: "Actualización de datos",
    user: "Juan Pérez",
    timestamp: "Hoy, 09:30 AM",
    details: "Actualización de información de afiliado ID: 12345",
  },
  {
    id: 2,
    action: "Inicio de sesión",
    user: "Admin Principal",
    timestamp: "Hoy, 08:45 AM",
    details: "Inicio de sesión exitoso",
  },
  {
    id: 3,
    action: "Exportación de datos",
    user: "María López",
    timestamp: "Ayer, 03:20 PM",
    details: "Exportación de reporte de afiliados",
  },
  {
    id: 4,
    action: "Importación de datos",
    user: "Carlos Rodríguez",
    timestamp: "Ayer, 11:10 AM",
    details: "Importación de archivo 'afiliados_marzo.xlsx'",
  },
  {
    id: 5,
    action: "Creación de usuario",
    user: "Admin Principal",
    timestamp: "01/04/2023, 02:25 PM",
    details: "Creación de nuevo usuario: Ana Martínez",
  },
]

export default function RecentActivityTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Acción</TableHead>
          <TableHead>Usuario</TableHead>
          <TableHead>Fecha</TableHead>
          <TableHead>Detalles</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {mockActivities.map((activity) => (
          <TableRow key={activity.id}>
            <TableCell>
              <Badge
                variant={
                  activity.action.includes("Eliminación")
                    ? "destructive"
                    : activity.action.includes("Creación") || activity.action.includes("Actualización")
                      ? "default"
                      : "secondary"
                }
              >
                {activity.action}
              </Badge>
            </TableCell>
            <TableCell>{activity.user}</TableCell>
            <TableCell>{activity.timestamp}</TableCell>
            <TableCell className="max-w-xs truncate">{activity.details}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
