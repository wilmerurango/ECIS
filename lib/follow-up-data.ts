// Funciones para gestionar los datos de seguimiento, bitácoras y canalizaciones

import type {
  BitacoraVisita,
  Canalizacion,
  SeguimientoCanalizacion,
  IndicadorDesempeno,
  MedicionIndicador,
} from "./schema"

// Datos de ejemplo para bitácoras de visitas
const bitacorasVisitas: BitacoraVisita[] = []

// Datos de ejemplo para canalizaciones
const canalizaciones: Canalizacion[] = []

// Datos de ejemplo para seguimientos de canalizaciones
const seguimientosCanalizaciones: SeguimientoCanalizacion[] = []

// Datos de ejemplo para indicadores de desempeño
const indicadoresDesempeno: IndicadorDesempeno[] = []

// Datos de ejemplo para mediciones de indicadores
const medicionesIndicadores: MedicionIndicador[] = []

// Funciones para obtener datos
export const getBitacorasVisitas = () => {
  return bitacorasVisitas
}

export const getBitacoraVisitaById = (id: string) => {
  return bitacorasVisitas.find((bitacora) => bitacora.id === id)
}

export const getBitacorasByVisitaId = (visitaId: string) => {
  return bitacorasVisitas.filter((bitacora) => bitacora.visitaId === visitaId)
}

export const getCanalizaciones = () => {
  return canalizaciones
}

export const getCanalizacionById = (id: string) => {
  return canalizaciones.find((canalizacion) => canalizacion.id === id)
}

export const getCanalizacionesByAfiliadoId = (afiliadoId: string) => {
  return canalizaciones.filter((canalizacion) => canalizacion.afiliadoId === afiliadoId)
}

export const getCanalizacionesByVisitaId = (visitaId: string) => {
  return canalizaciones.filter((canalizacion) => canalizacion.visitaId === visitaId)
}

export const getSeguimientosCanalizaciones = () => {
  return seguimientosCanalizaciones
}

export const getSeguimientoCanalizacionById = (id: string) => {
  return seguimientosCanalizaciones.find((seguimiento) => seguimiento.id === id)
}

export const getSeguimientosByCanalizacionId = (canalizacionId: string) => {
  return seguimientosCanalizaciones.filter((seguimiento) => seguimiento.canalizacionId === canalizacionId)
}

export const getIndicadoresDesempeno = () => {
  return indicadoresDesempeno
}

export const getIndicadorDesempenoById = (id: string) => {
  return indicadoresDesempeno.find((indicador) => indicador.id === id)
}

export const getMedicionesIndicadores = () => {
  return medicionesIndicadores
}

export const getMedicionIndicadorById = (id: string) => {
  return medicionesIndicadores.find((medicion) => medicion.id === id)
}

export const getMedicionesByIndicadorId = (indicadorId: string) => {
  return medicionesIndicadores.filter((medicion) => medicion.indicadorId === indicadorId)
}

// Función para registrar una nueva bitácora de visita
export const registrarBitacoraVisita = (
  visitaId: string,
  usuarioId: string,
  tipoRegistro: string,
  estadoVisita: string,
  observaciones: string,
  hallazgosRelevantes?: string,
  accionesRealizadas?: string,
  acuerdosEstablecidos?: string,
  firmaAfiliado?: boolean,
  evidenciaFotografica?: string[],
  geolocalizacion?: {
    latitud: string
    longitud: string
    precision: number
    timestamp: Date
  },
  duracionReal?: number,
) => {
  const nuevaBitacora: BitacoraVisita = {
    id: `bitacora-${Date.now()}`,
    visitaId,
    fechaRegistro: new Date(),
    usuarioId,
    tipoRegistro,
    estadoVisita,
    observaciones,
    hallazgosRelevantes,
    accionesRealizadas,
    acuerdosEstablecidos,
    firmaAfiliado,
    evidenciaFotografica,
    geolocalizacion,
    duracionReal,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: usuarioId,
    updatedBy: usuarioId,
  }

  bitacorasVisitas.push(nuevaBitacora)
  return nuevaBitacora
}

