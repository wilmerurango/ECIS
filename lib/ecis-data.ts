// Funciones para gestionar los datos de equipos ECIS, rutas y agendamiento

import type { EquipoECIS, MiembroEquipo, Ruta, Visita, Agenda } from "./schema"

// Datos de ejemplo para equipos ECIS
const equiposECIS: EquipoECIS[] = [
  {
    id: "ecis-001",
    codigo: "ECIS-001",
    nombre: "Equipo Norte",
    descripcion: "Equipo de atención para la zona norte",
    miembros: ["miembro-001", "miembro-002", "miembro-003"],
    zonaGeografica: "Norte",
    municipios: ["Medellín", "Bello"],
    capacidadDiaria: 8,
    horaInicioJornada: "08:00",
    horaFinJornada: "17:00",
    diasDisponibles: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    estado: "Activo",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  {
    id: "ecis-002",
    codigo: "ECIS-002",
    nombre: "Equipo Sur",
    descripcion: "Equipo de atención para la zona sur",
    miembros: ["miembro-004", "miembro-005", "miembro-006"],
    zonaGeografica: "Sur",
    municipios: ["Envigado", "Itagüí"],
    capacidadDiaria: 6,
    horaInicioJornada: "07:30",
    horaFinJornada: "16:30",
    diasDisponibles: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    estado: "Activo",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  {
    id: "ecis-003",
    codigo: "ECIS-003",
    nombre: "Equipo Oriente",
    descripcion: "Equipo de atención para la zona oriente",
    miembros: ["miembro-007", "miembro-008", "miembro-009"],
    zonaGeografica: "Oriente",
    municipios: ["Rionegro", "Marinilla"],
    capacidadDiaria: 5,
    horaInicioJornada: "08:00",
    horaFinJornada: "17:00",
    diasDisponibles: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    estado: "Activo",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
]

// Datos de ejemplo para miembros de equipos
const miembrosEquipo: MiembroEquipo[] = [
  {
    id: "miembro-001",
    nombre: "Ana María López",
    documento: "1020304050",
    tipoDocumento: "CC",
    profesion: "Médico",
    especialidad: "Medicina Familiar",
    rol: "Líder de Equipo",
    telefono: "3101234567",
    email: "ana.lopez@weandatasas.com",
    estado: "Activo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "miembro-002",
    nombre: "Carlos Rodríguez",
    documento: "1030405060",
    tipoDocumento: "CC",
    profesion: "Enfermero",
    rol: "Enfermero",
    telefono: "3202345678",
    email: "carlos.rodriguez@weandatasas.com",
    estado: "Activo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "miembro-003",
    nombre: "Patricia Gómez",
    documento: "1040506070",
    tipoDocumento: "CC",
    profesion: "Trabajador Social",
    rol: "Trabajador Social",
    telefono: "3303456789",
    email: "patricia.gomez@weandatasas.com",
    estado: "Activo",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  // Más miembros...
]

// Datos de ejemplo para rutas
const rutas: Ruta[] = [
  {
    id: "ruta-001",
    nombre: "Ruta Norte 1",
    descripcion: "Ruta principal para la zona norte de Medellín",
    zonaGeografica: "Norte",
    municipios: ["Medellín"],
    barrios: ["Popular", "Santa Cruz", "Manrique"],
    puntoInicio: "Estación Acevedo",
    puntoFin: "Estación Universidad",
    distanciaEstimada: 12.5,
    tiempoEstimado: 45,
    equiposAsignados: ["ecis-001"],
    estado: "Activa",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  {
    id: "ruta-002",
    nombre: "Ruta Sur 1",
    descripcion: "Ruta principal para la zona sur de Medellín",
    zonaGeografica: "Sur",
    municipios: ["Envigado", "Itagüí"],
    barrios: ["El Poblado", "Envigado Centro", "Itagüí Centro"],
    puntoInicio: "Estación Poblado",
    puntoFin: "Terminal Sur",
    distanciaEstimada: 15.2,
    tiempoEstimado: 60,
    equiposAsignados: ["ecis-002"],
    estado: "Activa",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  // Más rutas...
]

// Datos de ejemplo para visitas
const visitas: Visita[] = [
  {
    id: "visita-001",
    codigoVisita: "V-2023-001",
    afiliadoId: "afiliado-001",
    codigoFamilia: "FAM-001",
    equipoECISId: "ecis-001",
    rutaId: "ruta-001",
    fechaProgramada: new Date("2023-05-15"),
    horaProgramadaInicio: "09:00",
    horaProgramadaFin: "10:00",
    duracionEstimada: 60,
    tipoVisita: "Primera visita",
    prioridad: "Alta",
    estado: "Programada",
    direccionVisita: "Calle 45 #23-12",
    barrioVeredaCorregimiento: "Popular",
    municipio: "Medellín",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  // Más visitas...
]

// Datos de ejemplo para agendas
const agendas: Agenda[] = [
  {
    id: "agenda-001",
    equipoECISId: "ecis-001",
    fecha: new Date("2023-05-15"),
    visitasAsignadas: ["visita-001"],
    estado: "Planificada",
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "admin",
    updatedBy: "admin",
  },
  // Más agendas...
]

// Funciones para obtener datos
export const getEquiposECIS = () => {
  return equiposECIS
}

export function getEquipoECISById(id: string) {
  const equipos = getEquiposECIS()
  return equipos.find((equipo) => equipo.id === id)
}

export function getMiembrosEquipo() {
  return [
    {
      id: "miembro1",
      nombre: "Ana María López",
      rol: "Médico",
      especialidad: "Medicina Familiar",
      equipoId: "equipo1",
    },
    {
      id: "miembro2",
      nombre: "Carlos Rodríguez",
      rol: "Enfermero",
      especialidad: "Enfermería Comunitaria",
      equipoId: "equipo1",
    },
    {
      id: "miembro3",
      nombre: "Luisa Fernández",
      rol: "Trabajador Social",
      especialidad: "Trabajo Social Comunitario",
      equipoId: "equipo2",
    },
    {
      id: "miembro4",
      nombre: "Juan Pérez",
      rol: "Psicólogo",
      especialidad: "Psicología Comunitaria",
      equipoId: "equipo2",
    },
  ]
}

export function getMiembrosEquipoByIds(ids: string[]) {
  const miembros = getMiembrosEquipo()
  return miembros.filter((miembro) => ids.includes(miembro.id))
}

export const getMiembroEquipoById = (id: string) => {
  return miembrosEquipo.find((miembro) => miembro.id === id)
}

// export const getMiembrosEquipoByIds = (ids: string[]) => {
//   return miembrosEquipo.filter((miembro) => ids.includes(miembro.id))
// }

export const getRutas = () => {
  return rutas
}

export const getRutaById = (id: string) => {
  return rutas.find((ruta) => ruta.id === id)
}

export const getRutasByEquipoId = (equipoId: string) => {
  return rutas.filter((ruta) => ruta.equiposAsignados.includes(equipoId))
}

export const getVisitas = () => {
  return visitas
}

export const getVisitaById = (id: string) => {
  return visitas.find((visita) => visita.id === id)
}

export const getVisitasByEquipoId = (equipoId: string) => {
  return visitas.filter((visita) => visita.equipoECISId === equipoId)
}

export const getVisitasByRutaId = (rutaId: string) => {
  return visitas.filter((visita) => visita.rutaId === rutaId)
}

export const getVisitasByFecha = (fecha: Date) => {
  return visitas.filter(
    (visita) =>
      visita.fechaProgramada.getFullYear() === fecha.getFullYear() &&
      visita.fechaProgramada.getMonth() === fecha.getMonth() &&
      visita.fechaProgramada.getDate() === fecha.getDate(),
  )
}

export const getAgendas = () => {
  return agendas
}

export const getAgendaById = (id: string) => {
  return agendas.find((agenda) => agenda.id === id)
}

export const getAgendasByEquipoId = (equipoId: string) => {
  return agendas.filter((agenda) => agenda.equipoECISId === equipoId)
}

export const getAgendasByFecha = (fecha: Date) => {
  return agendas.filter(
    (agenda) =>
      agenda.fecha.getFullYear() === fecha.getFullYear() &&
      agenda.fecha.getMonth() === fecha.getMonth() &&
      agenda.fecha.getDate() === fecha.getDate(),
  )
}

// Función para calcular la disponibilidad de un equipo en una fecha específica
export const calcularDisponibilidadEquipo = (equipoId: string, fecha: Date) => {
  const equipo = getEquipoECISById(equipoId)
  if (!equipo) return 0

  const diaSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][fecha.getDay()]

  // Verificar si el equipo trabaja ese día de la semana
  if (!equipo.diasDisponibles.includes(diaSemana)) {
    return 0
  }

  // Obtener las visitas ya programadas para ese equipo en esa fecha
  const visitasProgramadas = getVisitasByEquipoId(equipoId).filter(
    (visita) =>
      visita.fechaProgramada.getFullYear() === fecha.getFullYear() &&
      visita.fechaProgramada.getMonth() === fecha.getMonth() &&
      visita.fechaProgramada.getDate() === fecha.getDate(),
  )

  // Calcular la disponibilidad restante
  return equipo.capacidadDiaria - visitasProgramadas.length
}

// Función para obtener las franjas horarias disponibles para un equipo en una fecha
export const obtenerFranjasHorariasDisponibles = (equipoId: string, fecha: Date) => {
  const equipo = getEquipoECISById(equipoId)
  if (!equipo) return []

  const diaSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][fecha.getDay()]

  // Verificar si el equipo trabaja ese día de la semana
  if (!equipo.diasDisponibles.includes(diaSemana)) {
    return []
  }

  // Obtener las visitas ya programadas para ese equipo en esa fecha
  const visitasProgramadas = getVisitasByEquipoId(equipoId).filter(
    (visita) =>
      visita.fechaProgramada.getFullYear() === fecha.getFullYear() &&
      visita.fechaProgramada.getMonth() === fecha.getMonth() &&
      visita.fechaProgramada.getDate() === fecha.getDate(),
  )

  // Convertir horas de inicio y fin a minutos para facilitar cálculos
  const horaInicioMinutos =
    Number.parseInt(equipo.horaInicioJornada.split(":")[0]) * 60 +
    Number.parseInt(equipo.horaInicioJornada.split(":")[1])
  const horaFinMinutos =
    Number.parseInt(equipo.horaFinJornada.split(":")[0]) * 60 + Number.parseInt(equipo.horaFinJornada.split(":")[1])

  // Crear franjas de 1 hora (60 minutos)
  const franjas = []
  for (let i = horaInicioMinutos; i < horaFinMinutos; i += 60) {
    const horaInicio = `${Math.floor(i / 60)
      .toString()
      .padStart(2, "0")}:${(i % 60).toString().padStart(2, "0")}`
    const horaFin = `${Math.floor((i + 60) / 60)
      .toString()
      .padStart(2, "0")}:${((i + 60) % 60).toString().padStart(2, "0")}`

    // Verificar si la franja está ocupada
    const ocupada = visitasProgramadas.some((visita) => {
      const inicioVisitaMinutos =
        Number.parseInt(visita.horaProgramadaInicio.split(":")[0]) * 60 +
        Number.parseInt(visita.horaProgramadaInicio.split(":")[1])
      const finVisitaMinutos =
        Number.parseInt(visita.horaProgramadaFin.split(":")[0]) * 60 +
        Number.parseInt(visita.horaProgramadaFin.split(":")[1])

      // Hay solapamiento si:
      // - El inicio de la franja está dentro de la visita
      // - El fin de la franja está dentro de la visita
      // - La franja contiene completamente a la visita
      return (
        (i >= inicioVisitaMinutos && i < finVisitaMinutos) ||
        (i + 60 > inicioVisitaMinutos && i + 60 <= finVisitaMinutos) ||
        (i <= inicioVisitaMinutos && i + 60 >= finVisitaMinutos)
      )
    })

    if (!ocupada) {
      franjas.push({ horaInicio, horaFin, disponible: true })
    }
  }

  return franjas
}

// Función para asignar una visita a un equipo
export const asignarVisita = (
  afiliadoId: string,
  codigoFamilia: string,
  equipoECISId: string,
  rutaId: string,
  fechaProgramada: Date,
  horaProgramadaInicio: string,
  horaProgramadaFin: string,
  tipoVisita: string,
  prioridad: string,
  direccionVisita: string,
  barrioVeredaCorregimiento: string,
  municipio: string,
  observaciones?: string,
) => {
  // Verificar disponibilidad
  const disponibilidad = calcularDisponibilidadEquipo(equipoECISId, fechaProgramada)
  if (disponibilidad <= 0) {
    throw new Error("El equipo no tiene disponibilidad en la fecha seleccionada")
  }

  // Verificar que la franja horaria esté disponible
  const franjasDisponibles = obtenerFranjasHorariasDisponibles(equipoECISId, fechaProgramada)
  const franjaSeleccionada = franjasDisponibles.find(
    (franja) => franja.horaInicio === horaProgramadaInicio && franja.horaFin === horaProgramadaFin,
  )

  if (!franjaSeleccionada) {
    throw new Error("La franja horaria seleccionada no está disponible")
  }

  // Crear la nueva visita
  const nuevaVisita: Visita = {
    id: `visita-${Date.now()}`,
    codigoVisita: `V-${Date.now()}`,
    afiliadoId,
    codigoFamilia,
    equipoECISId,
    rutaId,
    fechaProgramada,
    horaProgramadaInicio,
    horaProgramadaFin,
    duracionEstimada: 60, // Por defecto 1 hora
    tipoVisita,
    prioridad,
    estado: "Programada",
    direccionVisita,
    barrioVeredaCorregimiento,
    municipio,
    observaciones,
    createdAt: new Date(),
    updatedAt: new Date(),
    createdBy: "sistema",
    updatedBy: "sistema",
  }

  // Agregar la visita a la lista de visitas
  visitas.push(nuevaVisita)

  // Buscar si ya existe una agenda para ese equipo y fecha
  let agenda = agendas.find(
    (a) =>
      a.equipoECISId === equipoECISId &&
      a.fecha.getFullYear() === fechaProgramada.getFullYear() &&
      a.fecha.getMonth() === fechaProgramada.getMonth() &&
      a.fecha.getDate() === fechaProgramada.getDate(),
  )

  // Si no existe la agenda, crearla
  if (!agenda) {
    agenda = {
      id: `agenda-${Date.now()}`,
      equipoECISId,
      fecha: fechaProgramada,
      visitasAsignadas: [],
      estado: "Planificada",
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: "sistema",
      updatedBy: "sistema",
    }
    agendas.push(agenda)
  }

  // Agregar la visita a la agenda
  agenda.visitasAsignadas.push(nuevaVisita.id)
  agenda.updatedAt = new Date()

  return nuevaVisita
}

// Función para obtener afiliados priorizados
export const getAfiliadosPriorizados = () => {
  // Simulación de datos
  return [
    {
      id: "afiliado-001",
      primerNombre: "Juan",
      primerApellido: "Pérez",
      tipoDocumento: "CC",
      numeroDocumento: "1020304050",
      codigoFamilia: "FAM-001",
      direccionResidencia: "Calle 45 #23-12",
      barrioVeredaCorregimiento: "Popular",
      municipio: "Medellín",
      prioridad: "Alta",
      nivelRiesgo: "Alto",
    },
    {
      id: "afiliado-002",
      primerNombre: "María",
      primerApellido: "González",
      tipoDocumento: "CC",
      numeroDocumento: "1030405060",
      codigoFamilia: "FAM-002",
      direccionResidencia: "Carrera 30 #15-45",
      barrioVeredaCorregimiento: "El Poblado",
      municipio: "Medellín",
      prioridad: "Media",
      nivelRiesgo: "Medio",
    },
    {
      id: "afiliado-003",
      primerNombre: "Carlos",
      primerApellido: "Rodríguez",
      tipoDocumento: "CC",
      numeroDocumento: "1040506070",
      codigoFamilia: "FAM-003",
      direccionResidencia: "Avenida 33 #50-20",
      barrioVeredaCorregimiento: "Laureles",
      municipio: "Medellín",
      prioridad: "Baja",
      nivelRiesgo: "Bajo",
    },
  ]
}
