"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FormProgress } from "@/components/form-progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, FileText, ClipboardList, CheckCircle2, Save, Plus } from "lucide-react"
import { SignaturePad } from "@/components/signature-pad"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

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

// Actualizar la interfaz de props para incluir los formularios completados iniciales y la función de callback
interface UnifiedFormsModalProps {
  isOpen: boolean
  onClose: () => void
  userId: number
  userDocument: string
  userName: string
  initialCompletedForms?: number[]
  onFormsCompleted?: (completedForms: number[]) => void
}

export function UnifiedFormsModal({
  isOpen,
  onClose,
  userId,
  userDocument,
  userName,
  initialCompletedForms = [],
  onFormsCompleted,
}: UnifiedFormsModalProps) {
  const [currentFormStep, setCurrentFormStep] = useState(0)
  const [showFormDetail, setShowFormDetail] = useState(false) // Cambiado de true a false
  const [activeTab, setActiveTab] = useState("general")
  const [isSaving, setIsSaving] = useState(false)
  const [completedForms, setCompletedForms] = useState<number[]>(initialCompletedForms)

  // Actualizar el estado local cuando cambian los initialCompletedForms
  useEffect(() => {
    setCompletedForms(initialCompletedForms)
  }, [initialCompletedForms])

  // Función para navegar a un formulario específico
  const navigateToForm = (index: number) => {
    setCurrentFormStep(index)
    setShowFormDetail(true) // Siempre mostrar el detalle al seleccionar un formulario
  }

  // Función para volver a la vista de formularios
  const handleBackToFormsList = () => {
    setShowFormDetail(false)
  }

  // Modificar la función handleSave para volver a la vista de formularios después de guardar
  const handleSave = () => {
    setIsSaving(true)
    // Simulamos una petición a la API
    setTimeout(() => {
      setIsSaving(false)

      // Marcar el formulario actual como completado
      if (!completedForms.includes(currentFormStep)) {
        const newCompletedForms = [...completedForms, currentFormStep]
        setCompletedForms(newCompletedForms)

        // Notificar al componente padre sobre los formularios completados
        if (onFormsCompleted) {
          onFormsCompleted(newCompletedForms)
        }
      }

      // Volver a la vista de lista de formularios
      setShowFormDetail(false)
    }, 1000)
  }

  // Renderizar el contenido del formulario según el tipo
  const renderFormContent = () => {
    const formType = formSequence[currentFormStep].id

    switch (formType) {
      case "family-characterization":
        return (
          <>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-4 mb-4">
                <TabsTrigger value="general">Información General</TabsTrigger>
                <TabsTrigger value="housing">Vivienda</TabsTrigger>
                <TabsTrigger value="environment">Entorno</TabsTrigger>
                <TabsTrigger value="socioeconomic">Socioeconómico</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="codigoFamilia">Código de familia</Label>
                    <Input id="codigoFamilia" placeholder="Ingrese código de familia" defaultValue={`FAM-${userId}`} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fechaCaracterizacion">Fecha de caracterización</Label>
                    <Input
                      id="fechaCaracterizacion"
                      type="date"
                      defaultValue={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Dirección</Label>
                    <Input id="address" placeholder="Ingrese la dirección" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="neighborhood">Barrio</Label>
                    <Input id="neighborhood" placeholder="Ingrese el barrio" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="municipality">Municipio</Label>
                    <Select defaultValue="bogota">
                      <SelectTrigger id="municipality">
                        <SelectValue placeholder="Seleccione municipio" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bogota">Bogotá D.C.</SelectItem>
                        <SelectItem value="medellin">Medellín</SelectItem>
                        <SelectItem value="cali">Cali</SelectItem>
                        <SelectItem value="barranquilla">Barranquilla</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">Departamento</Label>
                    <Select defaultValue="cundinamarca">
                      <SelectTrigger id="department">
                        <SelectValue placeholder="Seleccione departamento" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cundinamarca">Cundinamarca</SelectItem>
                        <SelectItem value="antioquia">Antioquia</SelectItem>
                        <SelectItem value="valle">Valle del Cauca</SelectItem>
                        <SelectItem value="atlantico">Atlántico</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="localidad">Localidad</Label>
                    <Input id="localidad" placeholder="Ingrese localidad" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="upz">UPZ</Label>
                    <Input id="upz" placeholder="Ingrese UPZ" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefonoContacto">Teléfono de contacto</Label>
                  <Input id="telefonoContacto" placeholder="Ingrese teléfono de contacto" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="observations">Observaciones</Label>
                  <Textarea id="observations" placeholder="Ingrese observaciones generales" rows={4} />
                </div>
              </TabsContent>

              <TabsContent value="housing" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Tipo de vivienda</Label>
                    <RadioGroup defaultValue="casa">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="casa" id="casa" />
                        <Label htmlFor="casa">Casa</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="apartamento" id="apartamento" />
                        <Label htmlFor="apartamento">Apartamento</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="habitacion" id="habitacion" />
                        <Label htmlFor="habitacion">Habitación</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="inquilinato" id="inquilinato" />
                        <Label htmlFor="inquilinato">Inquilinato</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="improvisada" id="improvisada" />
                        <Label htmlFor="improvisada">Vivienda improvisada</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div className="space-y-2">
                    <Label>Tenencia de la vivienda</Label>
                    <RadioGroup defaultValue="propia">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="propia" id="propia" />
                        <Label htmlFor="propia">Propia</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="arrendada" id="arrendada" />
                        <Label htmlFor="arrendada">Arrendada</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="familiar" id="familiar" />
                        <Label htmlFor="familiar">Familiar</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="invasion" id="invasion" />
                        <Label htmlFor="invasion">Invasión</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="otra" id="otra" />
                        <Label htmlFor="otra">Otra</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Servicios públicos</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="agua" defaultChecked />
                      <Label htmlFor="agua">Agua</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="luz" defaultChecked />
                      <Label htmlFor="luz">Luz</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="gas" defaultChecked />
                      <Label htmlFor="gas">Gas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="internet" />
                      <Label htmlFor="internet">Internet</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="telefono" />
                      <Label htmlFor="telefono">Teléfono</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="alcantarillado" defaultChecked />
                      <Label htmlFor="alcantarillado">Alcantarillado</Label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Material predominante de las paredes</Label>
                  <RadioGroup defaultValue="ladrillo">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ladrillo" id="ladrillo" />
                      <Label htmlFor="ladrillo">Ladrillo/Bloque</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="madera" id="madera" />
                      <Label htmlFor="madera">Madera</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="prefabricado" id="prefabricado" />
                      <Label htmlFor="prefabricado">Prefabricado</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bahareque" id="bahareque" />
                      <Label htmlFor="bahareque">Bahareque</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="otro" id="otro_material" />
                      <Label htmlFor="otro_material">Otro</Label>
                    </div>
                  </RadioGroup>
                </div>
              </TabsContent>

              <TabsContent value="environment" className="space-y-4">
                <div className="space-y-2">
                  <Label>Condiciones ambientales</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="contaminacion_aire" />
                      <Label htmlFor="contaminacion_aire">Contaminación del aire</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="contaminacion_agua" />
                      <Label htmlFor="contaminacion_agua">Contaminación del agua</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="ruido" />
                      <Label htmlFor="ruido">Ruido excesivo</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="basuras" />
                      <Label htmlFor="basuras">Manejo inadecuado de basuras</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="vectores" />
                      <Label htmlFor="vectores">Presencia de vectores</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="riesgo_inundacion" />
                      <Label htmlFor="riesgo_inundacion">Riesgo de inundación</Label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Acceso a servicios comunitarios</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="parques" defaultChecked />
                      <Label htmlFor="parques">Parques</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="escuelas" defaultChecked />
                      <Label htmlFor="escuelas">Escuelas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="centros_salud" defaultChecked />
                      <Label htmlFor="centros_salud">Centros de salud</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="transporte" defaultChecked />
                      <Label htmlFor="transporte">Transporte público</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="mercados" defaultChecked />
                      <Label htmlFor="mercados">Mercados/tiendas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="centros_comunitarios" />
                      <Label htmlFor="centros_comunitarios">Centros comunitarios</Label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="observaciones_entorno">Observaciones sobre el entorno</Label>
                  <Textarea id="observaciones_entorno" placeholder="Ingrese observaciones sobre el entorno" rows={4} />
                </div>
              </TabsContent>

              <TabsContent value="socioeconomic" className="space-y-4">
                <div className="space-y-2">
                  <Label>Estrato socioeconómico</Label>
                  <RadioGroup defaultValue="2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1" id="estrato1" />
                      <Label htmlFor="estrato1">Estrato 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2" id="estrato2" />
                      <Label htmlFor="estrato2">Estrato 2</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3" id="estrato3" />
                      <Label htmlFor="estrato3">Estrato 3</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4" id="estrato4" />
                      <Label htmlFor="estrato4">Estrato 4</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5" id="estrato5" />
                      <Label htmlFor="estrato5">Estrato 5</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="6" id="estrato6" />
                      <Label htmlFor="estrato6">Estrato 6</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label>Ingresos familiares mensuales</Label>
                  <RadioGroup defaultValue="menos_1smlv">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="menos_1smlv" id="menos_1smlv" />
                      <Label htmlFor="menos_1smlv">Menos de 1 SMLV</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1_2smlv" id="1_2smlv" />
                      <Label htmlFor="1_2smlv">Entre 1 y 2 SMLV</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2_3smlv" id="2_3smlv" />
                      <Label htmlFor="2_3smlv">Entre 2 y 3 SMLV</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="mas_3smlv" id="mas_3smlv" />
                      <Label htmlFor="mas_3smlv">Más de 3 SMLV</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label>Fuentes de ingreso</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="empleo_formal" defaultChecked />
                      <Label htmlFor="empleo_formal">Empleo formal</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="empleo_informal" />
                      <Label htmlFor="empleo_informal">Empleo informal</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="independiente" />
                      <Label htmlFor="independiente">Trabajo independiente</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="subsidios" />
                      <Label htmlFor="subsidios">Subsidios gubernamentales</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="pension" />
                      <Label htmlFor="pension">Pensión</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="remesas" />
                      <Label htmlFor="remesas">Remesas</Label>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </>
        )

      case "informed-consent":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="text-sm text-muted-foreground">
                <p>
                  Yo, <strong>{userName}</strong>, identificado con <strong>{userDocument}</strong>, autorizo al equipo
                  ECIS-M para:
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox id="consent1" />
                  <div>
                    <Label htmlFor="consent1" className="font-medium">
                      Procedimientos médicos y de enfermería
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Autorizo la realización de procedimientos médicos y de enfermería necesarios para mi atención.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox id="consent2" />
                  <div>
                    <Label htmlFor="consent2" className="font-medium">
                      Toma de muestras
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Autorizo la toma de muestras biológicas para análisis clínicos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox id="consent3" />
                  <div>
                    <Label htmlFor="consent3" className="font-medium">
                      Uso de información
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Autorizo el uso de mi información para fines estadísticos y de investigación, manteniendo mi
                      confidencialidad.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox id="consent4" />
                  <div>
                    <Label htmlFor="consent4" className="font-medium">
                      Registro fotográfico
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Autorizo la toma de fotografías para documentar mi caso clínico.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signature">Firma del paciente o responsable</Label>
                <SignaturePad />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Fecha</Label>
                  <Input type="date" id="date" defaultValue={new Date().toISOString().split("T")[0]} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="testigo">Nombre del testigo</Label>
                  <Input id="testigo" placeholder="Ingrese nombre del testigo" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones_consentimiento">Observaciones</Label>
                <Textarea
                  id="observaciones_consentimiento"
                  placeholder="Ingrese observaciones adicionales sobre el consentimiento"
                  rows={3}
                />
              </div>
            </div>
          </div>
        )

      case "family-members":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre_integrante">Nombre completo</Label>
                  <Input id="nombre_integrante" placeholder="Ingrese nombre completo" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipo_documento">Tipo de documento</Label>
                  <Select defaultValue="cc">
                    <SelectTrigger id="tipo_documento">
                      <SelectValue placeholder="Seleccione tipo de documento" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cc">Cédula de Ciudadanía</SelectItem>
                      <SelectItem value="ti">Tarjeta de Identidad</SelectItem>
                      <SelectItem value="rc">Registro Civil</SelectItem>
                      <SelectItem value="ce">Cédula de Extranjería</SelectItem>
                      <SelectItem value="pasaporte">Pasaporte</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="numero_documento">Número de documento</Label>
                  <Input id="numero_documento" placeholder="Ingrese número de documento" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parentesco_adicional">Parentesco adicional</Label>
                  <Input id="parentesco_adicional" placeholder="Especifique otro parentesco" disabled />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fecha_nacimiento">Fecha de nacimiento</Label>
                  <Input id="fecha_nacimiento" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sexo">Sexo</Label>
                  <Select defaultValue="masculino">
                    <SelectTrigger id="sexo">
                      <SelectValue placeholder="Seleccione sexo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="femenino">Femenino</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parentesco">Parentesco</Label>
                  <Select defaultValue="padre">
                    <SelectTrigger id="parentesco">
                      <SelectValue placeholder="Seleccione parentesco" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="padre">Padre</SelectItem>
                      <SelectItem value="madre">Madre</SelectItem>
                      <SelectItem value="hijo">Hijo/a</SelectItem>
                      <SelectItem value="abuelo">Abuelo/a</SelectItem>
                      <SelectItem value="tio">Tío/a</SelectItem>
                      <SelectItem value="primo">Primo/a</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Estado civil</Label>
                <RadioGroup defaultValue="soltero">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="soltero" id="soltero" />
                      <Label htmlFor="soltero">Soltero/a</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="casado" id="casado" />
                      <Label htmlFor="casado">Casado/a</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="union_libre" id="union_libre" />
                      <Label htmlFor="union_libre">Unión libre</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="separado" id="separado" />
                      <Label htmlFor="separado">Separado/a</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="divorciado" id="divorciado" />
                      <Label htmlFor="divorciado">Divorciado/a</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="viudo" id="viudo" />
                      <Label htmlFor="viudo">Viudo/a</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Nivel educativo</Label>
                <RadioGroup defaultValue="bachillerato">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ninguno" id="ninguno" />
                      <Label htmlFor="ninguno">Ninguno</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="primaria" id="primaria" />
                      <Label htmlFor="primaria">Primaria</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bachillerato" id="bachillerato" />
                      <Label htmlFor="bachillerato">Bachillerato</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="tecnico" id="tecnico" />
                      <Label htmlFor="tecnico">Técnico/Tecnólogo</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="universitario" id="universitario" />
                      <Label htmlFor="universitario">Universitario</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="postgrado" id="postgrado" />
                      <Label htmlFor="postgrado">Postgrado</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label>Ocupación</Label>
                <RadioGroup defaultValue="empleado">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="empleado" id="empleado" />
                      <Label htmlFor="empleado">Empleado</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="independiente" id="independiente_ocupacion" />
                      <Label htmlFor="independiente_ocupacion">Independiente</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="estudiante" id="estudiante" />
                      <Label htmlFor="estudiante">Estudiante</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="hogar" id="hogar" />
                      <Label htmlFor="hogar">Hogar</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pensionado" id="pensionado" />
                      <Label htmlFor="pensionado">Pensionado</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="desempleado" id="desempleado" />
                      <Label htmlFor="desempleado">Desempleado</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones_integrante">Observaciones</Label>
                <Textarea
                  id="observaciones_integrante"
                  placeholder="Ingrese observaciones sobre el integrante"
                  rows={3}
                />
              </div>
            </div>
          </div>
        )

      // Continuar con los demás casos para los otros tipos de formularios
      case "primary-care-plan":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fecha_plan">Fecha de elaboración</Label>
                  <Input id="fecha_plan" type="date" defaultValue={new Date().toISOString().split("T")[0]} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profesional">Profesional responsable</Label>
                  <Input id="profesional" placeholder="Nombre del profesional" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="diagnostico">Diagnóstico principal</Label>
                <Textarea id="diagnostico" placeholder="Ingrese el diagnóstico principal" rows={2} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="objetivos">Objetivos del plan</Label>
                <Textarea id="objetivos" placeholder="Ingrese los objetivos del plan de cuidado" rows={3} />
              </div>

              <div className="space-y-2">
                <Label>Intervenciones requeridas</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="intervencion_medica" defaultChecked />
                    <Label htmlFor="intervencion_medica">Intervención médica</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="intervencion_enfermeria" defaultChecked />
                    <Label htmlFor="intervencion_enfermeria">Intervención de enfermería</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="intervencion_psicologia" />
                    <Label htmlFor="intervencion_psicologia">Intervención psicológica</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="intervencion_nutricion" />
                    <Label htmlFor="intervencion_nutricion">Intervención nutricional</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="intervencion_fisioterapia" />
                    <Label htmlFor="intervencion_fisioterapia">Intervención fisioterapéutica</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="intervencion_trabajo_social" />
                    <Label htmlFor="intervencion_trabajo_social">Intervención trabajo social</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="actividades">Actividades específicas</Label>
                <Textarea id="actividades" placeholder="Describa las actividades específicas a realizar" rows={4} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="seguimiento">Plan de seguimiento</Label>
                <Textarea id="seguimiento" placeholder="Describa el plan de seguimiento" rows={3} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fecha_seguimiento">Fecha próximo seguimiento</Label>
                <Input id="fecha_seguimiento" type="date" />
              </div>
            </div>
          </div>
        )

      case "channeling":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Identificación de quien notifica</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombreNotificador">Nombre</Label>
                  <Input id="nombreNotificador" placeholder="Nombre" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidoNotificador">Apellido</Label>
                  <Input id="apellidoNotificador" placeholder="Apellido" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipoIdNotificador">Tipo de ID</Label>
                  <Select>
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
                  <Input id="numeroIdNotificador" placeholder="Número de identificación" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="institucionNotificadora">Institución notificadora</Label>
                  <Input id="institucionNotificadora" placeholder="Institución" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="codigoEcis">Código de ECIS-M</Label>
                  <Input id="codigoEcis" placeholder="Código ECIS-M" />
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-medium">Identificación de quien es canalizado</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="codigoFamilia">Código de familia</Label>
                  <Input id="codigoFamilia" placeholder="Código de familia" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nombreCanalizado">Nombre</Label>
                  <Input id="nombreCanalizado" placeholder="Nombre" defaultValue={userName.split(" ")[0]} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidoCanalizado">Apellido</Label>
                  <Input id="apellidoCanalizado" placeholder="Apellido" defaultValue={userName.split(" ")[1] || ""} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipoIdCanalizado">Tipo de ID</Label>
                  <Select>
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
                  <Input id="numeroIdCanalizado" placeholder="Número de identificación" defaultValue={userDocument} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="estadoCivil">Estado civil</Label>
                  <Select>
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
                  <Input id="fechaNacimiento" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="direccionCompleta">Dirección completa</Label>
                  <Input id="direccionCompleta" placeholder="Dirección" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="barrio">Barrio, vereda o corregimiento</Label>
                  <Input id="barrio" placeholder="Barrio" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="municipio">Municipio</Label>
                  <Input id="municipio" placeholder="Municipio" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="telefonoContacto">Teléfono de contacto</Label>
                  <Input id="telefonoContacto" placeholder="Teléfono" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="etnia">Etnia</Label>
                  <Select>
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
                  <Select>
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
                  <Select>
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
                  <Select>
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
                  <Select>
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
                  <Select>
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
                  <Select>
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
            </div>

            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-medium">Canalización</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Protección específica y detección temprana</Label>
                  <Select>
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
                  <Select>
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
                  <Select>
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
                  <Select>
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
                    className="min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailUsuario">NOTIFICACIÓN AL USUARIO</Label>
                  <Input id="emailUsuario" type="email" placeholder="Email del usuario canalizado" />
                </div>
              </div>
            </div>
          </div>
        )

      case "education":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Información Jornada</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tema">Tema</Label>
                  <Select>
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

                <div className="space-y-2">
                  <Label htmlFor="temaOtro">Especifique otro tema</Label>
                  <Input id="temaOtro" placeholder="Especifique el tema" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="proceso">Proceso</Label>
                  <Select>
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
                  <Input id="fechaEducacion" type="date" defaultValue={new Date().toISOString().split("T")[0]} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sede">Sede</Label>
                  <Select>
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
                  <Select>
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
                  <Input id="codigoEcis" placeholder="Código ECIS-M" />
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-medium">INFORMACIÓN DE QUIEN IMPARTE LA EDUACIÓN</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombreEducador">Nombre</Label>
                  <Input id="nombreEducador" placeholder="Nombre" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidoEducador">Apellido</Label>
                  <Input id="apellidoEducador" placeholder="Apellido" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cargoEducador">Cargo del responsable de la educación</Label>
                  <Select>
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
            </div>

            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-medium">INFORMACIÓN DE QUIEN RECIBE LA EDUACIÓN</h3>
              <div className="space-y-4">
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
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>{userName.split(" ")[0]}</TableCell>
                        <TableCell>{userName.split(" ")[1] || ""}</TableCell>
                        <TableCell>CC</TableCell>
                        <TableCell>{userDocument}</TableCell>
                        <TableCell>-</TableCell>
                        <TableCell>-</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>

                <div className="space-y-4">
                  <h4 className="text-base font-medium">Agregar nuevo participante</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombre</Label>
                      <Input id="nombre" placeholder="Nombre" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apellido">Apellido</Label>
                      <Input id="apellido" placeholder="Apellido" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tipoId">Tipo de ID</Label>
                      <Select>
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
                      <Input id="numeroId" placeholder="Número de identificación" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telefono">Número de teléfono</Label>
                      <Input id="telefono" placeholder="Teléfono" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="correo">Correo contacto</Label>
                      <Input id="correo" type="email" placeholder="Correo electrónico" />
                    </div>
                  </div>
                  <Button className="mt-2">
                    <Plus className="mr-2 h-4 w-4" />
                    Agregar Participante
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )

      case "satisfaction":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="documentNumber">Número de Identificación</Label>
                  <Input id="documentNumber" placeholder="Ingrese número de documento" defaultValue={userDocument} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ecisTeam">Equipo que realizó la visita al hogar</Label>
                  <Select>
                    <SelectTrigger id="ecisTeam">
                      <SelectValue placeholder="Seleccione el equipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ECIS001">Equipo ECIS Norte</SelectItem>
                      <SelectItem value="ECIS002">Equipo ECIS Sur</SelectItem>
                      <SelectItem value="ECIS003">Equipo ECIS Oriente</SelectItem>
                      <SelectItem value="ECIS004">Equipo ECIS Occidente</SelectItem>
                      <SelectItem value="ECIS005">Equipo ECIS Centro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Preguntas para el diligenciamiento por el usuario(a)</h3>

                <div className="space-y-2">
                  <Label htmlFor="knewStrategy">¿Conocía Ud la estrategia ECIS-M Familiar, antes de esta visita?</Label>
                  <RadioGroup className="flex flex-col space-y-1">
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
                    ¿Cómo calificaría la atención y el trato recibido por el equipo interdisciplinario durante la
                    visita?
                  </Label>
                  <RadioGroup className="flex flex-col space-y-1">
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
                  <RadioGroup className="flex flex-col space-y-1">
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
                  <RadioGroup className="flex flex-col space-y-1">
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
                  <RadioGroup className="flex flex-col space-y-1">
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
                  />
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return (
          <div className="py-8 text-center">
            <p className="text-muted-foreground">Formulario no disponible</p>
          </div>
        )
    }
  }

  // Obtener el título del formulario según el tipo
  const getFormTitle = () => {
    return formSequence[currentFormStep].title
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh]">
        {!showFormDetail ? (
          // Vista de lista de formularios
          <div className="space-y-6 py-4 overflow-y-auto">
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {formSequence.map((form, index) => (
                <Card
                  key={form.id}
                  className={`cursor-pointer transition-all ${
                    currentFormStep === index
                      ? "ring-2 ring-primary"
                      : completedForms.includes(index)
                        ? "bg-green-50 hover:shadow-md"
                        : "hover:shadow-md"
                  }`}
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
                      {completedForms.includes(index) && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                    </div>
                    <CardDescription className="font-medium text-foreground">{form.shortName}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          // Vista de detalle del formulario con botones fijos
          <div className="relative">
            <DialogHeader className="pb-4">
              <DialogTitle className="flex items-center gap-2">
                {formSequence[currentFormStep].icon}
                {getFormTitle()}
              </DialogTitle>
              <DialogDescription>
                Diligenciando formulario para: <span className="font-medium">{userName}</span> - {userDocument}
              </DialogDescription>
            </DialogHeader>

            {/* Contenedor que incluye tanto el contenido como los botones */}
            <div className="overflow-y-auto max-h-[calc(80vh-120px)]">
              {/* Contenido del formulario */}
              <div className="pb-6">{renderFormContent()}</div>

              {/* Botones al final del formulario */}
              <div className="p-4 bg-background border-t flex justify-between gap-2 mt-4">
                <Button variant="outline" onClick={handleBackToFormsList}>
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Volver a formularios
                </Button>
                <Button onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <>Guardando...</>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Guardar formulario
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
