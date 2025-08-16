"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FormProgress } from "@/components/form-progress"
import { ChevronLeft, ChevronRight, FileText, ClipboardList, ArrowRight, CheckCircle2 } from "lucide-react"

// Definición de los formularios y su secuencia
const formSequence = [
  {
    id: "family-characterization",
    title: "1. FICHA CARACTERIZACIÓN FAMILIA Y ENTORNO COMPLETA",
    description: "Formulario unificado para la caracterización de familias y su entorno.",
    shortName: "Caracterización",
    icon: <FileText className="h-5 w-5" />,
    details:
      "Este formulario permite registrar información detallada sobre las familias, su estructura, contexto y entorno, incluyendo características de la vivienda y condiciones ambientales.",
  },
  {
    id: "informed-consent",
    title: "2. CONSENTIMIENTO INFORMADO",
    description: "Formulario de consentimiento informado para la atención por el equipo ECIS-M.",
    shortName: "Consentimiento",
    icon: <ClipboardList className="h-5 w-5" />,
    details:
      "Este formulario permite registrar el consentimiento informado del paciente para la atención por el equipo ECIS-M, incluyendo procedimientos médicos, de enfermería y toma de muestras.",
  },
  {
    id: "family-members",
    title: "3. CARACTERIZACIÓN DE LOS INTEGRANTES DE LA FAMILIA",
    description: "Formulario para registrar información de cada integrante de la familia.",
    shortName: "Integrantes",
    icon: <FileText className="h-5 w-5" />,
    details:
      "Este formulario permite registrar información detallada sobre cada integrante de la familia, incluyendo datos personales y de salud.",
  },
  {
    id: "primary-care-plan",
    title: "4. PLAN INTEGRAL DE CUIDADO PRIMARIO (PICP)",
    description: "Formulario para registrar el plan de cuidado para la familia.",
    shortName: "Plan de Cuidado",
    icon: <FileText className="h-5 w-5" />,
    details:
      "Este formulario permite registrar el plan de cuidado integral para la familia, incluyendo intervenciones y seguimiento.",
  },
  {
    id: "channeling",
    title: "5. FORMATO DE CANALIZACIÓN",
    description: "Formulario para canalizar pacientes a diferentes servicios.",
    shortName: "Canalización",
    icon: <FileText className="h-5 w-5" />,
    details:
      "Este formulario permite registrar la canalización de pacientes a diferentes servicios de salud y sistemas de vigilancia.",
  },
  {
    id: "education",
    title: "6. FORMATO DE EDUCACIÓN",
    description: "Formulario para registrar actividades educativas.",
    shortName: "Educación",
    icon: <FileText className="h-5 w-5" />,
    details:
      "Este formulario permite registrar información sobre actividades educativas realizadas, incluyendo participantes y temas tratados.",
  },
  {
    id: "satisfaction",
    title: "7. EVALUACIÓN DE SATISFACCIÓN",
    description: "Formulario para evaluar la satisfacción con el servicio recibido.",
    shortName: "Satisfacción",
    icon: <FileText className="h-5 w-5" />,
    details:
      "Este formulario permite registrar la satisfacción de los usuarios con respecto a la atención recibida por parte del equipo ECIS-M durante la visita al hogar.",
  },
]

interface FormsViewModalProps {
  isOpen: boolean
  onClose: () => void
  userId: string
  userDocument: string
  userName: string
  onOpenFormModal: (formType: string) => void
}

export function FormsViewModal({
  isOpen,
  onClose,
  userId,
  userDocument,
  userName,
  onOpenFormModal,
}: FormsViewModalProps) {
  const [currentFormStep, setCurrentFormStep] = useState(0)

  // Función para navegar a un formulario específico
  const navigateToForm = (index: number) => {
    setCurrentFormStep(index)
  }

  // Función para abrir el modal del formulario específico
  const handleOpenFormModal = () => {
    onOpenFormModal(formSequence[currentFormStep].id)
  }

  // Función para navegar al siguiente formulario
  const goToNextForm = () => {
    if (currentFormStep < formSequence.length - 1) {
      setCurrentFormStep(currentFormStep + 1)
    }
  }

  // Función para navegar al formulario anterior
  const goToPreviousForm = () => {
    if (currentFormStep > 0) {
      setCurrentFormStep(currentFormStep - 1)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <div className="space-y-6 py-4">
          <Card className="bg-muted/40">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-semibold">Usuario seleccionado</h3>
                  <p className="text-muted-foreground">
                    {userName} - {userDocument}
                  </p>
                </div>
              </div>

              <FormProgress
                steps={formSequence.map((form) => form.shortName)}
                currentStep={currentFormStep}
                onStepClick={navigateToForm}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                {formSequence[currentFormStep].icon}
                <CardTitle>{formSequence[currentFormStep].title}</CardTitle>
              </div>
              <CardDescription>{formSequence[currentFormStep].description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-6">{formSequence[currentFormStep].details}</p>

              <div className="flex flex-col md:flex-row gap-4 justify-between">
                <Button variant="outline" onClick={goToPreviousForm} disabled={currentFormStep === 0}>
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Formulario anterior
                </Button>

                <Button className="w-full md:w-auto" onClick={handleOpenFormModal}>
                  Completar este formulario
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Button variant="outline" onClick={goToNextForm} disabled={currentFormStep === formSequence.length - 1}>
                  Siguiente formulario
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {formSequence.map((form, index) => (
              <Card
                key={form.id}
                className={`cursor-pointer transition-all ${currentFormStep === index ? "ring-2 ring-primary" : "hover:shadow-md"}`}
                onClick={() => navigateToForm(index)}
              >
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      {form.icon}
                      <CardTitle className="text-base">{index + 1}.</CardTitle>
                    </div>
                    {currentFormStep === index && (
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary">
                        Actual
                      </Badge>
                    )}
                    {index < currentFormStep && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                  </div>
                  <CardDescription className="font-medium text-foreground">{form.shortName}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
