// Definición del esquema de la base de datos

export interface Afiliado {
  id: string
  primerNombre: string
  segundoNombre?: string
  primerApellido: string
  segundoApellido?: string
  tipoDocumento: string
  numeroDocumento: string
  celular: string
  celular2?: string
  correo: string
  correo2?: string
  sexo: string
  fechaAfiliacion: Date
  fechaNacimiento: Date
  edadCumplida: number
  fechaActual: Date
  edadAnios: number
  edadMeses: number
  cicloVida: string
  discapacidad: boolean
  gradoDiscapacidad?: string
  tipoAfiliado: string
  gestante: boolean
  parentesco?: string
  tipoDocumentoCotizante?: string
  documentoCotizante?: string
  tipoCotizante?: string
  estadoAfiliacion: string
  ipsHorus: string
  prestadorHorus?: string
  codigoHorus2?: string
  nitHorus?: string
  departamentoHorus?: string
  municipioHorus?: string
  firmado: boolean
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
  codigoFamilia?: string
  direccionResidencia?: string
  barrioVeredaCorregimiento?: string
  municipio?: string
}

export interface Usuario {
  id: string
  nombre: string
  email: string
  password: string
  rol: string
  departamento: string
  estado: string
  ultimoAcceso?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Rol {
  id: string
  nombre: string
  permisos: string[]
  descripcion?: string
  createdAt: Date
  updatedAt: Date
}

export interface LogAuditoria {
  id: string
  accion: string
  usuario: string
  timestamp: Date
  ipAddress: string
  detalles: string
  modulo: string
  entidadId?: string
  entidadTipo?: string
  datosAnteriores?: string
  datosNuevos?: string
}

export interface ImportacionDatos {
  id: string
  nombreArchivo: string
  fechaImportacion: Date
  usuario: string
  cantidadRegistros: number
  registrosNuevos: number
  registrosActualizados: number
  registrosError: number
  estado: string
  detallesError?: string
}

// Interfaces para la gestión de priorización
export interface Priorizacion {
  id: string
  afiliadoId: string
  fechaEvaluacion: Date
  usuarioId: string

  // Criterios de territorio
  dispersionZona: string
  nivelRiesgoDispersion: string
  calificacionDispersion: number

  numeroAfiliados: string
  nivelRiesgoNumeroAfiliados: string
  calificacionNumeroAfiliados: number

  zonaViolencia: string
  nivelRiesgoZonaViolencia: string
  calificacionZonaViolencia: number

  accesoServiciosPublicos: string
  nivelRiesgoAccesoServicios: string
  calificacionAccesoServicios: number

  accesoTransporte: string
  nivelRiesgoAccesoTransporte: string
  calificacionAccesoTransporte: number

  conectividad: string
  nivelRiesgoConectividad: string
  calificacionConectividad: number

  eventosInteresSalud: string
  nivelRiesgoEventosInteres: string
  calificacionEventosInteres: number

  poblacionEventosSeguimiento: string
  nivelRiesgoPoblacionEventos: string
  calificacionPoblacionEventos: number

  poblacionEnfermedadesAltoCosto: string
  nivelRiesgoPoblacionEnfermedades: string
  calificacionPoblacionEnfermedades: number

  disponibilidadRed: string
  nivelRiesgoDisponibilidadRed: string
  calificacionDisponibilidadRed: number

  coberturasAtenciones: string
  nivelRiesgoCoberturasAtenciones: string
  calificacionCoberturasAtenciones: number

  concurrenciaProgramas: string
  nivelRiesgoConcurrenciaProgramas: string
  calificacionConcurrenciaProgramas: number

  // Resultados territorio
  totalCalificacionTerritorio: number
  totalNivelRiesgoTerritorio: string

  // Criterios de familia
  condicionFamilia: string
  nivelRiesgoCondicionFamilia: string
  calificacionCondicionFamilia: number

  // Clasificación de riesgo individual
  clasificacionRiesgoIndividual: string

