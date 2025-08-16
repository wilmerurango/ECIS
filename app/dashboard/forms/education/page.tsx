"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ChevronLeft, Save, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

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

// Datos de ejemplo para participantes
const mockParticipants = [
  {
    id: 1,
    nombre: "Juan Carlos",
    apellido: "Pérez Gómez",
    tipoId: "CC",
    numeroId: "1234567890",
    telefono: "3001234567",
    correo: "juan.perez@example.com",
  },
  {
    id: 2,
    nombre: "María Fernanda",
    apellido: "López Rodríguez",
    tipoId: "CC",
    numeroId: "0987654321",
    telefono: "3109876543",
    correo: "maria.lopez@example.com",
  },
  {
    id: 3,
    nombre: "Ana María",
    apellido: "Pérez López",
    tipoId: "TI",
    numeroId: "9012345678",
    telefono: "3001234567",
    correo: "ana.perez@example.com",
  },
]

export default function EducationForm() {
  const searchParams = useSearchParams()
  const userId = searchParams.get("userId")
  const userDocument = searchParams.get("document")

  const [userData, setUserData] = useState<any>(null)
  const [participants, setParticipants] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState({
    // Información Jornada
    tema: "",
    temaOtro: "",
    proceso: "",
    fechaEducacion: new Date().toISOString().split("T")[0],
    sede: "",
    convenio: "",
    codigoEcis: "",

    // Información de quien imparte la educación
    nombreEducador: "",
    apellidoEducador: "",
    cargoEducador: "",
  })
  const [newParticipant, setNewParticipant] = useState({
    nombre: "",
    apellido: "",
    tipoId: "",
    numeroId: "",
    telefono: "",
    correo: "",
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
      // Cargar participantes
      setParticipants(mockParticipants)
    }

    setIsLoading(false)
  }, [userId, userDocument])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica para procesar el formulario
    console.log("Formulario enviado", { formData, participants })
    // Mostrar notificación de éxito
  }

  const handleAddParticipant = () => {
    if (newParticipant.nombre && newParticipant.apellido && newParticipant.tipoId && newParticipant.numeroId) {
      const participant = {
        id: Date.now(),
        ...newParticipant,
      }
      setParticipants([...participants, participant])
      setNewParticipant({
        nombre: "",
        apellido: "",
        tipoId: "",
        numeroId: "",
        telefono: "",
        correo: "",
      })
    }
  }

  const handleDeleteParticipant = (id: number) => {
    setParticipants(participants.filter((participant) => participant.id !== id))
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
            <h1 className="text-3xl font-bold tracking-tight">FORMATO DE EDUCACIÓN</h1>
            <p className="text-muted-foreground">Registre la información de las actividades educativas realizadas.</p>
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
              <CardTitle>Información Jornada</CardTitle>
              <CardDescription>Información básica de la jornada educativa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tema">Tema</Label>
                  <Select value={formData.tema} onValueChange={(value) => setFormData({ ...formData, tema: value })}>
                    <SelectTrigger id="tema">
                      <SelectValue placeholder="Seleccione tema" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Salud sexual y reproductiva">Salud sexual y reproductiva</SelectItem>
                      <SelectItem value="Nutrición y alimentación saludable">
                        Nutrición y alimentación saludable
                      </SelectItem>
                      <SelectItem value="Prevención de enfermedades crónicas">
                        Prevención de enfermedades crónicas
                      </SelectItem>
                      <SelectItem value="Salud mental">Salud mental</SelectItem>
                      <SelectItem value="Prevención de consumo de sustancias">
                        Prevención de consumo de sustancias
                      </SelectItem>
                      <SelectItem value="Cuidado del adulto mayor">Cuidado del adulto mayor</SelectItem>
                      <SelectItem value="Cuidado infantil">Cuidado infantil</SelectItem>
                      <SelectItem value="Otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.tema === "Otro" && (
                  <div className="space-y-2">
                    <Label htmlFor="temaOtro">Especifique otro tema</Label>
                    <Input
                      id="temaOtro"
                      placeholder="Especifique el tema"
                      value={formData.temaOtro}
                      onChange={(e) => setFormData({ ...formData, temaOtro: e.target.value })}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="proceso">Proceso</Label>
                  <Select
                    value={formData.proceso}
                    onValueChange={(value) => setFormData({ ...formData, proceso: value })}
                  >
                    <SelectTrigger id="proceso">
                      <SelectValue placeholder="Seleccione proceso" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Promoción de la salud">Promoción de la salud</SelectItem>
                      <SelectItem value="Prevención de la enfermedad">Prevención de la enfermedad</SelectItem>
                      <SelectItem value="Gestión del riesgo">Gestión del riesgo</SelectItem>
                      <SelectItem value="Educación comunitaria">Educación comunitaria</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fechaEducacion">Fecha en que se imparte la educación</Label>
                  <Input
                    id="fechaEducacion"
                    type="date"
                    value={formData.fechaEducacion}
                    onChange={(e) => setFormData({ ...formData, fechaEducacion: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sede">Sede</Label>
                  <Select value={formData.sede} onValueChange={(value) => setFormData({ ...formData, sede: value })}>
                    <SelectTrigger id="sede">
                      <SelectValue placeholder="Seleccione sede" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sede Principal">Sede Principal</SelectItem>
                      <SelectItem value="Sede Norte">Sede Norte</SelectItem>
                      <SelectItem value="Sede Sur">Sede Sur</SelectItem>
                      <SelectItem value="Sede Occidente">Sede Occidente</SelectItem>
                      <SelectItem value="Sede Oriente">Sede Oriente</SelectItem>
                      <SelectItem value="Comunidad">Comunidad</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="convenio">Convenio</Label>
                  <Select
                    value={formData.convenio}
                    onValueChange={(value) => setFormData({ ...formData, convenio: value })}
                  >
                    <SelectTrigger id="convenio">
                      <SelectValue placeholder="Seleccione convenio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Convenio 001">Convenio 001</SelectItem>
                      <SelectItem value="Convenio 002">Convenio 002</SelectItem>
                      <SelectItem value="Convenio 003">Convenio 003</SelectItem>
                      <SelectItem value="Ninguno">Ninguno</SelectItem>
                    </SelectContent>
                  </Select>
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
              <CardTitle>INFORMACIÓN DE QUIEN IMPARTE LA EDUACIÓN</CardTitle>
              <CardDescription>Datos del profesional que imparte la educación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombreEducador">Nombre</Label>
                  <Input
                    id="nombreEducador"
                    placeholder="Nombre"
                    value={formData.nombreEducador}
                    onChange={(e) => setFormData({ ...formData, nombreEducador: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidoEducador">Apellido</Label>
                  <Input
                    id="apellidoEducador"
                    placeholder="Apellido"
                    value={formData.apellidoEducador}
                    onChange={(e) => setFormData({ ...formData, apellidoEducador: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cargoEducador">Cargo del responsable de la educación</Label>
                  <Select
                    value={formData.cargoEducador}
                    onValueChange={(value) => setFormData({ ...formData, cargoEducador: value })}
                  >
                    <SelectTrigger id="cargoEducador">
                      <SelectValue placeholder="Seleccione cargo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Médico">Médico</SelectItem>
                      <SelectItem value="Enfermero/a">Enfermero/a</SelectItem>
                      <SelectItem value="Psicólogo/a">Psicólogo/a</SelectItem>
                      <SelectItem value="Trabajador/a Social">Trabajador/a Social</SelectItem>
                      <SelectItem value="Nutricionista">Nutricionista</SelectItem>
                      <SelectItem value="Fisioterapeuta">Fisioterapeuta</SelectItem>
                      <SelectItem value="Promotor de salud">Promotor de salud</SelectItem>
                      <SelectItem value="Otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>INFORMACIÓN DE QUIEN RECIBE LA EDUACIÓN</CardTitle>
              <CardDescription>Lista de participantes que reciben la educación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Apellido</TableHead>
                      <TableHead>Tipo ID</TableHead>
                      <TableHead>Número ID</TableHead>
                      <TableHead>Teléfono</TableHead>
                      <TableHead>Correo</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {participants.map((participant) => (
                      <TableRow key={participant.id}>
                        <TableCell>{participant.nombre}</TableCell>
                        <TableCell>{participant.apellido}</TableCell>
                        <TableCell>{participant.tipoId}</TableCell>
                        <TableCell>{participant.numeroId}</TableCell>
                        <TableCell>{participant.telefono}</TableCell>
                        <TableCell>{participant.correo}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteParticipant(participant.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Agregar nuevo participante</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre</Label>
                      <Input
                        id="nombre"
                        placeholder="Nombre"
                        value={newParticipant.nombre}
                        onChange={(e) => setNewParticipant({ ...newParticipant, nombre: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apellido">Apellido</Label>
                      <Input
                        id="apellido"
                        placeholder="Apellido"
                        value={newParticipant.apellido}
                        onChange={(e) => setNewParticipant({ ...newParticipant, apellido: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tipoId">Tipo de ID</Label>
                      <Select
                        value={newParticipant.tipoId}
                        onValueChange={(value) => setNewParticipant({ ...newParticipant, tipoId: value })}
                      >
                        <SelectTrigger id="tipoId">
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
                      <Label htmlFor="numeroId">Número ID</Label>
                      <Input
                        id="numeroId"
                        placeholder="Número de identificación"
                        value={newParticipant.numeroId}
                        onChange={(e) => setNewParticipant({ ...newParticipant, numeroId: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Número de teléfono</Label>
                      <Input
                        id="telefono"
                        placeholder="Teléfono"
                        value={newParticipant.telefono}
                        onChange={(e) => setNewParticipant({ ...newParticipant, telefono: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="correo">Correo contacto</Label>
                      <Input
                        id="correo"
                        type="email"
                        placeholder="Correo electrónico"
                        value={newParticipant.correo}
                        onChange={(e) => setNewParticipant({ ...newParticipant, correo: e.target.value })}
                      />
                    </div>
                  </div>
                  <Button className="mt-4" onClick={handleAddParticipant}>
                    <Plus className="mr-2 h-4 w-4" />
                    Agregar Participante
                  </Button>
                </CardContent>
              </Card>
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
