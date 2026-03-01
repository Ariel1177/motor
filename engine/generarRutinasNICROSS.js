/**
 * GENERADOR DE RUTINAS NICROSS - VERSIÓN 2.0
 * 
 * Motor inteligente que implementa la filosofía completa NICROSS:
 * - Límites innegociables (8 ejercicios, 22 series, 60-65 min)
 * - Clasificación automática por niveles N1-N4
 * - Distribución por zonas de intensidad
 * - Estructura de bloques: activación + principal + complementario + [metabólico] + [core]
 * - Control de seguridad (lesiones, embarazo, contraindicaciones)
 * - Progresión real y métodos apropiados
 */

import generarMotorNICROSS from "./motorNICROSS.js"

/**
 * Función principal exportada
 * Mantiene compatibilidad con código anterior pero usa motor inteligente
 */
export function generarRutinaNICROSS(usuario, baseEjercicios) {

  // Usar nuevo motor inteligente de NICROSS
  return generarMotorNICROSS(usuario, baseEjercicios)
}

/**
 * Exporta también el motor directamente para uso avanzado
 */
export { default as motorNICROSS } from "./motorNICROSS.js"