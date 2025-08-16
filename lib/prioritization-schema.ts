// Definición del esquema para la priorización

// Enumeraciones para los niveles de riesgo
export enum NivelRiesgo {
  SUPERIOR = "SUPERIOR",
  MAYOR = "MAYOR",
  MEDIO = "MEDIO",
  BAJO = "BAJO",
  MINIMO = "MINIMO",
  ALTO = "ALTO",
}

// Enumeraciones para las calificaciones
export enum Calificacion {
  UNO = 1,
  DOS = 2,
  TRES = 3,
  CUATRO = 4,
  CINCO = 5,
  CERO = 0,
}

// Interfaces para los criterios de priorización de territorios
export interface CriterioTerritorioDispersion {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioNumeroAfiliados {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioZonaViolencia {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioAccesoServicios {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioAccesoTransporte {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioConectividad {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioEventosInteres {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioPoblacionEventos {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioPoblacionAltoCosto {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioDisponibilidadRed {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioCoberturas {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

export interface CriterioTerritorioConcurrencia {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

// Interfaz para la priorización de territorios
export interface PriorizacionTerritorio {
  id: string
  municipio: string
  barrio?: string
  dispersion: CriterioTerritorioDispersion
  numeroAfiliados: CriterioTerritorioNumeroAfiliados
  zonaViolencia: CriterioTerritorioZonaViolencia
  accesoServicios: CriterioTerritorioAccesoServicios
  accesoTransporte: CriterioTerritorioAccesoTransporte
  conectividad: CriterioTerritorioConectividad
  eventosInteres: CriterioTerritorioEventosInteres
  poblacionEventos: CriterioTerritorioPoblacionEventos
  poblacionAltoCosto: CriterioTerritorioPoblacionAltoCosto
  disponibilidadRed: CriterioTerritorioDisponibilidadRed
  coberturas: CriterioTerritorioCoberturas
  concurrencia: CriterioTerritorioConcurrencia
  totalCalificacion: number
  nivelRiesgoTotal: string // ALTA, MEDIA, BAJA
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

// Interfaces para los criterios de priorización de familias
export interface CriterioFamiliaCondicion {
  descripcion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
}

// Interfaz para la priorización de familias
export interface PriorizacionFamilia {
  id: string
  codigoFamilia: string
  condicion: CriterioFamiliaCondicion
  nivelRiesgoTotal: string // ALTA, MEDIA, BAJA
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

// Interfaz para la clasificación del riesgo individual
export interface ClasificacionRiesgoIndividual {
  id: string
  afiliadoId: string
  condicion: string
  nivelRiesgo: NivelRiesgo
  calificacion: Calificacion
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

// Interfaz para la clasificación del riesgo familiar
export interface ClasificacionRiesgoFamiliar {
  id: string
  codigoFamilia: string
  caracteristicas: string
  clasificacion: string // BAJO, MEDIO, ALTO
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

// Interfaz para el resultado de priorización completo
export interface ResultadoPriorizacion {
  id: string
  afiliadoId: string
  tipoIdentificacion: string
  numeroIdentificacion: string
  primerNombre: string
  segundoNombre?: string
  primerApellido: string
  segundoApellido?: string
  tipoUsuario: string
  codigoFamilia: string
  edad: number
  cicloVida: string
  telefonoContacto: string
  correoElectronico?: string
  direccionResidencia: string
  barrio?: string
  municipio: string

  // Criterios de territorio
  dispersion: string
  nivelRiesgoDispersion: string
  calificacionDispersion: number

  numeroAfiliados: string
  nivelRiesgoNumeroAfiliados: string
  calificacionNumeroAfiliados: number

  zonaViolencia: string
  nivelRiesgoZonaViolencia: string
  calificacionZonaViolencia: number

  accesoServicios: string
  nivelRiesgoAccesoServicios: string
  calificacionAccesoServicios: number

  accesoTransporte: string
  nivelRiesgoAccesoTransporte: string
  calificacionAccesoTransporte: number

  conectividad: string
  nivelRiesgoConectividad: string
  calificacionConectividad: number

  eventosInteres: string
  nivelRiesgoEventosInteres: string
  calificacionEventosInteres: number

  poblacionEventos: string
  nivelRiesgoPoblacionEventos: string
  calificacionPoblacionEventos: number

  poblacionAltoCosto: string
  nivelRiesgoPoblacionAltoCosto: string
  calificacionPoblacionAltoCosto: number

  disponibilidadRed: string
  nivelRiesgoDisponibilidadRed: string
  calificacionDisponibilidadRed: number

  coberturas: string
  nivelRiesgoCoberturas: string
  calificacionCoberturas: number

  concurrencia: string
  nivelRiesgoConcurrencia: string
  calificacionConcurrencia: number

  totalCalificacionTerritorio: number
  totalNivelRiesgoTerritorio: string

  // Criterios de familia
  condicionFamilia: string
  nivelRiesgoCondicionFamilia: string
  calificacionCondicionFamilia: number

  // Resultado final
  prioridadFinal: string // ALTA, MEDIA, BAJA

  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}
