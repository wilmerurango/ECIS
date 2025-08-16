// Datos para la priorización

import { NivelRiesgo, Calificacion } from "./prioritization-schema"

// Opciones para dispersión de la zona
export const opcionesDispersion = [
  {
    descripcion: "Dispersión alta: Más de 1:30 horas entre la vivienda y el centro de atención",
    nivelRiesgo: NivelRiesgo.SUPERIOR,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Dispersión media: Entre 31 minutos y 1:30 horas entre la vivienda y el centro de atención",
    nivelRiesgo: NivelRiesgo.MAYOR,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Dispersión baja: Entre 15 y 30 minutos entre la vivienda y el centro de atención",
    nivelRiesgo: NivelRiesgo.MEDIO,
    calificacion: Calificacion.TRES,
  },
  {
    descripcion: "Municipios (Cabeceras)",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.DOS,
  },
  {
    descripcion: "Capitales (Cabeceras) y municipios cercanos",
    nivelRiesgo: NivelRiesgo.MINIMO,
    calificacion: Calificacion.UNO,
  },
]

// Opciones para número de afiliados
export const opcionesNumeroAfiliados = [
  {
    descripcion: "Territorio con más de 15000 afiliados al régimen subsidiado",
    nivelRiesgo: NivelRiesgo.SUPERIOR,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio que registra 5000 a 15000 afiliados al régimen subsidiado",
    nivelRiesgo: NivelRiesgo.MAYOR,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Territorio que registra de 2000 a 5000 afiliados al régimen subsidiado",
    nivelRiesgo: NivelRiesgo.MEDIO,
    calificacion: Calificacion.TRES,
  },
  {
    descripcion: "Municipio que registra de 500 a 2000 afiliados al régimen subsidiado",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.DOS,
  },
  {
    descripcion: "Municipio que registra menos de 500 afiliados al régimen subsidiado",
    nivelRiesgo: NivelRiesgo.MINIMO,
    calificacion: Calificacion.UNO,
  },
]