// Función para registrar una nueva canalización
export const registrarCanalizacion = (
  afiliadoId: string,
  visitaId: string | undefined,
  usuarioId: string,
  tipoCanalizacion: string,
  entidadDestino: string,
  servicioSolicitado: string,
  prioridad: string,
  motivoCanalizacion: string,
  observaciones?: string,
  fechaEstimadaAtencion?: Date,
) => {
  const nuevaCanalizacion: Canalizacion = {
    id: `canalizacion-${Date.now()}`,
    afiliadoId,
    visitaId,
    fechaCanalizacion: new Date(),
    usuarioId,
    tipoCanalizacion,
    entidadDestino,
    servicioSolicitado,
    prioridad,
    motivoCanalizacion,
    observaciones,
    estado: "Pendiente",
    fechaEstimadaAtencion,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: usuarioId,
    updatedBy: usuarioId,
  }

  canalizaciones.push(nuevaCanalizacion)
  return nuevaCanalizacion
}

// Función para registrar un nuevo seguimiento de canalización
export const registrarSeguimientoCanalizacion = (
  canalizacionId: string,
  usuarioId: string,
  estadoSeguimiento: string,
  observaciones: string,
  resultadoGestion?: string,
  fechaProximoSeguimiento?: Date,
  evidencias?: string[],
) => {
  const nuevoSeguimiento: SeguimientoCanalizacion = {
    id: `seguimiento-${Date.now()}`,
    canalizacionId,
    fechaSeguimiento: new Date(),
    usuarioId,
    estadoSeguimiento,
    observaciones,
    resultadoGestion,
    fechaProximoSeguimiento,
    evidencias,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: usuarioId,
    updatedBy: usuarioId,
  }

  seguimientosCanalizaciones.push(nuevoSeguimiento)

  return nuevoSeguimiento
}

// Función para registrar una nueva medición de indicador
export const registrarMedicionIndicador = (
  indicadorId: string,
  periodoInicio: Date,
  periodoFin: Date,
  valorObtenido: number,
  analisis?: string,
  accionesMejora?: string,
  usuarioId: string,
) => {
  const indicador = getIndicadorDesempenoById(indicadorId)
  if (!indicador) {
    throw new Error("Indicador no encontrado")
  }

  const porcentajeCumplimiento = (valorObtenido / indicador.metaEsperada) * 100

  const nuevaMedicion: MedicionIndicador = {
    id: `medicion-${Date.now()}`,
    indicadorId,
    fechaMedicion: new Date(),
    periodoInicio,
    periodoFin,
    valorObtenido,
    porcentajeCumplimiento,
    analisis,
    accionesMejora,
    usuarioId,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: usuarioId,
    updatedBy: usuarioId,
  }

  medicionesIndicadores.push(nuevaMedicion)
  return nuevaMedicion
}

// Funciones para obtener estadísticas y KPIs
export const getEstadisticasVisitas = (fechaInicio: Date, fechaFin: Date) => {
  // Simulación de datos para estadísticas
  return {
    totalVisitasProgramadas: 150,
    totalVisitasRealizadas: 128,
    totalVisitasCanceladas: 12,
    totalVisitasReprogramadas: 10,
    porcentajeCobertura: 85.3,
    tiempoPromedioVisita: 62, // minutos
    visitasPorEquipo: [
      { equipoId: "ecis-001", nombre: "Equipo Norte", visitasRealizadas: 45 },
      { equipoId: "ecis-002", nombre: "Equipo Sur", visitasRealizadas: 38 },
      { equipoId: "ecis-003", nombre: "Equipo Oriente", visitasRealizadas: 45 },
    ],
    visitasPorTipo: [
      { tipo: "Primera visita", cantidad: 42 },
      { tipo: "Seguimiento", cantidad: 76 },
      { tipo: "Urgente", cantidad: 10 },
    ],
  }
}

