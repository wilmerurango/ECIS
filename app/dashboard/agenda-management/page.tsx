"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Clock } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import { AgendaContentModal } from "@/components/agenda-content-modal"

export default function AgendaManagementPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalContent, setModalContent] = useState<"ecis" | "routes" | "scheduling" | "follow-up">("ecis")

  const openModal = (content: "ecis" | "routes" | "scheduling" | "follow-up") => {
    setModalContent(content)
    setModalOpen(true)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 w-full px-10 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestión de Agendas</h1>
            <p className="text-muted-foreground">Administración de equipos ECIS, rutas y programación de visitas</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Equipos ECIS</CardTitle>
              <CardDescription>Gestión de Equipos de Cuidado Integral en Salud</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="rounded-full bg-primary/10 p-6 mb-4">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <p className="text-center mb-6">
                Configure y administre los equipos ECIS, asigne profesionales y defina capacidades.
              </p>
              <Button className="w-full" onClick={() => openModal("ecis")}>
                Gestionar Equipos ECIS
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Agendamiento</CardTitle>
              <CardDescription>Programación de visitas a familias</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="rounded-full bg-primary/10 p-6 mb-4">
                <Calendar className="h-12 w-12 text-primary" />
              </div>
              <p className="text-center mb-6">Programe y gestione las visitas a familias, asigne equipos y horarios.</p>
              <Button className="w-full" onClick={() => openModal("scheduling")}>
                Gestionar Agendamiento
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Resumen de Agendamiento</CardTitle>
              <CardDescription>Visión general del estado de las visitas programadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <div className="bg-background border rounded-lg p-4 w-full">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Equipos Activos</h3>
                  </div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-sm text-muted-foreground">Equipos ECIS en operación</p>
                </div>

                <div className="bg-background border rounded-lg p-4 w-full">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Visitas Programadas</h3>
                  </div>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-sm text-muted-foreground">Para los próximos 7 días</p>
                </div>

                <div className="bg-background border rounded-lg p-4 w-full">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <h3 className="font-medium">Tiempo Promedio</h3>
                  </div>
                  <p className="text-2xl font-bold">45 min</p>
                  <p className="text-sm text-muted-foreground">Duración promedio por visita</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modal para mostrar el contenido */}
        <AgendaContentModal isOpen={modalOpen} onClose={() => setModalOpen(false)} contentType={modalContent} />
      </main>
    </div>
  )
}
