"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, MapPin } from "lucide-react"
import { getRutas } from "@/lib/ecis-data"
import { RouteForm } from "@/components/forms/route-form"

export default function RoutesPage() {
  const rutas = getRutas()
  const [selectedRuta, setSelectedRuta] = useState<string>("")
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleSubmit = (data: any) => {
    console.log("Nueva ruta:", data)
    // Aquí se implementaría la lógica para guardar la nueva ruta
    alert("Ruta creada con éxito")
  }

  // Función para manejar el clic en una ruta
  const handleRouteClick = (route: any) => {
    console.log("Ruta seleccionada:", route)
    // Aquí puedes implementar la lógica para mostrar los detalles de la ruta,
    // abrir un modal de edición, etc.
    alert(`Ruta seleccionada: ${route.nombre}`)
  }

  return (
    <div>
      {/* Eliminado el encabezado duplicado y el DashboardHeader */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Ruta
          </Button>
        </div>
      </div>

      <Tabs defaultValue="rutas" className="mb-8">
        <TabsList>
          <TabsTrigger value="rutas">Rutas</TabsTrigger>
          <TabsTrigger value="zonas">Zonas Geográficas</TabsTrigger>
          <TabsTrigger value="optimizacion">Optimización</TabsTrigger>
        </TabsList>
        <TabsContent value="rutas">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Rutas de Visita</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Buscar rutas..." className="pl-8" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Código</TableHead>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Zona</TableHead>
                    <TableHead>Municipios</TableHead>
                    <TableHead>Familias</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rutas.map((ruta) => (
                    <TableRow key={ruta.id} onClick={() => handleRouteClick(ruta)}>
                      <TableCell className="font-medium">{ruta.codigo}</TableCell>
                      <TableCell>{ruta.nombre}</TableCell>
                      <TableCell>{ruta.zona}</TableCell>
                      <TableCell>{ruta.municipios}</TableCell>
                      <TableCell>{ruta.familias}</TableCell>
                      <TableCell>
                        <Badge variant={ruta.estado === "Activa" ? "success" : "secondary"}>{ruta.estado}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <MapPin className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="zonas">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Zonas Geográficas</CardTitle>
                <div className="flex gap-2">
                  <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Buscar zonas..." className="pl-8" />
                  </div>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Zona
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Municipios</TableHead>
                    <TableHead>Rutas</TableHead>
                    <TableHead>Familias</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-4">
                      No hay zonas geográficas registradas
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="optimizacion">
          <Card>
            <CardHeader>
              <CardTitle>Optimización de Rutas</CardTitle>
              <CardDescription>Herramientas para optimizar las rutas de visita</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="ruta">Ruta</Label>
                    <Select value={selectedRuta} onValueChange={setSelectedRuta}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione una ruta" />
                      </SelectTrigger>
                      <SelectContent>
                        {rutas.map((ruta) => (
                          <SelectItem key={ruta.id} value={ruta.id}>
                            {ruta.nombre}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="criterio">Criterio de Optimización</Label>
                    <Select defaultValue="distancia">
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione un criterio" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="distancia">Distancia</SelectItem>
                        <SelectItem value="tiempo">Tiempo</SelectItem>
                        <SelectItem value="prioridad">Prioridad</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button>Optimizar Ruta</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Mapa de Rutas</CardTitle>
          <CardDescription>Visualización geográfica de las rutas configuradas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] flex items-center justify-center bg-gray-50 rounded-md">
            <p className="text-muted-foreground">Mapa de rutas</p>
          </div>
        </CardContent>
      </Card>

      {/* Formulario para nueva ruta */}
      <RouteForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} onSubmit={handleSubmit} />
    </div>
  )
}