export const getEstadisticasCanalizaciones = (fechaInicio: Date, fechaFin: Date) => {
  // Simulación de datos para estadísticas
  return {
    totalCanalizaciones: 95,
    canalizacionesPorEstado: [
      { estado: "Pendiente", cantidad: 25 },
      { estado: "En proceso", cantidad: 42 },
      { estado: "Completada", cantidad: 23 },
      { estado: "Rechazada", cantidad: 5 },
    ],
    canalizacionesPorTipo: [
      { tipo: "Salud", cantidad: 45 },
      { tipo: "Educación", cantidad: 22 },
      { tipo: "Social", cantidad: 18 },
      { tipo: "Otro", cantidad: 10 },
    ],
    efectividadCanalizaciones: 75.8, // porcentaje
    tiempoPromedioResolucion: 8.5, // días
  }
}

export const getIndicadoresPorPeriodo = (fechaInicio: Date, fechaFin: Date) => {
  // Simulación de datos para indicadores por período
  return [
    {
      id: "indicador-001",
      nombre: "Cobertura de Visitas",
      valorActual: 85.3,
      meta: 90,
      cumplimiento: 94.8,
      tendencia: "ascendente",
      historico: [
        { periodo: "Ene 2023", valor: 78.5 },
        { periodo: "Feb 2023", valor: 80.2 },
        { periodo: "Mar 2023", valor: 82.1 },
        { periodo: "Abr 2023", valor: 83.7 },
        { periodo: "May 2023", valor: 85.3 },
      ],
    },
    {
      id: "indicador-002",
      nombre: "Efectividad de Canalizaciones",
      valorActual: 75.8,
      meta: 80,
      cumplimiento: 94.8,
      tendencia: "estable",
      historico: [
        { periodo: "Ene 2023", valor: 72.3 },
        { periodo: "Feb 2023", valor: 74.1 },
        { periodo: "Mar 2023", valor: 73.8 },
        { periodo: "Abr 2023", valor: 74.5 },
        { periodo: "May 2023", valor: 75.8 },
      ],
    },
    {
      id: "indicador-003",
      nombre: "Tiempo Promedio de Visita",
      valorActual: 62,
      meta: 60,
      cumplimiento: 96.8,
      tendencia: "descendente",
      historico: [
        { periodo: "Ene 2023", valor: 68 },
        { periodo: "Feb 2023", valor: 66 },
        { periodo: "Mar 2023", valor: 65 },
        { periodo: "Abr 2023", valor: 63 },
        { periodo: "May 2023", valor: 62 },
      ],
    },
    {
      id: "indicador-004",
      nombre: "Satisfacción de Usuarios",
      valorActual: 87.5,
      meta: 85,
      cumplimiento: 102.9,
      tendencia: "ascendente",
      historico: [
        { periodo: "Q1 2023", valor: 84.2 },
        { periodo: "Q2 2023", valor: 87.5 },
      ],
    },
  ]
}

// Actualizar los datos de ejemplo para seguimientos
const mockSeguimientos = [
  {
    id: "seguimiento-001",
    codigo: "SEG-001",
    afiliado: "Juan Pérez",
    fechaVisita: new Date(),
    equipoECIS: "Equipo Norte",
    estado: "Completado",
    proximoSeguimiento: new Date(new Date().setDate(new Date().getDate() + 30)),
    tipo: "Llamada telefónica",
    responsable: "Ana López",
  },
  {
    id: "seguimiento-002",
    codigo: "SEG-002",
    afiliado: "María Gómez",
    fechaVisita: new Date(),
    equipoECIS: "Equipo Sur",
    estado: "En proceso",
    proximoSeguimiento: new Date(new Date().setDate(new Date().getDate() + 15)),
    tipo: "Visita domiciliaria",
    responsable: "Carlos Rodríguez",
  },
]

export const getSeguimientos = () => {
  return mockSeguimientos
}
