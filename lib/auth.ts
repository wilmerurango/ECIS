// Funciones de autenticación y autorización

import type { Usuario, Rol } from "./schema"

// Tipos de permisos disponibles en el sistema
export enum Permiso {
  LECTURA_DATOS = "lectura_datos",
  ESCRITURA_DATOS = "escritura_datos",
  ELIMINACION_DATOS = "eliminacion_datos",
  IMPORTACION_DATOS = "importacion_datos",
  EXPORTACION_DATOS = "exportacion_datos",
  GESTION_USUARIOS = "gestion_usuarios",
  GESTION_ROLES = "gestion_roles",
  AUDITORIA = "auditoria",
  REPORTES = "reportes",
  CONFIGURACION_SISTEMA = "configuracion_sistema",
}

// Roles predefinidos con sus permisos
export const ROLES_PREDEFINIDOS: Record<string, Permiso[]> = {
  Administrador: Object.values(Permiso),
  Supervisor: [
    Permiso.LECTURA_DATOS,
    Permiso.ESCRITURA_DATOS,
    Permiso.IMPORTACION_DATOS,
    Permiso.EXPORTACION_DATOS,
    Permiso.AUDITORIA,
    Permiso.REPORTES,
  ],
  Analista: [Permiso.LECTURA_DATOS, Permiso.ESCRITURA_DATOS, Permiso.EXPORTACION_DATOS, Permiso.REPORTES],
  Auditor: [Permiso.LECTURA_DATOS, Permiso.AUDITORIA, Permiso.REPORTES],
  Consulta: [Permiso.LECTURA_DATOS, Permiso.REPORTES],
}

// Función para verificar si un usuario tiene un permiso específico
export function tienePermiso(usuario: Usuario, permiso: Permiso, roles: Rol[]): boolean {
  // Buscar el rol del usuario
  const rolUsuario = roles.find((rol) => rol.nombre === usuario.rol)

  if (!rolUsuario) {
    return false
  }

  // Verificar si el rol tiene el permiso solicitado
  return rolUsuario.permisos.includes(permiso)
}

// Función para registrar actividad de auditoría
export function registrarAuditoria(
  accion: string,
  usuario: string,
  modulo: string,
  detalles: string,
  ipAddress: string,
  entidadId?: string,
  entidadTipo?: string,
  datosAnteriores?: any,
  datosNuevos?: any,
): void {
  // Esta función sería implementada para guardar en la base de datos
  console.log(`Auditoría: ${accion} por ${usuario} en ${modulo} - ${detalles}`)
}

// Función para validar contraseña segura
export function esContraseñaSegura(password: string): boolean {
  // Mínimo 8 caracteres, al menos una letra mayúscula, una minúscula, un número y un carácter especial
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  return regex.test(password)
}

// Función para generar token de sesión
export function generarToken(usuario: Usuario): string {
  // Esta función sería implementada con JWT u otra tecnología de tokens
  return `token-${usuario.id}-${Date.now()}`
}
