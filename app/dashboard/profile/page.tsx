"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import DashboardHeader from "@/components/dashboard-header"
import { ChevronLeft, User, Shield, LogOut, Clock, Monitor, MapPin } from "lucide-react"
import Link from "next/link"
import { obtenerSesionesActivas, cerrarOtrasSesiones, type Sesion } from "@/lib/session"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("account")
  const [sesionesActivas, setSesionesActivas] = useState<Sesion[]>([])

  useEffect(() => {
    // Simulación de carga de sesiones activas
    const sesiones = obtenerSesionesActivas("1")
    setSesionesActivas(sesiones)
  }, [])

  const handleCerrarOtrasSesiones = () => {
    // Simulación de cierre de otras sesiones
    if (sesionesActivas.length > 0) {
      cerrarOtrasSesiones(sesionesActivas[0])
      setSesionesActivas([sesionesActivas[0]])
    }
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
            <h1 className="text-3xl font-bold tracking-tight">Mi Perfil</h1>
            <p className="text-muted-foreground">Administre su cuenta y preferencias de seguridad.</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList>
            <TabsTrigger value="account">Cuenta</TabsTrigger>
            <TabsTrigger value="security">Seguridad</TabsTrigger>
            <TabsTrigger value="sessions">Sesiones</TabsTrigger>
          </TabsList>

          <TabsContent value="account">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Información Personal</CardTitle>
                  <CardDescription>Actualice su información personal y de contacto.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre completo</Label>
                      <Input id="name" defaultValue="Admin Principal" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Correo electrónico</Label>
                      <Input id="email" type="email" defaultValue="admin@weandata.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Departamento</Label>
                      <Input id="department" defaultValue="Tecnología" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">Rol</Label>
                      <Input id="role" defaultValue="Administrador" disabled />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Guardar Cambios</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Preferencias</CardTitle>
                  <CardDescription>Configure sus preferencias de notificaciones y visualización.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="notifications">Notificaciones por correo</Label>
                      <p className="text-sm text-muted-foreground">Recibir notificaciones por correo electrónico.</p>
                    </div>
                    <Switch id="notifications" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="theme">Tema oscuro</Label>
                      <p className="text-sm text-muted-foreground">Utilizar tema oscuro en la interfaz.</p>
                    </div>
                    <Switch id="theme" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Guardar Preferencias</Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cambiar Contraseña</CardTitle>
                  <CardDescription>Actualice su contraseña para mantener la seguridad de su cuenta.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Contraseña actual</Label>
                    <Input id="current-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">Nueva contraseña</Label>
                    <Input id="new-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirmar nueva contraseña</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Cambiar Contraseña</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Verificación en Dos Pasos</CardTitle>
                  <CardDescription>Añada una capa adicional de seguridad a su cuenta.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="two-factor">Verificación en dos pasos</Label>
                      <p className="text-sm text-muted-foreground">
                        Proteja su cuenta con verificación adicional al iniciar sesión.
                      </p>
                    </div>
                    <Switch id="two-factor" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button>Configurar Verificación</Button>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sessions">
            <Card>
              <CardHeader>
                <CardTitle>Sesiones Activas</CardTitle>
                <CardDescription>Administre las sesiones activas en su cuenta.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {sesionesActivas.map((sesion, index) => (
                  <div key={index} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      <div className="rounded-full bg-primary/10 p-2">
                        {index === 0 ? (
                          <User className="h-5 w-5 text-primary" />
                        ) : (
                          <Monitor className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">
                          {sesion.dispositivo}
                          {index === 0 && (
                            <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                              Actual
                            </span>
                          )}
                        </p>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                          <MapPin className="h-3.5 w-3.5 mr-1" />
                          <span>{sesion.ipAddress}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                          <Clock className="h-3.5 w-3.5 mr-1" />
                          <span>Última actividad: {sesion.ultimaActividad.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    {index !== 0 && (
                      <Button variant="ghost" size="sm" className="text-destructive">
                        <LogOut className="h-4 w-4 mr-2" />
                        Cerrar
                      </Button>
                    )}
                  </div>
                ))}

                {sesionesActivas.length > 1 && (
                  <div className="mt-6">
                    <Button variant="outline" className="w-full" onClick={handleCerrarOtrasSesiones}>
                      <Shield className="h-4 w-4 mr-2" />
                      Cerrar todas las otras sesiones
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
