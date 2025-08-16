import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import DashboardHeader from "@/components/dashboard-header"
import { Download, FileDown, Filter, Printer, ChevronLeft } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function ReportsPage() {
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
            <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
            <p className="text-muted-foreground">Genere informes y visualice estadísticas de los afiliados.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Printer className="mr-2 h-4 w-4" />
              Imprimir
            </Button>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Filtros de reporte</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo de reporte" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="demographic">Demográfico</SelectItem>
                  <SelectItem value="affiliation">Afiliación</SelectItem>
                  <SelectItem value="health">Salud</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="current-month">Mes actual</SelectItem>
                  <SelectItem value="last-month">Mes anterior</SelectItem>
                  <SelectItem value="current-year">Año actual</SelectItem>
                  <SelectItem value="last-year">Año anterior</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo de afiliado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="contributor">Cotizante</SelectItem>
                  <SelectItem value="beneficiary">Beneficiario</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Estado de afiliación" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="active">Activo</SelectItem>
                  <SelectItem value="suspended">Suspendido</SelectItem>
                  <SelectItem value="retired">Retirado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm" className="mt-4 text-xs">
              <Filter className="mr-2 h-3 w-3" />
              Más filtros
            </Button>
          </CardContent>
        </Card>

        <Tabs defaultValue="demographic" className="space-y-8">
          <TabsList>
            <TabsTrigger value="demographic">Demográfico</TabsTrigger>
            <TabsTrigger value="affiliation">Afiliación</TabsTrigger>
            <TabsTrigger value="health">Salud</TabsTrigger>
            <TabsTrigger value="custom">Personalizado</TabsTrigger>
          </TabsList>

          <TabsContent value="demographic">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Distribución por Sexo</CardTitle>
                  <CardDescription>Distribución de afiliados por sexo</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de distribución por sexo</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Masculino</span>
                      <span className="font-medium">6,245 (51%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Femenino</span>
                      <span className="font-medium">6,100 (49%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Distribución por Edad</CardTitle>
                  <CardDescription>Distribución de afiliados por grupos de edad</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de distribución por edad</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>0-5 años</span>
                      <span className="font-medium">1,230 (10%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>6-17 años</span>
                      <span className="font-medium">2,450 (20%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>18-59 años</span>
                      <span className="font-medium">7,350 (60%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>60+ años</span>
                      <span className="font-medium">1,315 (10%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Ciclo de Vida</CardTitle>
                  <CardDescription>Distribución de afiliados por ciclo de vida</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de ciclo de vida</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Primera infancia</span>
                      <span className="font-medium">615 (5%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Infancia</span>
                      <span className="font-medium">1,230 (10%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Adolescencia</span>
                      <span className="font-medium">1,845 (15%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Adultez</span>
                      <span className="font-medium">6,150 (50%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Vejez</span>
                      <span className="font-medium">2,460 (20%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="affiliation">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Estado de Afiliación</CardTitle>
                  <CardDescription>Distribución por estado de afiliación</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de estado de afiliación</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Activo</span>
                      <span className="font-medium">10,700 (87%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Suspendido</span>
                      <span className="font-medium">985 (8%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Retirado</span>
                      <span className="font-medium">615 (5%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Tipo de Afiliado</CardTitle>
                  <CardDescription>Distribución por tipo de afiliado</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de tipo de afiliado</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Cotizante</span>
                      <span className="font-medium">4,920 (40%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Beneficiario</span>
                      <span className="font-medium">7,380 (60%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Afiliaciones por Mes</CardTitle>
                  <CardDescription>Tendencia de afiliaciones mensuales</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de afiliaciones mensuales</p>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm">
                      <span>Total afiliaciones (último año)</span>
                      <span className="font-medium">3,650</span>
                    </div>
                    <div className="flex justify-between text-sm mt-2">
                      <span>Promedio mensual</span>
                      <span className="font-medium">304</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="health">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Discapacidad</CardTitle>
                  <CardDescription>Afiliados con discapacidad</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de discapacidad</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Con discapacidad</span>
                      <span className="font-medium">615 (5%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Sin discapacidad</span>
                      <span className="font-medium">11,685 (95%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Gestantes</CardTitle>
                  <CardDescription>Afiliadas en estado de gestación</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de gestantes</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Gestantes</span>
                      <span className="font-medium">246 (4% de mujeres)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>No gestantes</span>
                      <span className="font-medium">5,854 (96% de mujeres)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium">Distribución por IPS</CardTitle>
                  <CardDescription>Afiliados por IPS asignada</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center bg-gray-50 rounded-md">
                    <p className="text-muted-foreground">Gráfico de distribución por IPS</p>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>IPS Central</span>
                      <span className="font-medium">4,920 (40%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>IPS Norte</span>
                      <span className="font-medium">3,690 (30%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>IPS Sur</span>
                      <span className="font-medium">2,460 (20%)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Otras IPS</span>
                      <span className="font-medium">1,230 (10%)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="custom">
            <Card>
              <CardHeader>
                <CardTitle>Reporte Personalizado</CardTitle>
                <CardDescription>
                  Configure su reporte personalizado seleccionando los campos y filtros deseados.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-medium">Campos a incluir</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-name" className="rounded" defaultChecked />
                          <label htmlFor="field-name">Nombre completo</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-document" className="rounded" defaultChecked />
                          <label htmlFor="field-document">Documento</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-age" className="rounded" defaultChecked />
                          <label htmlFor="field-age">Edad</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-gender" className="rounded" defaultChecked />
                          <label htmlFor="field-gender">Sexo</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-affiliation" className="rounded" />
                          <label htmlFor="field-affiliation">Fecha de afiliación</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-status" className="rounded" />
                          <label htmlFor="field-status">Estado de afiliación</label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" id="field-ips" className="rounded" />
                          <label htmlFor="field-ips">IPS</label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="font-medium">Opciones de visualización</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium">Tipo de gráfico</label>
                          <Select>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Seleccione tipo de gráfico" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="bar">Barras</SelectItem>
                              <SelectItem value="pie">Circular</SelectItem>
                              <SelectItem value="line">Líneas</SelectItem>
                              <SelectItem value="table">Tabla</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Agrupar por</label>
                          <Select>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Seleccione campo para agrupar" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="age">Edad</SelectItem>
                              <SelectItem value="gender">Sexo</SelectItem>
                              <SelectItem value="status">Estado de afiliación</SelectItem>
                              <SelectItem value="type">Tipo de afiliado</SelectItem>
                              <SelectItem value="ips">IPS</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <label className="text-sm font-medium">Formato de salida</label>
                          <Select>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Seleccione formato" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="screen">Pantalla</SelectItem>
                              <SelectItem value="pdf">PDF</SelectItem>
                              <SelectItem value="excel">Excel</SelectItem>
                              <SelectItem value="csv">CSV</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button variant="outline">
                      <FileDown className="mr-2 h-4 w-4" />
                      Guardar configuración
                    </Button>
                    <Button>Generar reporte</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
