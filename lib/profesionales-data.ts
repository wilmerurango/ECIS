// Tipos para los profesionales
export interface Profesional {
  id: string
  nombreCompleto: string
  nombre: string
  apellido: string
  documento: string
  especialidad: string
  equipoECIS: string
  email: string
  telefono: string
  disponibilidad: string[]
  horaInicio: string
  horaFin: string
  estado: string
}

// Datos de ejemplo para profesionales
const mockProfesionales: Profesional[] = [
  {
    id: "prof-001",
    nombreCompleto: "Ana María Rodríguez",
    nombre: "Ana María",
    apellido: "Rodríguez",
    documento: "1234567890",
    especialidad: "Médico",
    equipoECIS: "ecis-001",
    email: "ana.rodriguez@ejemplo.com",
    telefono: "3001234567",
    disponibilidad: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    horaInicio: "08:00",
    horaFin: "17:00",
    estado: "Activo",
  },
  {
    id: "prof-002",
    nombreCompleto: "Carlos Gómez",
    nombre: "Carlos",
    apellido: "Gómez",
    documento: "0987654321",
    especialidad: "Enfermero",
    equipoECIS: "ecis-001",
    email: "carlos.gomez@ejemplo.com",
    telefono: "3009876543",
    disponibilidad: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    horaInicio: "07:00",
    horaFin: "16:00",
    estado: "Activo",
  },
  {
    id: "prof-003",
    nombreCompleto: "Laura Martínez",
    nombre: "Laura",
    apellido: "Martínez",
    documento: "5678901234",
    especialidad: "Psicólogo",
    equipoECIS: "ecis-002",
    email: "laura.martinez@ejemplo.com",
    telefono: "3005678901",
    disponibilidad: ["Lunes", "Miércoles", "Viernes"],
    horaInicio: "09:00",
    horaFin: "18:00",
    estado: "Activo",
  },
  {
    id: "prof-004",
    nombreCompleto: "Javier Pérez",
    nombre: "Javier",
    apellido: "Pérez",
    documento: "4321098765",
    especialidad: "Trabajador Social",
    equipoECIS: "ecis-002",
    email: "javier.perez@ejemplo.com",
    telefono: "3004321098",
    disponibilidad: ["Martes", "Jueves", "Sábado"],
    horaInicio: "08:00",
    horaFin: "17:00",
    estado: "Licencia",
  },
  {
    id: "prof-005",
    nombreCompleto: "Sofía López",
    nombre: "Sofía",
    apellido: "López",
    documento: "9012345678",
    especialidad: "Nutricionista",
    equipoECIS: "ecis-003",
    email: "sofia.lopez@ejemplo.com",
    telefono: "3009012345",
    disponibilidad: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    horaInicio: "07:30",
    horaFin: "16:30",
    estado: "Activo",
  },
]

// Función para obtener todos los profesionales
export function getProfesionales(): Profesional[] {
  return mockProfesionales
}

// Función para obtener un profesional por ID
export function getProfesionalById(id: string): Profesional | undefined {
  return mockProfesionales.find((profesional) => profesional.id === id)
}

// Función para obtener profesionales por equipo ECIS
export function getProfesionalesByEquipo(equipoId: string): Profesional[] {
  return mockProfesionales.filter((profesional) => profesional.equipoECIS === equipoId)
}

// Función para obtener profesionales por especialidad
export function getProfesionalesByEspecialidad(especialidad: string): Profesional[] {
  return mockProfesionales.filter((profesional) => profesional.especialidad === especialidad)
}
