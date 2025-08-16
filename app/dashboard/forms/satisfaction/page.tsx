"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ChevronLeft, Save } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"

// Asegurar que el tipo React está correctamente importado
import type { FormEvent } from "react"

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
  },
]

// Datos de ejemplo para equipos ECIS
const mockTeams = [
  { id: "ECIS001", name: "Equipo ECIS Norte" },
  { id: "ECIS002", name: "Equipo ECIS Sur" },
  { id: "ECIS003", name: "Equipo ECIS Oriente" },
  { id: "ECIS004", name: "Equipo ECIS Occidente" },
  { id: "ECIS005", name: "Equipo ECIS Centro" },
]

export default function SatisfactionForm() {
  const searchParams = useSearchParams()
  const userId = searchParams.get("userId")
  const userDocument = searchParams.get("document")

  const [userData, setUserData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState({
    documentNumber: "",
    ecisTeam: "",
    knewStrategy: "",
    attentionRating: "",
    informationClarity: "",
    generalSatisfaction: "",
    appointmentInformation: "",
    comments: "",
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
      setFormData((prev) => ({
        ...prev,
        documentNumber: foundUser.document,
      }))
    }

    setIsLoading(false)
  }, [userId, userDocument])

  const handleSubmit = (e: FormEvent) => {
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
            <h1 className="text-3xl font-bold tracking-tight">EVALUACIÓN DE SATISFACCIÓN</h1>
            <p className="text-muted-foreground">
              Formulario para evaluar la satisfacción con el servicio recibido durante la visita del equipo ECIS-M.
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

        <Card>
          <CardHeader>
            <CardTitle>Evaluación de Satisfacción del Usuario</CardTitle>
            <CardDescription>
              Por favor, complete este formulario para ayudarnos a mejorar nuestros servicios.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="documentNumber">Número de Identificación</Label>
                <Input
                  id="documentNumber"
                  placeholder="Ingrese número de documento"
                  value={formData.documentNumber}
                  onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ecisTeam">Equipo que realizó la visita al hogar</Label>
                <Select
                  value={formData.ecisTeam}
                  onValueChange={(value) => setFormData({ ...formData, ecisTeam: value })}
                >
                  <SelectTrigger id="ecisTeam">
                    <SelectValue placeholder="Seleccione el equipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTeams.map((team) => (
                      <SelectItem key={team.id} value={team.id}>
                        {team.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium">Preguntas para el diligenciamiento por el usuario(a)</h3>

              <div className="space-y-2">
                <Label htmlFor="knewStrategy">¿Conocía Ud la estrategia ECIS-M Familiar, antes de esta visita?</Label>
                <RadioGroup
                  value={formData.knewStrategy}
                  onValueChange={(value) => setFormData({ ...formData, knewStrategy: value })}
                  className="flex flex-col space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Si" id="knewStrategy-yes" />
                    <Label htmlFor="knewStrategy-yes">Sí</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="knewStrategy-no" />
                    <Label htmlFor="knewStrategy-no">No</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="attentionRating">
                  ¿Cómo calificaría la atención y el trato recibido por el equipo interdisciplinario durante la visita?
                </Label>
                <RadioGroup
                  value={formData.attentionRating}
                  onValueChange={(value) => setFormData({ ...formData, attentionRating: value })}
                  className="flex flex-col space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Excelente" id="attentionRating-excellent" />
                    <Label htmlFor="attentionRating-excellent">Excelente</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Bueno" id="attentionRating-good" />
                    <Label htmlFor="attentionRating-good">Bueno</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Regular" id="attentionRating-regular" />
                    <Label htmlFor="attentionRating-regular">Regular</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Malo" id="attentionRating-bad" />
                    <Label htmlFor="attentionRating-bad">Malo</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="informationClarity">
                  ¿Considera que la información proporcionada por el equipo fue clara y comprensible?
                </Label>
                <RadioGroup
                  value={formData.informationClarity}
                  onValueChange={(value) => setFormData({ ...formData, informationClarity: value })}
                  className="flex flex-col space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Muy clara" id="informationClarity-very-clear" />
                    <Label htmlFor="informationClarity-very-clear">Muy clara</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Clara" id="informationClarity-clear" />
                    <Label htmlFor="informationClarity-clear">Clara</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Poco clara" id="informationClarity-unclear" />
                    <Label htmlFor="informationClarity-unclear">Poco clara</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Nada clara" id="informationClarity-not-clear" />
                    <Label htmlFor="informationClarity-not-clear">Nada clara</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="generalSatisfaction">
                  ¿Qué tan satisfecho(a) está con el servicio recibido en general?
                </Label>
                <RadioGroup
                  value={formData.generalSatisfaction}
                  onValueChange={(value) => setFormData({ ...formData, generalSatisfaction: value })}
                  className="flex flex-col space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Muy satisfecho" id="generalSatisfaction-very-satisfied" />
                    <Label htmlFor="generalSatisfaction-very-satisfied">Muy satisfecho</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Satisfecho" id="generalSatisfaction-satisfied" />
                    <Label htmlFor="generalSatisfaction-satisfied">Satisfecho</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Poco satisfecho" id="generalSatisfaction-little-satisfied" />
                    <Label htmlFor="generalSatisfaction-little-satisfied">Poco satisfecho</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Insatisfecho" id="generalSatisfaction-unsatisfied" />
                    <Label htmlFor="generalSatisfaction-unsatisfied">Insatisfecho</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointmentInformation">
                  ¿Cuando le llamaron para agendar la cita, le brindaron información adecuada?
                </Label>
                <RadioGroup
                  value={formData.appointmentInformation}
                  onValueChange={(value) => setFormData({ ...formData, appointmentInformation: value })}
                  className="flex flex-col space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Si" id="appointmentInformation-yes" />
                    <Label htmlFor="appointmentInformation-yes">Sí</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="No" id="appointmentInformation-no" />
                    <Label htmlFor="appointmentInformation-no">No</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Parcialmente" id="appointmentInformation-partially" />
                    <Label htmlFor="appointmentInformation-partially">Parcialmente</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Comentarios adicionales o sugerencias</Label>
                <Textarea
                  id="comments"
                  placeholder="Ingrese sus comentarios o sugerencias aquí..."
                  className="min-h-[100px]"
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button onClick={handleSubmit}>Enviar Evaluación</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  )
}