  // Clasificación de riesgo familiar
  clasificacionRiesgoFamiliar: string

  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

// Interfaces para la gestión de equipos ECIS y agendamiento
export interface MiembroEquipo {
  id: string
  nombre: string
  documento: string
  tipoDocumento: string
  profesion: string
  especialidad?: string
  rol: string
  telefono: string
  email: string
  estado: string
  createdAt: Date
  updatedAt: Date
}

export interface EquipoECIS {
  id: string
  codigo: string
  nombre: string
  descripcion?: string
  miembros: string[] // IDs de los miembros del equipo
  zonaGeografica: string
  municipios: string[]
  capacidadDiaria: number
  horaInicioJornada: string
  horaFinJornada: string
  diasDisponibles: string[] // Lunes, Martes, etc.
  estado: string // Activo, Inactivo
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface Ruta {
  id: string
  nombre: string
  descripcion?: string
  zonaGeografica: string
  municipios: string[]
  barrios: string[]
  puntoInicio: string
  puntoFin?: string
  distanciaEstimada?: number
  tiempoEstimado?: number
  equiposAsignados: string[] // IDs de equipos ECIS
  estado: string // Activa, Inactiva
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface Visita {
  id: string
  codigoVisita: string
  afiliadoId: string
  codigoFamilia: string
  equipoECISId: string
  rutaId: string
  fechaProgramada: Date
  horaProgramadaInicio: string
  horaProgramadaFin: string
  duracionEstimada: number // en minutos
  tipoVisita: string // Primera visita, Seguimiento, Urgente, etc.
  prioridad: string // Alta, Media, Baja (basado en priorización)
  estado: string // Programada, En proceso, Completada, Cancelada, Reprogramada
  motivoCancelacion?: string
  observaciones?: string
  direccionVisita: string
  barrioVeredaCorregimiento: string
  municipio: string
  latitud?: string
  longitud?: string
  fechaRealizada?: Date
  horaInicioReal?: string
  horaFinReal?: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface Agenda {
  id: string
  equipoECISId: string
  fecha: Date
  visitasAsignadas: string[] // IDs de visitas
  estado: string // Planificada, En proceso, Completada
  observaciones?: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

// Nuevas interfaces para seguimiento y bitácoras
export interface BitacoraVisita {
  id: string
  visitaId: string
  fechaRegistro: Date
  usuarioId: string
  tipoRegistro: string // Confirmación, Realización, Seguimiento, Cancelación
  estadoVisita: string // Confirmada, Realizada, Reprogramada, Cancelada, No realizada
  observaciones: string
  hallazgosRelevantes?: string
  accionesRealizadas?: string
  acuerdosEstablecidos?: string
  firmaAfiliado?: boolean
  evidenciaFotografica?: string[] // URLs de imágenes
  geolocalizacion?: {
    latitud: string
    longitud: string
    precision: number
    timestamp: Date
  }
  duracionReal?: number // en minutos
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface Canalizacion {
  id: string
  afiliadoId: string
  visitaId?: string
  fechaCanalizacion: Date
  usuarioId: string
  tipoCanalizacion: string // Salud, Educación, Social, etc.
  entidadDestino: string
  servicioSolicitado: string
  prioridad: string // Alta, Media, Baja
  motivoCanalizacion: string
  observaciones?: string
  estado: string // Pendiente, En proceso, Completada, Rechazada
  fechaEstimadaAtencion?: Date
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface SeguimientoCanalizacion {
  id: string
  canalizacionId: string
  fechaSeguimiento: Date
  usuarioId: string
  estadoSeguimiento: string // Contactado, No contactado, Atendido, Rechazado
  observaciones: string
  resultadoGestion?: string
  fechaProximoSeguimiento?: Date
  evidencias?: string[] // URLs de documentos o imágenes
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface IndicadorDesempeno {
  id: string
  nombre: string
  descripcion: string
  tipoIndicador: string // Eficacia, Eficiencia, Efectividad, Calidad
  formula: string
  unidadMedida: string
  frecuenciaMedicion: string // Diaria, Semanal, Mensual, Trimestral
  metaEsperada: number
  responsable: string
  fuente: string
  estado: string // Activo, Inactivo
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}

export interface MedicionIndicador {
  id: string
  indicadorId: string
  fechaMedicion: Date
  periodoInicio: Date
  periodoFin: Date
  valorObtenido: number
  porcentajeCumplimiento: number
  analisis?: string
  accionesMejora?: string
  usuarioId: string
  createdAt: Date
  updatedAt: Date
  createdBy: string
  updatedBy: string
}