// Opciones para zona de violencia
export const opcionesZonaViolencia = [
  {
    descripcion: "Territorio registrado como zona de conflicto armado",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio no registrado como zona de conflicto armado",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para acceso a servicios públicos
export const opcionesAccesoServicios = [
  {
    descripcion: "Territorio no registra acceso a los servicios públicos",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio registra acceso a los servicios públicos",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para acceso a transporte
export const opcionesAccesoTransporte = [
  {
    descripcion: "Territorio registra dificultades con el acceso a transporte",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio no registra dificultades con el acceso a transporte",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para conectividad
export const opcionesConectividad = [
  {
    descripcion: "Territorio registra dificultades en la conectividad",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio no registra dificultades en la conectividad",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para eventos de interés público en salud
export const opcionesEventosInteres = [
  {
    descripcion: "Territorio registra reporte de Eventos de Interés en Salud Pública",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio no registra reporte de Eventos de Interés en Salud Pública",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para población con eventos de seguimiento
export const opcionesPoblacionEventos = [
  {
    descripcion: "Territorio registra Población con eventos de seguimiento",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio no registra Población con eventos de seguimiento",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para población con enfermedades de alto costo
export const opcionesPoblacionAltoCosto = [
  {
    descripcion: "Territorio registra Población con enfermedades de alto costo",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Territorio no registra Población con enfermedades de alto costo",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para disponibilidad de la red
export const opcionesDisponibilidadRed = [
  {
    descripcion: "Registra riesgo por oferta de servicios y/o disponibilidad de la red",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "No registra riesgo por oferta de servicios y/o disponibilidad de la red",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para coberturas
export const opcionesCoberturas = [
  {
    descripcion: "Cobertura menor al 50%",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Cobertura entre el 50% y el 90%",
    nivelRiesgo: NivelRiesgo.MEDIO,
    calificacion: Calificacion.TRES,
  },
  {
    descripcion: "Cobertura superior al 90%",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para concurrencia de programas
export const opcionesConcurrencia = [
  {
    descripcion: "No existencia de Programas sectoriales e intersectoriales",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Existencia de Programas sectoriales e intersectoriales",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.CERO,
  },
]

// Opciones para condición de familia a intervenir
export const opcionesCondicionFamilia = [
  {
    descripcion: "Gestantes con alertas: las alertas identificadas en el control prenatal",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Niños y niñas menores de 1 año con alertas",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Binomio madre – hijo durante los primeros 7 días posparto",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  {
    descripcion: "Niños y niñas de 1 a 5 años con alertas",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CINCO,
  },
  { descripcion: "Gestantes sin alertas", nivelRiesgo: NivelRiesgo.ALTO, calificacion: Calificacion.CINCO },
  {
    descripcion: "Población con riesgo o alteraciones nutricionales",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Población con enfermedades de alto costo",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Personas en situación de discapacidad",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Personas en situación de vulnerabilidad",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Niño, adolescente, adulto o adulto mayor con alertas",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Personas víctimas del conflicto armado",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Individuos que presenten eventos de interés en salud pública",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  { descripcion: "Presencia de Adulto mayor", nivelRiesgo: NivelRiesgo.ALTO, calificacion: Calificacion.CUATRO },
  { descripcion: "Niños de 1 a 5 años sin alertas", nivelRiesgo: NivelRiesgo.ALTO, calificacion: Calificacion.CUATRO },
  { descripcion: "Población LGTBI", nivelRiesgo: NivelRiesgo.ALTO, calificacion: Calificacion.CUATRO },
  {
    descripcion: "Familia/ Individuos pertenecientes a grupos étnicos",
    nivelRiesgo: NivelRiesgo.ALTO,
    calificacion: Calificacion.CUATRO,
  },
  {
    descripcion: "Familia en la que se haya identificado riesgo psicosocial",
    nivelRiesgo: NivelRiesgo.MEDIO,
    calificacion: Calificacion.TRES,
  },
  {
    descripcion: "Niños y niñas de 6 a 13 años sin alertas",
    nivelRiesgo: NivelRiesgo.MEDIO,
    calificacion: Calificacion.TRES,
  },
  {
    descripcion: "Adolescentes, jóvenes y adultas sin alertas",
    nivelRiesgo: NivelRiesgo.MEDIO,
    calificacion: Calificacion.TRES,
  },
  {
    descripcion: "Niños y niñas de 6 a 13 años sin alertas",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.DOS,
  },
  {
    descripcion: "Adolescentes, jóvenes y adultas sin alertas",
    nivelRiesgo: NivelRiesgo.BAJO,
    calificacion: Calificacion.DOS,
  },
  { descripcion: "Familia sin prioridad definida", nivelRiesgo: NivelRiesgo.BAJO, calificacion: Calificacion.UNO },
]

// Opciones para clasificación del riesgo individual
export const opcionesRiesgoIndividual = [
  { descripcion: "Población sin patología crónica", clasificacion: "G0" },
  { descripcion: "Población con Riesgo bajo", clasificacion: "G1" },
  { descripcion: "Población crónica de Riesgo Medio", clasificacion: "G2" },
  { descripcion: "Población crónica de Alto Riesgo", clasificacion: "G3" },
]

// Opciones para clasificación del riesgo familiar
export const opcionesRiesgoFamiliar = [
  {
    caracteristicas: "Representa por su composición e interacción un factor protector para sus integrantes",
    clasificacion: "BAJO",
  },
  {
    caracteristicas: "Aquella en la que se demuestra la presencia de factores de riesgo biopsicosociales",
    clasificacion: "MEDIO",
  },
  {
    caracteristicas:
      "Aquella que mediante su composición e interacción representa un factor de riesgo evidente para sus integrantes",
    clasificacion: "ALTO",
  },
]

// Función para calcular el nivel de riesgo del territorio según la calificación total
export function calcularNivelRiesgoTerritorio(calificacionTotal: number): string {
  if (calificacionTotal >= 30) {
    return "ALTA"
  } else if (calificacionTotal >= 15) {
    return "MEDIA"
  } else {
    return "BAJA"
  }
}

// Datos de ejemplo para la tabla de priorización
export const mockDataPriorizacion = [
  {
    id: "1",
    tipoIdentificacion: "CC",
    numeroIdentificacion: "1234567890",
    primerNombre: "Juan",
    segundoNombre: "Carlos",
    primerApellido: "Pérez",
    segundoApellido: "Gómez",
    tipoUsuario: "Cotizante",
    codigoFamilia: "FAM001",
    edad: 38,
    cicloVida: "Adulto",
    telefonoContacto: "3001234567",
    correoElectronico: "juan.perez@example.com",
    direccionResidencia: "Calle 123 #45-67",
    barrio: "El Poblado",
    municipio: "Medellín",

    dispersion: "Dispersión baja: Entre 15 y 30 minutos entre la vivienda y el centro de atención",
    nivelRiesgoDispersion: "MEDIO",
    calificacionDispersion: 3,

    numeroAfiliados: "Territorio que registra de 2000 a 5000 afiliados al régimen subsidiado",
    nivelRiesgoNumeroAfiliados: "MEDIO",
    calificacionNumeroAfiliados: 3,

    zonaViolencia: "Territorio no registrado como zona de conflicto armado",
    nivelRiesgoZonaViolencia: "BAJO",
    calificacionZonaViolencia: 0,

    accesoServicios: "Territorio registra acceso a los servicios públicos",
    nivelRiesgoAccesoServicios: "BAJO",
    calificacionAccesoServicios: 0,

    accesoTransporte: "Territorio no registra dificultades con el acceso a transporte",
    nivelRiesgoAccesoTransporte: "BAJO",
    calificacionAccesoTransporte: 0,

    conectividad: "Territorio no registra dificultades en la conectividad",
    nivelRiesgoConectividad: "BAJO",
    calificacionConectividad: 0,

    eventosInteres: "Territorio registra reporte de Eventos de Interés en Salud Pública",
    nivelRiesgoEventosInteres: "ALTO",
    calificacionEventosInteres: 5,

    poblacionEventos: "Territorio registra Población con eventos de seguimiento",
    nivelRiesgoPoblacionEventos: "ALTO",
    calificacionPoblacionEventos: 5,

    poblacionAltoCosto: "Territorio no registra Población con enfermedades de alto costo",
    nivelRiesgoPoblacionAltoCosto: "BAJO",
    calificacionPoblacionAltoCosto: 0,

    disponibilidadRed: "No registra riesgo por oferta de servicios y/o disponibilidad de la red",
    nivelRiesgoDisponibilidadRed: "BAJO",
    calificacionDisponibilidadRed: 0,

    coberturas: "Cobertura entre el 50% y el 90%",
    nivelRiesgoCoberturas: "MEDIO",
    calificacionCoberturas: 3,

    concurrencia: "Existencia de Programas sectoriales e intersectoriales",
    nivelRiesgoConcurrencia: "BAJO",
    calificacionConcurrencia: 0,

    totalCalificacionTerritorio: 19,
    totalNivelRiesgoTerritorio: "MEDIA",

    condicionFamilia: "Población con enfermedades de alto costo",
    nivelRiesgoCondicionFamilia: "ALTO",
    calificacionCondicionFamilia: 4,

    prioridadFinal: "ALTA",

    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  {
    id: "2",
    tipoIdentificacion: "CC",
    numeroIdentificacion: "0987654321",
    primerNombre: "María",
    segundoNombre: "Fernanda",
    primerApellido: "López",
    segundoApellido: "Rodríguez",
    tipoUsuario: "Beneficiario",
    codigoFamilia: "FAM002",
    edad: 33,
    cicloVida: "Adulto",
    telefonoContacto: "3109876543",
    correoElectronico: "maria.lopez@example.com",
    direccionResidencia: "Carrera 45 #12-34",
    barrio: "Laureles",
    municipio: "Medellín",

    dispersion: "Capitales (Cabeceras) y municipios cercanos",
    nivelRiesgoDispersion: "MINIMO",
    calificacionDispersion: 1,

    numeroAfiliados: "Territorio que registra 5000 a 15000 afiliados al régimen subsidiado",
    nivelRiesgoNumeroAfiliados: "MAYOR",
    calificacionNumeroAfiliados: 4,

    zonaViolencia: "Territorio no registrado como zona de conflicto armado",
    nivelRiesgoZonaViolencia: "BAJO",
    calificacionZonaViolencia: 0,

    accesoServicios: "Territorio registra acceso a los servicios públicos",
    nivelRiesgoAccesoServicios: "BAJO",
    calificacionAccesoServicios: 0,

    accesoTransporte: "Territorio no registra dificultades con el acceso a transporte",
    nivelRiesgoAccesoTransporte: "BAJO",
    calificacionAccesoTransporte: 0,

    conectividad: "Territorio no registra dificultades en la conectividad",
    nivelRiesgoConectividad: "BAJO",
    calificacionConectividad: 0,

    eventosInteres: "Territorio no registra reporte de Eventos de Interés en Salud Pública",
    nivelRiesgoEventosInteres: "BAJO",
    calificacionEventosInteres: 0,

    poblacionEventos: "Territorio no registra Población con eventos de seguimiento",
    nivelRiesgoPoblacionEventos: "BAJO",
    calificacionPoblacionEventos: 0,

    poblacionAltoCosto: "Territorio no registra Población con enfermedades de alto costo",
    nivelRiesgoPoblacionAltoCosto: "BAJO",
    calificacionPoblacionAltoCosto: 0,

    disponibilidadRed: "No registra riesgo por oferta de servicios y/o disponibilidad de la red",
    nivelRiesgoDisponibilidadRed: "BAJO",
    calificacionDisponibilidadRed: 0,

    coberturas: "Cobertura superior al 90%",
    nivelRiesgoCoberturas: "BAJO",
    calificacionCoberturas: 0,

    concurrencia: "Existencia de Programas sectoriales e intersectoriales",
    nivelRiesgoConcurrencia: "BAJO",
    calificacionConcurrencia: 0,

    totalCalificacionTerritorio: 5,
    totalNivelRiesgoTerritorio: "BAJA",

    condicionFamilia: "Gestantes sin alertas",
    nivelRiesgoCondicionFamilia: "ALTO",
    calificacionCondicionFamilia: 5,

    prioridadFinal: "MEDIA",

    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
]
