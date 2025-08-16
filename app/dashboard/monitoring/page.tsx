"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, MapPin, CheckCircle, AlertCircle } from "lucide-react"
import DashboardHeader from "@/components/dashboard-header"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function MonitoringPage() {
  const [activeTab, setActiveTab] = useState("agendamientos")

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 w-full px-10 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Seguimiento y Control</h1>
            <p className="text-muted-foreground">Monitoreo de agendamientos, visitas y seguimiento de actividades</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Agendamientos</CardTitle>
              <CardDescription>Total de visitas agendadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Calendar className="h-8 w-8 text-primary mr-3" />
                  <span className="text-3xl font-bold">124</span>
                </div>
                <Badge>Este mes</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Visitas Completadas</CardTitle>
              <CardDescription>Visitas realizadas con éxito</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                  <span className="text-3xl font-bold">87</span>
                </div>
                <div className="flex flex-col items-end">
                  <Badge variant="outline" className="bg-green-50">
                    70%
                  </Badge>
                  <span className="text-xs text-muted-foreground mt-1">del total</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Pendientes</CardTitle>
              <CardDescription>Visitas por realizar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <AlertCircle className="h-8 w-8 text-amber-500 mr-3" />
                  <span className="text-3xl font-bold">37</span>
                </div>
                <div className="flex flex-col items-end">
                  <Badge variant="outline" className="bg-amber-50">
                    30%
                  </Badge>
                  <span className="text-xs text-muted-foreground mt-1">del total</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="mb-4">
            <TabsTrigger value="agendamientos">Agendamientos</TabsTrigger>
            <TabsTrigger value="visitas">Visitas</TabsTrigger>
            <TabsTrigger value="equipos">Equipos ECIS</TabsTrigger>
          </TabsList>

          <TabsContent value="agendamientos">
            <Card>
              <CardHeader>
                <CardTitle>Seguimiento de Agendamientos de Visitas</CardTitle>
                <CardDescription>Monitoreo del estado de las visitas agendadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">Progreso General</h3>
                      <span className="text-sm text-muted-foreground">70%</span>
                    </div>
                    <Progress value={70} className="h-2" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                            <Clock className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-base">Próximas Visitas</CardTitle>
                            <CardDescription>Agendadas para hoy</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 mt-2">
                          <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                            <div>
                              <p className="font-medium">María González</p>
                              <p className="text-sm text-muted-foreground">Calle 45 #23-12</p>
                            </div>
                            <Badge>10:30 AM</Badge>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                            <div>
                              <p className="font-medium">Juan Pérez</p>
                              <p className="text-sm text-muted-foreground">Carrera 67 #12-45</p>
                            </div>
                            <Badge>11:45 AM</Badge>
                          </div>
                          <div className="flex justify-between items-center p-3 bg-background rounded-md border">
                            <div>
                              <p className="font-medium">Ana Martínez</p>
                              <p className="text-sm text-muted-foreground">Avenida 5 #34-56</p>
                            </div>
                            <Badge>2:15 PM</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                            <MapPin className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-base">Distribución por Zonas</CardTitle>
                            <CardDescription>Visitas por localidad</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3 mt-2">
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">Zona Norte</span>
                              <span className="text-sm">42 visitas</span>
                            </div>
                            <Progress value={42} max={124} className="h-2" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">Zona Sur</span>
                              <span className="text-sm">35 visitas</span>
                            </div>
                            <Progress value={35} max={124} className="h-2" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">Zona Este</span>
                              <span className="text-sm">28 visitas</span>
                            </div>
                            <Progress value={28} max={124} className="h-2" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium">Zona Oeste</span>
                              <span className="text-sm">19 visitas</span>
                            </div>
                            <Progress value={19} max={124} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Estado de Agendamientos por Equipo</CardTitle>
                      <CardDescription>Distribución de visitas por equipo ECIS</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                              <span className="font-medium">Equipo ECIS 1</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                                <span className="text-sm">18/25</span>
                              </div>
                              <Badge variant="outline">72%</Badge>
                            </div>
                          </div>
                          <Progress value={72} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                              <span className="font-medium">Equipo ECIS 2</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                                <span className="text-sm">22/30</span>
                              </div>
                              <Badge variant="outline">73%</Badge>
                            </div>
                          </div>
                          <Progress value={73} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                              <span className="font-medium">Equipo ECIS 3</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                                <span className="text-sm">15/24</span>
                              </div>
                              <Badge variant="outline">63%</Badge>
                            </div>
                          </div>
                          <Progress value={63} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                              <span className="font-medium">Equipo ECIS 4</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                                <span className="text-sm">16/25</span>
                              </div>
                              <Badge variant="outline">64%</Badge>
                            </div>
                          </div>
                          <Progress value={64} className="h-2" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <div className="w-3 h-3 rounded-full bg-purple-500 mr-2"></div>
                              <span className="font-medium">Equipo ECIS 5</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                                <span className="text-sm">16/20</span>
                              </div>
                              <Badge variant="outline">80%</Badge>
                            </div>
                          </div>
                          <Progress value={80} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="visitas">
            <Card>
              <CardHeader>
                <CardTitle>Seguimiento de Visitas</CardTitle>
                <CardDescription>Estado y resultados de las visitas realizadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-muted-foreground">Contenido de seguimiento de visitas</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="equipos">
            <Card>
              <CardHeader>
                <CardTitle>Rendimiento de Equipos ECIS</CardTitle>
                <CardDescription>Métricas de desempeño por equipo</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] flex items-center justify-center bg-gray-50 rounded-md">
                  <p className="text-muted-foreground">Contenido de rendimiento de equipos</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
