"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FileText, Save, X, Plus, Trash2, AlertCircle } from "lucide-react"

interface FormModalProps {
  isOpen: boolean
  onClose: () => void
  formType: string
  userId: string
  userDocument: string
  userName: string
}

export function FormModal({ isOpen, onClose, formType, userId, userDocument, userName }: FormModalProps) {
  const [activeTab, setActiveTab] = useState("general")
  const [formData, setFormData] = useState({})
  const [isSaving, setIsSaving] = useState(false)

  // Autocompletar campos con la información del usuario
  const autoFillUserData = () => {
    // Crear un objeto con los datos del usuario que ya conocemos
    return {
      nombreCanalizado: userName.split(" ")[0] || "",
      apellidoCanalizado: userName.split(" ")[1] || "",
      numeroIdCanalizado: userDocument,
      // Podríamos agregar más campos si tuviéramos más información del usuario
    }
  }

  // Inicializar formData con los datos del usuario
  useState(() => {
    setFormData(autoFillUserData())
  }, [userName, userDocument])

  // Función para manejar el guardado del formulario
  const handleSave = () => {
    setIsSaving(true)
    // Simulamos una petición a la API
    setTimeout(() => {
      setIsSaving(false)
      onClose()
      // Aquí se podría mostrar una notificación de éxito
    }, 1000)
  }

  // Renderizar el contenido del formulario según el tipo
  const renderFormContent = () => {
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
                    <Input id="codigoFamilia" placeholder="Ingrese código de familia" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fechaCaracterizacion">Fecha de caracterización</Label>
                    <Input id="fechaCaracterizacion" type="date" />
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
                    <Select>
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
                    <Select>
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
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="agua" />
                      <Label htmlFor="agua">Agua</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="luz" />
                      <Label htmlFor="luz">Luz</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="gas" />
                      <Label htmlFor="gas">Gas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="internet" />
                      <Label htmlFor="internet">Internet</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="alcantarillado" />
                      <Label htmlFor="alcantarillado">Alcantarillado</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="recoleccionBasuras" />
                      <Label htmlFor="recoleccionBasuras">Recolección de basuras</Label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Material predominante de pisos</Label>
                  <RadioGroup defaultValue="ceramica">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ceramica" id="ceramica" />
                      <Label htmlFor="ceramica">Baldosa, vinilo, tableta, cerámica</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cemento" id="cemento" />
                      <Label htmlFor="cemento">Cemento, gravilla</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="madera" id="madera" />
                      <Label htmlFor="madera">Madera burda, tabla</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="tierra" id="tierra" />
                      <Label htmlFor="tierra">Tierra, arena</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label>Material predominante de paredes</Label>
                  <RadioGroup defaultValue="ladrillo">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ladrillo" id="ladrillo" />
                      <Label htmlFor="ladrillo">Bloque, ladrillo, piedra</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="madera_pulida" id="madera_pulida" />
                      <Label htmlFor="madera_pulida">Madera pulida</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="adobe" id="adobe" />
                      <Label htmlFor="adobe">Tapia pisada, adobe</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bahareque" id="bahareque" />
                      <Label htmlFor="bahareque">Bahareque</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="madera_burda" id="madera_burda" />
                      <Label htmlFor="madera_burda">Madera burda, tabla</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="material_desecho" id="material_desecho" />
                      <Label htmlFor="material_desecho">Material de desecho</Label>
                    </div>
                  </RadioGroup>
                </div>
              </TabsContent>

              <TabsContent value="environment" className="space-y-4">
                <div className="space-y-2">
                  <Label>Condiciones ambientales</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contaminacion">Nivel de contaminación</Label>
                      <Select>
                        <SelectTrigger id="contaminacion">
                          <SelectValue placeholder="Seleccione nivel" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bajo">Bajo</SelectItem>
                          <SelectItem value="medio">Medio</SelectItem>
                          <SelectItem value="alto">Alto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="riesgos">Riesgos ambientales</Label>
                      <Select>
                        <SelectTrigger id="riesgos">
                          <SelectValue placeholder="Seleccione riesgos" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="inundacion">Inundación</SelectItem>
                          <SelectItem value="deslizamiento">Deslizamiento</SelectItem>
                          <SelectItem value="incendio">Incendio</SelectItem>
                          <SelectItem value="ninguno">Ninguno</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Presencia de vectores</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="roedores" />
                      <Label htmlFor="roedores">Roedores</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="insectos" />
                      <Label htmlFor="insectos">Insectos</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="zancudos" />
                      <Label htmlFor="zancudos">Zancudos</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="cucarachas" />
                      <Label htmlFor="cucarachas">Cucarachas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="pulgas" />
                      <Label htmlFor="pulgas">Pulgas</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="otros_vectores" />
                      <Label htmlFor="otros_vectores">Otros</Label>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Tenencia de mascotas</Label>
                  <RadioGroup defaultValue="no">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="si" id="si_mascotas" />
                      <Label htmlFor="si_mascotas">Sí</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="no_mascotas" />
                      <Label htmlFor="no_mascotas">No</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipo_mascota">Tipo de mascota</Label>
                  <Input id="tipo_mascota" placeholder="Especifique tipo de mascota" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="observaciones_ambiente">Observaciones del entorno</Label>
                  <Textarea id="observaciones_ambiente" placeholder="Ingrese observaciones sobre el entorno" rows={4} />
                </div>
              </TabsContent>

              <TabsContent value="socioeconomic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="estrato">Estrato socioeconómico</Label>
                    <Select>
                      <SelectTrigger id="estrato">
                        <SelectValue placeholder="Seleccione estrato" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Estrato 1</SelectItem>
                        <SelectItem value="2">Estrato 2</SelectItem>
                        <SelectItem value="3">Estrato 3</SelectItem>
                        <SelectItem value="4">Estrato 4</SelectItem>
                        <SelectItem value="5">Estrato 5</SelectItem>
                        <SelectItem value="6">Estrato 6</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ingresos">Ingresos mensuales aproximados</Label>
                    <Select>
                      <SelectTrigger id="ingresos">
                        <SelectValue placeholder="Seleccione rango de ingresos" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="menos_1smlv">Menos de 1 SMLV</SelectItem>
                        <SelectItem value="1_2smlv">Entre 1 y 2 SMLV</SelectItem>
                        <SelectItem value="2_3smlv">Entre 2 y 3 SMLV</SelectItem>
                        <SelectItem value="3_4smlv">Entre 3 y 4 SMLV</SelectItem>
                        <SelectItem value="mas_4smlv">Más de 4 SMLV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Régimen de salud</Label>
                  <RadioGroup defaultValue="subsidiado">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="subsidiado" id="subsidiado" />
                      <Label htmlFor="subsidiado">Subsidiado</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="contributivo" id="contributivo" />
                      <Label htmlFor="contributivo">Contributivo</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="especial" id="especial" />
                      <Label htmlFor="especial">Especial</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ninguno" id="ninguno_regimen" />
                      <Label htmlFor="ninguno_regimen">Ninguno</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="eps">EPS</Label>
                  <Input id="eps" placeholder="Ingrese EPS" />
                </div>
                <div className="space-y-2">
                  <Label>Población diferencial</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="victima_conflicto" />
                      <Label htmlFor="victima_conflicto">Víctima del conflicto</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="discapacidad" />
                      <Label htmlFor="discapacidad">Persona con discapacidad</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="migrante" />
                      <Label htmlFor="migrante">Migrante</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="etnia" />
                      <Label htmlFor="etnia">Grupo étnico</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="lgbti" />
                      <Label htmlFor="lgbti">LGBTI</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="ninguna_poblacion" />
                      <Label htmlFor="ninguna_poblacion">Ninguna</Label>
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

              <Card>
                <CardContent className="pt-6">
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

                    <div className="flex items-start space-x-3">
                      <Checkbox id="consent5" />
                      <div>
                        <Label htmlFor="consent5" className="font-medium">
                          Visitas domiciliarias
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Autorizo las visitas domiciliarias por parte del equipo ECIS-M.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox id="consent6" />
                      <div>
                        <Label htmlFor="consent6" className="font-medium">
                          Seguimiento telefónico
                        </Label>
                        <p className="text-sm text-muted-foreground">
                          Autorizo el seguimiento telefónico para mi proceso de atención.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <Label htmlFor="signature">Firma del paciente o responsable</Label>
                <div className="h-32 border rounded-md flex items-center justify-center bg-muted/50">
                  <p className="text-muted-foreground">Haga clic para firmar</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Fecha</Label>
                  <Input type="date" id="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="testigo">Nombre del testigo</Label>
                  <Input id="testigo" placeholder="Ingrese nombre del testigo" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="firma_testigo">Firma del testigo</Label>
                <div className="h-32 border rounded-md flex items-center justify-center bg-muted/50">
                  <p className="text-muted-foreground">Haga clic para firmar</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones_consentimiento">Observaciones</Label>
                <Textarea id="observaciones_consentimiento" placeholder="Ingrese observaciones adicionales" rows={3} />
              </div>
            </div>
          </div>
        )

      case "family-members":
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Integrantes de la familia</h3>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Agregar integrante
              </Button>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Integrante #1</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre">Nombres</Label>
                      <Input id="nombre" placeholder="Ingrese nombres" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apellidos">Apellidos</Label>
                      <Input id="apellidos" placeholder="Ingrese apellidos" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tipo_documento">Tipo de documento</Label>
                      <Select>
                        <SelectTrigger id="tipo_documento">
                          <SelectValue placeholder="Seleccione tipo" />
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
                      <Label htmlFor="parentesco">Parentesco</Label>
                      <Select>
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
                    <div className="space-y-2">
                      <Label htmlFor="fecha_nacimiento">Fecha de nacimiento</Label>
                      <Input id="fecha_nacimiento" type="date" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edad">Edad</Label>
                      <Input id="edad" type="number" placeholder="Ingrese edad" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="genero">Género</Label>
                      <Select>
                        <SelectTrigger id="genero">
                          <SelectValue placeholder="Seleccione género" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="masculino">Masculino</SelectItem>
                          <SelectItem value="femenino">Femenino</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="estado_civil">Estado civil</Label>
                      <Select>
                        <SelectTrigger id="estado_civil">
                          <SelectValue placeholder="Seleccione estado civil" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="soltero">Soltero/a</SelectItem>
                          <SelectItem value="casado">Casado/a</SelectItem>
                          <SelectItem value="union_libre">Unión libre</SelectItem>
                          <SelectItem value="separado">Separado/a</SelectItem>
                          <SelectItem value="divorciado">Divorciado/a</SelectItem>
                          <SelectItem value="viudo">Viudo/a</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Nivel educativo</Label>
                    <Select>
                      <SelectTrigger id="nivel_educativo">
                        <SelectValue placeholder="Seleccione nivel educativo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ninguno">Ninguno</SelectItem>
                        <SelectItem value="preescolar">Preescolar</SelectItem>
                        <SelectItem value="primaria">Primaria</SelectItem>
                        <SelectItem value="secundaria">Secundaria</SelectItem>
                        <SelectItem value="tecnico">Técnico</SelectItem>
                        <SelectItem value="tecnologico">Tecnológico</SelectItem>
                        <SelectItem value="universitario">Universitario</SelectItem>
                        <SelectItem value="postgrado">Postgrado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Ocupación</Label>
                    <Select>
                      <SelectTrigger id="ocupacion">
                        <SelectValue placeholder="Seleccione ocupación" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="empleado">Empleado</SelectItem>
                        <SelectItem value="independiente">Trabajador independiente</SelectItem>
                        <SelectItem value="estudiante">Estudiante</SelectItem>
                        <SelectItem value="hogar">Hogar</SelectItem>
                        <SelectItem value="desempleado">Desempleado</SelectItem>
                        <SelectItem value="pensionado">Pensionado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Régimen de salud</Label>
                    <RadioGroup defaultValue="subsidiado">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="subsidiado" id="subsidiado_miembro" />
                        <Label htmlFor="subsidiado_miembro">Subsidiado</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="contributivo" id="contributivo_miembro" />
                        <Label htmlFor="contributivo_miembro">Contributivo</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="especial" id="especial_miembro" />
                        <Label htmlFor="especial_miembro">Especial</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="ninguno" id="ninguno_regimen_miembro" />
                        <Label htmlFor="ninguno_regimen_miembro">Ninguno</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="eps_miembro">EPS</Label>
                    <Input id="eps_miembro" placeholder="Ingrese EPS" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button variant="outline" size="sm">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Eliminar
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )

      case "primary-care-plan":
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fecha_inicio">Fecha de inicio</Label>
                  <Input type="date" id="fecha_inicio" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fecha_fin">Fecha de finalización</Label>
                  <Input type="date" id="fecha_fin" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="codigo_familia_picp">Código de familia</Label>
                  <Input id="codigo_familia_picp" placeholder="Ingrese código de familia" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="responsable_picp">Responsable del plan</Label>
                  <Input id="responsable_picp" placeholder="Nombre del responsable" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="objetivo">Objetivo del plan</Label>
                <Textarea id="objetivo" placeholder="Ingrese el objetivo principal del plan de cuidado" rows={3} />
              </div>

              <div className="space-y-2">
                <Label>Intervenciones</Label>
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Intervención #1</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="tipo_intervencion">Tipo de intervención</Label>
                        <Select>
                          <SelectTrigger id="tipo_intervencion">
                            <SelectValue placeholder="Seleccione tipo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="educativa">Educativa</SelectItem>
                            <SelectItem value="asistencial">Asistencial</SelectItem>
                            <SelectItem value="preventiva">Preventiva</SelectItem>
                            <SelectItem value="seguimiento">Seguimiento</SelectItem>
                            <SelectItem value="otra">Otra</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="intervencion1">Descripción</Label>
                        <Textarea id="intervencion1" placeholder="Describa la intervención" rows={2} />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="responsable1">Responsable</Label>
                          <Input id="responsable1" placeholder="Nombre del responsable" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fecha1">Fecha programada</Label>
                          <Input type="date" id="fecha1" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="resultado1">Resultado esperado</Label>
                        <Textarea id="resultado1" placeholder="Describa el resultado esperado" rows={2} />
                      </div>
                    </CardContent>
                  </Card>

                  <Button variant="outline" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar otra intervención
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seguimiento">Plan de seguimiento</Label>
                <Textarea id="seguimiento" placeholder="Describa el plan de seguimiento" rows={3} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="observaciones_picp">Observaciones</Label>
                <Textarea id="observaciones_picp" placeholder="Observaciones adicionales" rows={3} />
              </div>
            </div>
          </div>
        )

      case "channeling":
        return (
          <div className="space-y-6">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Completando formulario para: <strong>{userName}</strong> - {userDocument}
              </AlertDescription>
            </Alert>

            <Card>
              <CardHeader>
                <CardTitle>Identificación de quien notifica</CardTitle>
                <CardDescription>Información del profesional que realiza la notificación</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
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
                    <Input id="codigoFamilia" placeholder="Código de familia" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nombreCanalizado">Nombre</Label>
                    <Input id="nombreCanalizado" placeholder="Nombre" defaultValue={userName.split(" ")[0] || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apellidoCanalizado">Apellido</Label>
                    <Input id="apellidoCanalizado" placeholder="Apellido" defaultValue={userName.split(" ")[1] || ""} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tipoIdCanalizado">Tipo de ID</Label>
                    <Select defaultValue="CC">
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
              </CardContent>
            </Card>
          </div>
        )

      case "education":
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información Jornada</CardTitle>
                <CardDescription>Información básica de la jornada educativa</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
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
                    <Input id="fechaEducacion" type="date" />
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
                      <TableRow>
                        <TableCell>{userName.split(" ")[0]}</TableCell>
                        <TableCell>{userName.split(" ")[1] || ""}</TableCell>
                        <TableCell>CC</TableCell>
                        <TableCell>{userDocument}</TableCell>
                        <TableCell>-</TableCell>
                        <TableCell>-</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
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
                    <Button className="mt-4">
                      <Plus className="mr-2 h-4 w-4" />
                      Agregar Participante
                    </Button>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        )

      case "satisfaction":
        return (
          <div className="space-y-6">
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
                    <Label htmlFor="knewStrategy">
                      ¿Conocía Ud la estrategia ECIS-M Familiar, antes de esta visita?
                    </Label>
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
              </CardContent>
            </Card>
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
    const form =
      formType === "family-characterization"
        ? "FICHA CARACTERIZACIÓN FAMILIA Y ENTORNO"
        : formType === "informed-consent"
          ? "CONSENTIMIENTO INFORMADO"
          : formType === "family-members"
            ? "CARACTERIZACIÓN DE LOS INTEGRANTES DE LA FAMILIA"
            : formType === "primary-care-plan"
              ? "PLAN INTEGRAL DE CUIDADO PRIMARIO (PICP)"
              : formType === "channeling"
                ? "FORMATO DE CANALIZACIÓN"
                : formType === "education"
                  ? "FORMATO DE EDUCACIÓN"
                  : formType === "satisfaction"
                    ? "EVALUACIÓN DE SATISFACCIÓN"
                    : "Formulario"

    return form
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {getFormTitle()}
          </DialogTitle>
          <DialogDescription>
            Diligenciando formulario para: <span className="font-medium">{userName}</span> - {userDocument}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">{renderFormContent()}</div>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={onClose}>
            <X className="h-4 w-4 mr-2" />
            Cancelar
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
      </DialogContent>
    </Dialog>
  )
}
