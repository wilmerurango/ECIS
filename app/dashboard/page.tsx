import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Users,
  Database,
  BarChart3,
  UserPlus,
  FileUp,
  AlertCircle,
  Clock,
  FileText,
  ListFilter,
  Calendar,
} from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import StatsCard from "@/components/stats-card"
import RecentActivityTable from "@/components/recent-activity-table"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Home</h1>
            <p className="text-muted-foreground">Bienvenido al sistema de gestión de datos WEAN Data SAS.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/dashboard/import">
              <Button>
                <FileUp className="mr-2 h-4 w-4" />
                Importar datos
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="Total Afiliados"
            value="12,345"
            description="Afiliados registrados"
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
          />
          <StatsCard
            title="Nuevos Afiliados"
            value="128"
            description="Últimos 30 días"
            icon={<UserPlus className="h-4 w-4 text-muted-foreground" />}
            trend="+14%"
          />
          <StatsCard
            title="Alertas"
            value="7"
            description="Requieren atención"
            icon={<AlertCircle className="h-4 w-4 text-muted-foreground" />}
            trend="-3%"
            trendDirection="down"
          />
          <StatsCard
            title="Última Actualización"
            value="Hoy"
            description="12:45 PM"
            icon={<Clock className="h-4 w-4 text-muted-foreground" />}
          />
        </div>

        <Tabs defaultValue="overview" className="mb-8">
          <TabsList>
            <TabsTrigger value="overview">Vista General</TabsTrigger>
            <TabsTrigger value="demographics">Demografía</TabsTrigger>
            <TabsTrigger value="status">Estado de Afiliación</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Distribución por Sexo</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground text-sm">Gráfico de distribución por sexo</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Distribución por Edad</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground text-sm">Gráfico de distribución por edad</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Afiliaciones por Mes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground text-sm">Gráfico de afiliaciones mensuales</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="demographics">
            <Card>
              <CardHeader>
                <CardTitle>Información Demográfica</CardTitle>
                <CardDescription>Análisis detallado de la distribución demográfica de los afiliados.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-muted-foreground">Gráficos demográficos detallados</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="status">
            <Card>
              <CardHeader>
                <CardTitle>Estado de Afiliación</CardTitle>
                <CardDescription>Distribución de afiliados por estado de afiliación.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-muted-foreground">Gráficos de estado de afiliación</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="grid gap-4 md:grid-cols-7">
          <Card className="md:col-span-4">
            <CardHeader>
              <CardTitle>Actividad Reciente</CardTitle>
              <CardDescription>Últimas acciones realizadas en el sistema.</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentActivityTable />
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
