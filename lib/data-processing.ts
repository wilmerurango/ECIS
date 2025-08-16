// Funciones para procesamiento de datos

import type { Afiliado } from "./schema"
import { validarAfiliado, type ErrorValidacion } from "./data-validation"

// Interfaz para resultados de importación
export interface ResultadoImportacion {
  totalRegistros: number
  registrosNuevos: number
  registrosActualizados: number
  registrosError: number
  errores: {
    fila: number
    errores: ErrorValidacion[]
  }[]
}

// Función para calcular la edad en años y meses
export function calcularEdad(fechaNacimiento: Date): { años: number; meses: number } {
  const hoy = new Date()
  let años = hoy.getFullYear() - fechaNacimiento.getFullYear()
  let meses = hoy.getMonth() - fechaNacimiento.getMonth()

  if (meses < 0 || (meses === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
    años--
    meses += 12
  }

  return { años, meses }
}

// Función para determinar el ciclo de vida según la edad
export function determinarCicloVida(edad: number): string {
  if (edad < 1) {
    return "Primera infancia"
  } else if (edad < 6) {
    return "Infancia"
  } else if (edad < 12) {
    return "Niñez"
  } else if (edad < 18) {
    return "Adolescencia"
  } else if (edad < 27) {
    return "Juventud"
  } else if (edad < 60) {
    return "Adultez"
  } else {
    return "Vejez"
  }
}

// Función para procesar datos de importación
export function procesarDatosImportacion(datos: any[], mapeoColumnas: Record<string, string>): ResultadoImportacion {
  const resultado: ResultadoImportacion = {
    totalRegistros: datos.length,
    registrosNuevos: 0,
    registrosActualizados: 0,
    registrosError: 0,
    errores: [],
  }

  // Procesar cada fila de datos
  datos.forEach((fila, indice) => {
    // Mapear columnas según la configuración
    const afiliadoData: Partial<Afiliado> = {}

    for (const [campoDestino, campoOrigen] of Object.entries(mapeoColumnas)) {
      if (fila[campoOrigen] !== undefined) {
        // @ts-ignore - Asignación dinámica
        afiliadoData[campoDestino] = fila[campoOrigen]
      }
    }

    // Procesar fechas
    if (afiliadoData.fechaNacimiento && typeof afiliadoData.fechaNacimiento === "string") {
      afiliadoData.fechaNacimiento = new Date(afiliadoData.fechaNacimiento)
    }

    if (afiliadoData.fechaAfiliacion && typeof afiliadoData.fechaAfiliacion === "string") {
      afiliadoData.fechaAfiliacion = new Date(afiliadoData.fechaAfiliacion)
    }

    // Calcular campos derivados
    if (afiliadoData.fechaNacimiento) {
      const { años, meses } = calcularEdad(afiliadoData.fechaNacimiento)
      afiliadoData.edadAnios = años
      afiliadoData.edadMeses = meses
      afiliadoData.cicloVida = determinarCicloVida(años)
    }

    // Validar datos
    const erroresValidacion = validarAfiliado(afiliadoData)

    if (erroresValidacion.length > 0) {
      resultado.registrosError++
      resultado.errores.push({
        fila: indice + 1,
        errores: erroresValidacion,
      })
    } else {
      // Aquí se determinaría si es un registro nuevo o una actualización
      // basado en la existencia del número de documento en la base de datos
      const esNuevo = true // Esto sería determinado por una consulta a la BD

      if (esNuevo) {
        resultado.registrosNuevos++
      } else {
        resultado.registrosActualizados++
      }
    }
  })

  return resultado
}

// Función para generar estadísticas de afiliados
export function generarEstadisticasAfiliados(afiliados: Afiliado[]) {
  return {
    total: afiliados.length,
    porSexo: {
      masculino: afiliados.filter((a) => a.sexo === "M").length,
      femenino: afiliados.filter((a) => a.sexo === "F").length,
      otro: afiliados.filter((a) => a.sexo !== "M" && a.sexo !== "F").length,
    },
    porCicloVida: {
      primeraInfancia: afiliados.filter((a) => a.cicloVida === "Primera infancia").length,
      infancia: afiliados.filter((a) => a.cicloVida === "Infancia").length,
      niñez: afiliados.filter((a) => a.cicloVida === "Niñez").length,
      adolescencia: afiliados.filter((a) => a.cicloVida === "Adolescencia").length,
      juventud: afiliados.filter((a) => a.cicloVida === "Juventud").length,
      adultez: afiliados.filter((a) => a.cicloVida === "Adultez").length,
      vejez: afiliados.filter((a) => a.cicloVida === "Vejez").length,
    },
    porTipoAfiliado: {
      cotizante: afiliados.filter((a) => a.tipoAfiliado === "Cotizante").length,
      beneficiario: afiliados.filter((a) => a.tipoAfiliado === "Beneficiario").length,
    },
    porEstadoAfiliacion: {
      activo: afiliados.filter((a) => a.estadoAfiliacion === "Activo").length,
      suspendido: afiliados.filter((a) => a.estadoAfiliacion === "Suspendido").length,
      retirado: afiliados.filter((a) => a.estadoAfiliacion === "Retirado").length,
    },
    conDiscapacidad: afiliados.filter((a) => a.discapacidad).length,
    gestantes: afiliados.filter((a) => a.gestante).length,
  }
}
