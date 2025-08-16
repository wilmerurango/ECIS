"use client"

import { Textarea } from "@/components/ui/textarea"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ChevronLeft, Save } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"

// Datos de ejemplo para usuarios
const mockUsers = [
  {
    id: 1,
    document: "1234567890",
    documentType: "CC",
    firstName: "Juan",
    secondName: "Carlos",
    firstLastName: "Pérez",
    secondLastName: "Gómez",
    address: "Calle 123 # 45-67",
    neighborhood: "Barrio Central",
    municipality: "Bogotá D.C.",
    department: "Cundinamarca",
    email: "juan.perez@example.com",
    phone: "3001234567",
  },
  {
    id: 2,
    document: "0987654321",
    documentType: "CC",
    firstName: "María",
    secondName: "Fernanda",
    firstLastName: "López",
    secondLastName: "Rodríguez",
    address: "Carrera 78 # 23-45",
    neighborhood: "Barrio Norte",
    municipality: "Medellín",
    department: "Antioquia",
    email: "maria.lopez@example.com",
    phone: "3109876543",
  },
]

export default function ChannelingForm() {
  const searchParams = useSearchParams()
  const userId = searchParams.get("userId")
  const userDocument = searchParams.get("document")

  const [userData, setUserData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState({
    // Identificación de quien notifica
    nombreNotificador: "",
    apellidoNotificador: "",
    tipoIdNotificador: "",
    numeroIdNotificador: "",
    institucionNotificadora: "",
    codigoEcis: "",

    // Identificación de quien es canalizado
    codigoFamilia: "",
    nombreCanalizado: "",
    apellidoCanalizado: "",
    tipoIdCanalizado: "",
    numeroIdCanalizado: "",
    estadoCivil: "",
    fechaNacimiento: "",
    direccionCompleta: "",
    barrio: "",
    municipio: "",
    telefonoContacto: "",
    etnia: "",
    sexoNacimiento: "",
    genero: "",
    poblacionLGTBI: "",
    nivelEducativo: "",
    poblacionDiferencial: "",
    victimaConflicto: "",

    // Canalización
    proteccionEspecifica: "",
    serviciosRecuperacion: "",
    canalizacionServicios: "",
    canalizacionVigilancia: "",
    descripcionEvento: "",
    emailUsuario: "",
  })

  useEffect(() => {
    // Simular carga de datos del usuario
    setIsLoading(true)

    // Buscar usuario por ID o documento
    const foundUser = userId
      ? mockUsers.find((u) => u.id.toString() === userId)
      : userDocument
        ? mockUsers.find((u) => u.document === userDocument)
        : null

    if (foundUser) {
      setUserData(foundUser)

      // Pre-llenar datos del usuario canalizado
      setFormData({
        ...formData,
        nombreCanalizado: foundUser.firstName + (foundUser.secondName ? " " + foundUser.secondName : ""),
        apellidoCanalizado: foundUser.firstLastName + (foundUser.secondLastName ? " " + foundUser.secondLastName : ""),
        tipoIdCanalizado: foundUser.documentType,
        numeroIdCanalizado: foundUser.document,
        direccionCompleta: foundUser.address,
        barrio: foundUser.neighborhood,
        municipio: foundUser.municipality,
        telefonoContacto: foundUser.phone,
        emailUsuario: foundUser.email,
      })
    }

    setIsLoading(false)
  }, [userId, userDocument])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para procesar el formulario
    console.log("Formulario enviado", formData)
    // Mostrar notificación de éxito
  }

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/forms">
                  <ChevronLeft className="h-4 w-4" />
                  <span>Volver a Formularios</span>
                </Link>
              </Button>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">FORMATO DE CANALIZACIÓN</h1>
            <p className="text-muted-foreground">
              Complete la información para canalizar al paciente a los servicios correspondientes.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Save className="mr-2 h-4 w-4" />
              Guardar Borrador
            </Button>
            <Button onClick={handleSubmit}>Enviar Formulario</Button>
          </div>
        </div>

        {userData && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Completando formulario para:{" "}
              <strong>
                {userData.firstName} {userData.secondName} {userData.firstLastName} {userData.secondLastName}
              </strong>{" "}
              - {userData.documentType} {userData.document}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Identificación de quien notifica</CardTitle>
              <CardDescription>Información del profesional que realiza la notificación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombreNotificador">Nombre</Label>
                  <Input
                    id="nombreNotificador"
                    placeholder="Nombre"
                    value={formData.nombreNotificador}
                    onChange={(e) => setFormData({ ...formData, nombreNotificador: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidoNotificador">Apellido</Label>
                  <Input
                    id="apellidoNotificador"
                    placeholder="Apellido"
                    value={formData.apellidoNotificador}
                    onChange={(e) => setFormData({ ...formData, apellidoNotificador: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipoIdNotificador">Tipo de ID</Label>
                  <Select
                    value={formData.tipoIdNotificador}
                    onValueChange={(value) => setFormData({ ...formData, tipoIdNotificador: value })}
                  >
                    <SelectTrigger id="tipoIdNotificador">
                      <SelectValue placeholder="Seleccione tipo de documento" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                      <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                      <SelectItem value="TI">Tarjeta de Identidad</SelectItem>
                      <SelectItem value="PP">Pasaporte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numeroIdNotificador">Número ID</Label>
                  <Input
                    id="numeroIdNotificador"
                    placeholder="Número de identificación"
                    value={formData.numeroIdNotificador}
                    onChange={(e) => setFormData({ ...formData, numeroIdNotificador: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="institucionNotificadora">Institución notificadora</Label>
                  <Input
                    id="institucionNotificadora"
                    placeholder="Institución"
                    value={formData.institucionNotificadora}
                    onChange={(e) => setFormData({ ...formData, institucionNotificadora: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="codigoEcis">Código de ECIS-M</Label>
                  <Input
                    id="codigoEcis"
                    placeholder="Código ECIS-M"
                    value={formData.codigoEcis}
                    onChange={(e) => setFormData({ ...formData, codigoEcis: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Identificación de quien es canalizado</CardTitle>
              <CardDescription>Información del paciente que será canalizado</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="codigoFamilia">Código de familia</Label>
                  <Input
                    id="codigoFamilia"
                    placeholder="Código de familia"
                    value={formData.codigoFamilia}
                    onChange={(e) => setFormData({ ...formData, codigoFamilia: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nombreCanalizado">Nombre</Label>
                  <Input
                    id="nombreCanalizado"
                    placeholder="Nombre"
                    value={formData.nombreCanalizado}
                    onChange={(e) => setFormData({ ...formData, nombreCanalizado: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidoCanalizado">Apellido</Label>
                  <Input
                    id="apellidoCanalizado"
                    placeholder="Apellido"
                    value={formData.apellidoCanalizado}
                    onChange={(e) => setFormData({ ...formData, apellidoCanalizado: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipoIdCanalizado">Tipo de ID</Label>
                  <Select
                    value={formData.tipoIdCanalizado}
                    onValueChange={(value) => setFormData({ ...formData, tipoIdCanalizado: value })}
                  >
                    <SelectTrigger id="tipoIdCanalizado">
                      <SelectValue placeholder="Seleccione tipo de documento" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CC">Cédula de Ciudadanía</SelectItem>
                      <SelectItem value="CE">Cédula de Extranjería</SelectItem>
                      <SelectItem value="TI">Tarjeta de Identidad</SelectItem>
                      <SelectItem value="RC">Registro Civil</SelectItem>
                      <SelectItem value="PP">Pasaporte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numeroIdCanalizado">Número ID</Label>
                  <Input
                    id="numeroIdCanalizado"
                    placeholder="Número de identificación"
                    value={formData.numeroIdCanalizado}
                    onChange={(e) => setFormData({ ...formData, numeroIdCanalizado: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estadoCivil">Estado civil</Label>
                  <Select
                    value={formData.estadoCivil}
                    onValueChange={(value) => setFormData({ ...formData, estadoCivil: value })}
                  >
                    <SelectTrigger id="estadoCivil">
                      <SelectValue placeholder="Seleccione estado civil" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Soltero/a">Soltero/a</SelectItem>
                      <SelectItem value="Casado/a">Casado/a</SelectItem>
                      <SelectItem value="Unión libre">Unión libre</SelectItem>
                      <SelectItem value="Separado/a">Separado/a</SelectItem>
                      <SelectItem value="Divorciado/a">Divorciado/a</SelectItem>
                      <SelectItem value="Viudo/a">Viudo/a</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fechaNacimiento">Fecha nacimiento</Label>
                  <Input
                    id="fechaNacimiento"
                    type="date"
                    value={formData.fechaNacimiento}
                    onChange={(e) => setFormData({ ...formData, fechaNacimiento: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="direccionCompleta">Dirección completa</Label>
                  <Input
                    id="direccionCompleta"
                    placeholder="Dirección"
                    value={formData.direccionCompleta}
                    onChange={(e) => setFormData({ ...formData, direccionCompleta: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="barrio">Barrio, vereda o corregimiento</Label>
                  <Input
                    id="barrio"
                    placeholder="Barrio"
                    value={formData.barrio}
                    onChange={(e) => setFormData({ ...formData, barrio: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="municipio">Municipio</Label>
                  <Input
                    id="municipio"
                    placeholder="Municipio"
                    value={formData.municipio}
                    onChange={(e) => setFormData({ ...formData, municipio: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefonoContacto">Teléfono de contacto</Label>
                  <Input
                    id="telefonoContacto"
                    placeholder="Teléfono"
                    value={formData.telefonoContacto}
                    onChange={(e) => setFormData({ ...formData, telefonoContacto: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="etnia">Etnia</Label>
                  <Select value={formData.etnia} onValueChange={(value) => setFormData({ ...formData, etnia: value })}>
                    <SelectTrigger id="etnia">
                      <SelectValue placeholder="Seleccione etnia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguna">Ninguna</SelectItem>
                      <SelectItem value="Indígena">Indígena</SelectItem>
                      <SelectItem value="Rom">Rom (Gitano)</SelectItem>
                      <SelectItem value="Raizal">Raizal</SelectItem>
                      <SelectItem value="Palenquero">Palenquero</SelectItem>
                      <SelectItem value="Negro">Negro, Mulato, Afrocolombiano</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sexoNacimiento">Sexo al nacimiento</Label>
                  <Select
                    value={formData.sexoNacimiento}
                    onValueChange={(value) => setFormData({ ...formData, sexoNacimiento: value })}
                  >
                    <SelectTrigger id="sexoNacimiento">
                      <SelectValue placeholder="Seleccione sexo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="M">Masculino</SelectItem>
                      <SelectItem value="F">Femenino</SelectItem>
                      <SelectItem value="I">Intersexual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="genero">Género</Label>
                  <Select
                    value={formData.genero}
                    onValueChange={(value) => setFormData({ ...formData, genero: value })}
                  >
                    <SelectTrigger id="genero">
                      <SelectValue placeholder="Seleccione género" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Masculino">Masculino</SelectItem>
                      <SelectItem value="Femenino">Femenino</SelectItem>
                      <SelectItem value="Transgénero">Transgénero</SelectItem>
                      <SelectItem value="No binario">No binario</SelectItem>
                      <SelectItem value="Otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="poblacionLGTBI">Población LGTBI</Label>
                  <Select
                    value={formData.poblacionLGTBI}
                    onValueChange={(value) => setFormData({ ...formData, poblacionLGTBI: value })}
                  >
                    <SelectTrigger id="poblacionLGTBI">
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="No">No</SelectItem>
                      <SelectItem value="Sí">Sí</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nivelEducativo">Nivel educativo</Label>
                  <Select
                    value={formData.nivelEducativo}
                    onValueChange={(value) => setFormData({ ...formData, nivelEducativo: value })}
                  >
                    <SelectTrigger id="nivelEducativo">
                      <SelectValue placeholder="Seleccione nivel educativo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguno">Ninguno</SelectItem>
                      <SelectItem value="Preescolar">Preescolar</SelectItem>
                      <SelectItem value="Primaria">Primaria</SelectItem>
                      <SelectItem value="Secundaria">Secundaria</SelectItem>
                      <SelectItem value="Técnico">Técnico</SelectItem>
                      <SelectItem value="Tecnológico">Tecnológico</SelectItem>
                      <SelectItem value="Universitario">Universitario</SelectItem>
                      <SelectItem value="Postgrado">Postgrado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="poblacionDiferencial">Población diferencial y/o de inclusión</Label>
                  <Select
                    value={formData.poblacionDiferencial}
                    onValueChange={(value) => setFormData({ ...formData, poblacionDiferencial: value })}
                  >
                    <SelectTrigger id="poblacionDiferencial">
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguna">Ninguna</SelectItem>
                      <SelectItem value="Gestante">Gestante</SelectItem>
                      <SelectItem value="Persona con discapacidad">Persona con discapacidad</SelectItem>
                      <SelectItem value="Migrante">Migrante</SelectItem>
                      <SelectItem value="Habitante de calle">Habitante de calle</SelectItem>
                      <SelectItem value="Otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="victimaConflicto">Víctima de conflicto armado</Label>
                  <Select
                    value={formData.victimaConflicto}
                    onValueChange={(value) => setFormData({ ...formData, victimaConflicto: value })}
                  >
                    <SelectTrigger id="victimaConflicto">
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="No">No</SelectItem>
                      <SelectItem value="Sí">Sí</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Canalización</CardTitle>
              <CardDescription>Información sobre los servicios a los que se canaliza al paciente</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Protección específica y detección temprana</Label>
                  <Select
                    value={formData.proteccionEspecifica}
                    onValueChange={(value) => setFormData({ ...formData, proteccionEspecifica: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguno">Ninguno</SelectItem>
                      <SelectItem value="Vacunación">Vacunación</SelectItem>
                      <SelectItem value="Atención preventiva en salud bucal">
                        Atención preventiva en salud bucal
                      </SelectItem>
                      <SelectItem value="Atención del parto">Atención del parto</SelectItem>
                      <SelectItem value="Atención al recién nacido">Atención al recién nacido</SelectItem>
                      <SelectItem value="Alteraciones del crecimiento y desarrollo">
                        Alteraciones del crecimiento y desarrollo
                      </SelectItem>
                      <SelectItem value="Alteraciones del desarrollo del joven">
                        Alteraciones del desarrollo del joven
                      </SelectItem>
                      <SelectItem value="Alteraciones del embarazo">Alteraciones del embarazo</SelectItem>
                      <SelectItem value="Alteraciones en el adulto">Alteraciones en el adulto</SelectItem>
                      <SelectItem value="Cáncer de cuello uterino">Cáncer de cuello uterino</SelectItem>
                      <SelectItem value="Alteraciones de la agudeza visual">
                        Alteraciones de la agudeza visual
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Servicios de recuperación de la salud</Label>
                  <Select
                    value={formData.serviciosRecuperacion}
                    onValueChange={(value) => setFormData({ ...formData, serviciosRecuperacion: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguno">Ninguno</SelectItem>
                      <SelectItem value="Consulta médica general">Consulta médica general</SelectItem>
                      <SelectItem value="Consulta médica especializada">Consulta médica especializada</SelectItem>
                      <SelectItem value="Consulta odontológica">Consulta odontológica</SelectItem>
                      <SelectItem value="Consulta de psicología">Consulta de psicología</SelectItem>
                      <SelectItem value="Consulta de nutrición">Consulta de nutrición</SelectItem>
                      <SelectItem value="Consulta de trabajo social">Consulta de trabajo social</SelectItem>
                      <SelectItem value="Urgencias">Urgencias</SelectItem>
                      <SelectItem value="Hospitalización">Hospitalización</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>CANALIZACIÓN A SERVICIOS POS</Label>
                  <Select
                    value={formData.canalizacionServicios}
                    onValueChange={(value) => setFormData({ ...formData, canalizacionServicios: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguno">Ninguno</SelectItem>
                      <SelectItem value="Consulta médica general">Consulta médica general</SelectItem>
                      <SelectItem value="Consulta médica especializada">Consulta médica especializada</SelectItem>
                      <SelectItem value="Consulta odontológica">Consulta odontológica</SelectItem>
                      <SelectItem value="Consulta de psicología">Consulta de psicología</SelectItem>
                      <SelectItem value="Consulta de nutrición">Consulta de nutrición</SelectItem>
                      <SelectItem value="Consulta de trabajo social">Consulta de trabajo social</SelectItem>
                      <SelectItem value="Urgencias">Urgencias</SelectItem>
                      <SelectItem value="Hospitalización">Hospitalización</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>CANALIZACIÓN A SISTEMAS DE VIGILANCIA</Label>
                  <Select
                    value={formData.canalizacionVigilancia}
                    onValueChange={(value) => setFormData({ ...formData, canalizacionVigilancia: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Ninguno">Ninguno</SelectItem>
                      <SelectItem value="SIVIGILA">SIVIGILA</SelectItem>
                      <SelectItem value="SISVAN">SISVAN</SelectItem>
                      <SelectItem value="SIVIM">SIVIM</SelectItem>
                      <SelectItem value="SISVESO">SISVESO</SelectItem>
                      <SelectItem value="SIVELCE">SIVELCE</SelectItem>
                      <SelectItem value="SIVISTRA">SIVISTRA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descripcionEvento">VIGILANCIA EPIDEMIOLOGICA Y COMUNITARIA</Label>
                  <Textarea
                    id="descripcionEvento"
                    placeholder="Descripción del evento de interés público en salud"
                    value={formData.descripcionEvento}
                    onChange={(e) => setFormData({ ...formData, descripcionEvento: e.target.value })}
                    className="min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailUsuario">NOTIFICACIÓN AL USUARIO</Label>
                  <Input
                    id="emailUsuario"
                    type="email"
                    placeholder="Email del usuario canalizado"
                    value={formData.emailUsuario}
                    onChange={(e) => setFormData({ ...formData, emailUsuario: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button onClick={handleSubmit}>Enviar Formulario</Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  )
}
