// Funciones de validación de datos

import type { Afiliado } from "./schema"

// Interfaz para errores de validación
export interface ErrorValidacion {
  campo: string
  mensaje: string
  tipo: "error" | "advertencia"
}

// Función para validar un afiliado
export function validarAfiliado(afiliado: Partial<Afiliado>): ErrorValidacion[] {
  const errores: ErrorValidacion[] = []

  // Validar campos obligatorios
  if (!afiliado.primerNombre || afiliado.primerNombre.trim() === "") {
    errores.push({
      campo: "primerNombre",
      mensaje: "El primer nombre es obligatorio",
      tipo: "error",
    })
  }

  if (!afiliado.primerApellido || afiliado.primerApellido.trim() === "") {
    errores.push({
      campo: "primerApellido",
      mensaje: "El primer apellido es obligatorio",
      tipo: "error",
    })
  }

  if (!afiliado.tipoDocumento || afiliado.tipoDocumento.trim() === "") {
    errores.push({
      campo: "tipoDocumento",
      mensaje: "El tipo de documento es obligatorio",
      tipo: "error",
    })
  }

  if (!afiliado.numeroDocumento || afiliado.numeroDocumento.trim() === "") {
    errores.push({
      campo: "numeroDocumento",
      mensaje: "El número de documento es obligatorio",
      tipo: "error",
    })
  }

  // Validar formato de correo electrónico
  if (afiliado.correo) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(afiliado.correo)) {
      errores.push({
        campo: "correo",
        mensaje: "El formato del correo electrónico es inválido",
        tipo: "error",
      })
    }
  }

  if (afiliado.correo2) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(afiliado.correo2)) {
      errores.push({
        campo: "correo2",
        mensaje: "El formato del correo electrónico alternativo es inválido",
        tipo: "advertencia",
      })
    }
  }

  // Validar formato de número de celular
  if (afiliado.celular) {
    const celularRegex = /^[0-9]{10}$/
    if (!celularRegex.test(afiliado.celular)) {
      errores.push({
        campo: "celular",
        mensaje: "El número de celular debe tener 10 dígitos",
        tipo: "error",
      })
    }
  }

  if (afiliado.celular2) {
    const celularRegex = /^[0-9]{10}$/
    if (!celularRegex.test(afiliado.celular2)) {
      errores.push({
        campo: "celular2",
        mensaje: "El número de celular alternativo debe tener 10 dígitos",
        tipo: "advertencia",
      })
    }
  }

  // Validar fechas
  if (afiliado.fechaNacimiento) {
    const fechaNacimiento = new Date(afiliado.fechaNacimiento)
    const hoy = new Date()

    if (fechaNacimiento > hoy) {
      errores.push({
        campo: "fechaNacimiento",
        mensaje: "La fecha de nacimiento no puede ser futura",
        tipo: "error",
      })
    }
  }

  if (afiliado.fechaAfiliacion) {
    const fechaAfiliacion = new Date(afiliado.fechaAfiliacion)
    const hoy = new Date()

    if (fechaAfiliacion > hoy) {
      errores.push({
        campo: "fechaAfiliacion",
        mensaje: "La fecha de afiliación no puede ser futura",
        tipo: "error",
      })
    }
  }

  // Validar relaciones entre campos
  if (afiliado.tipoAfiliado === "Beneficiario" && !afiliado.documentoCotizante) {
    errores.push({
      campo: "documentoCotizante",
      mensaje: "Para beneficiarios, el documento del cotizante es obligatorio",
      tipo: "error",
    })
  }

  return errores
}

// Función para validar un archivo de importación
export function validarArchivoImportacion(nombreArchivo: string, contenido: any[]): ErrorValidacion[] {
  const errores: ErrorValidacion[] = []

  // Validar extensión del archivo
  const extension = nombreArchivo.split(".").pop()?.toLowerCase()
  if (extension !== "xlsx" && extension !== "xls" && extension !== "csv") {
    errores.push({
      campo: "archivo",
      mensaje: "El formato del archivo debe ser Excel (.xlsx, .xls) o CSV (.csv)",
      tipo: "error",
    })
  }

  // Validar que el archivo tenga contenido
  if (!contenido || contenido.length === 0) {
    errores.push({
      campo: "contenido",
      mensaje: "El archivo está vacío",
      tipo: "error",
    })
    return errores
  }

  // Validar que el archivo tenga las columnas requeridas
  const columnas = Object.keys(contenido[0])
  const columnasRequeridas = ["primerNombre", "primerApellido", "tipoDocumento", "numeroDocumento"]

  for (const columnaRequerida of columnasRequeridas) {
    if (!columnas.some((col) => col.toLowerCase().includes(columnaRequerida.toLowerCase()))) {
      errores.push({
        campo: "columnas",
        mensaje: `Falta la columna requerida: ${columnaRequerida}`,
        tipo: "error",
      })
    }
  }

  return errores
}
