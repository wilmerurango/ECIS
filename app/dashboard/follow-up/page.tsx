"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Calendar, FileText, ListFilter } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import Link from "next/link"

export default function FollowUpPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Seguimiento y Bitácoras</h1>
            <p className="text-muted-foreground">Registro de actividades, seguridad y cumplimiento normativo.</p>
          </div>
          <div className="flex gap-2">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Seguimiento
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-7">
          <Card className="md:col-span-4">
            <CardHeader>
              <CardTitle>Seguimientos Recientes</CardTitle>
              <CardDescription>Últimas acciones realizadas en el sistema.</CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <p>Seguimientos Recientes</p>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>Acceso Rápido</CardTitle>
              <CardDescription>Acceda rápidamente a las funciones principales.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <Link href="/dashboard/data">
                  <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-2">
                    <Database className="h-6 w-6" />
                    <span>Gestión de Datos</span>
                  </Button>
                </Link>
                <Link href="/dashboard/agenda-management">
                  <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-2">
                    <Calendar className="h-6 w-6" />
                    <span>Gestión de Agendas</span>
                  </Button>
                </Link>
                <Link href="/dashboard/forms">
                  <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-2">
                    <FileText className="h-6 w-6" />
                    <span>Desarrollo de la Visita</span>
                  </Button>
                </Link>
                <Link href="/dashboard/prioritization">
                  <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-2">
                    <ListFilter className="h-6 w-6" />
                    <span>Gestión de Priorización</span>
                  </Button>
                </Link>
                <Link href="/dashboard/reports">
                  <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center gap-2">
                    <BarChart3 className="h-6 w-6" />
                    <span>Reportes</span>
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
