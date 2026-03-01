/**
 * CAMBIOS RÁPIDOS - 30 SEGUNDOS
 * 
 * Configuraciones simples sin tocar código complejo
 */

// ============================================
// 1. CAMBIAR LÍMITES NICROSS
// ============================================

/**
 * Archivo: config/configNICROSS.js
 * 
 * ANTES:
 * export const CONFIG_NICROSS = {
 *   limites: {
 *     ejerciciosPorSesion: 8,      ← Cambiar aquí
 *     seriesRealesMaximo: 22,      ← Cambiar aquí
 *     duracion: { min: 60, max: 65 } ← Cambiar aquí
 *   }
 * }
 * 
 * CAMBIO: Máximo 10 ejercicios y 25 series
 * DESPUÉS:
 * exerciciosPorSesion: 10,
 * seriesRealesMaximo: 25,
 * 
 * EFECTO INMEDIATO:
 * ✅ Todas las rutinas generadas respetarán nuevos límites
 * ✅ Validación ajustada automáticamente
 */

// ============================================
// 2. CAMBIAR DURACIÓN DE BLOQUES
// ============================================

/**
 * Archivo: config/configNICROSS.js
 * 
 * Buscar: CONFIG_NICROSS.bloqueSesion
 * 
 * ACTUAL:
 * activacion: { duracion: 10, proposito: "..." },
 * principal: { duracion: 35, proposito: "..." },
 * complementario: { duracion: 15, proposito: "..." },
 * 
 * CAMBIO: Activación más larga (15 min)
 * DESPUÉS:
 * activacion: { duracion: 15, proposito: "..." },
 * 
 * EFECTO:
 * ✅ Motor planifica sesiones con nueva duración
 * ✅ Duraciones estimadas se recalculan
 */

// ============================================
// 3. CAMBIAR INTENSIDAD MÁXIMA DE UN NIVEL
// ============================================

/**
 * Archivo: models/nivelesNICROSS.js
 * 
 * ACTUAL (N1):
 * limites: {
 *   intensidadMax: "60% 1RM",  ← Cambiar aquí
 * }
 * 
 * CAMBIO: N1 puede hacer hasta 70%
 * DESPUÉS:
 * intensidadMax: "70% 1RM",
 * 
 * EFECTO:
 * ✅ Ejercicios para N1 pueden tener mayor intensidad
 * ✅ Rutinas generadas serán más desafiantes
 */

// ============================================
// 4. EXCLUIR UN MÉTODO DE ENTRENAMIENTO
// ============================================

/**
 * Archivo: models/nivelesNICROSS.js
 * 
 * ACTUAL (N1):
 * metodosPermitidos: ["fuerza_basica", "hipertrofia_progresiva"]
 * 
 * CAMBIO: Solo fuerza básica para N1
 * DESPUÉS:
 * metodosPermitidos: ["fuerza_basica"]
 * 
 * EFECTO:
 * ✅ Motor nunca usará hipertrofia_progresiva para N1
 * ✅ Rutinas más conservadoras
 */

// ============================================
// 5. AGREGAR EJERCICIO RÁPIDO
// ============================================

/**
 * Archivo: data/BaseEjerciciosNICROSS.json
 * 
 * ESTRUCTURA (copia esto):
 * {
 *   "id": "nombreEjercicio",
 *   "nombre": "Nombre Visible",
 *   "grupo": "grupo_muscular",
 *   "objetivo": ["hipertrofia", "fuerza"],
 *   "nivel": ["N1", "N2", "N3"],
 *   "programacion": {
 *     "series": 3,
 *     "repeticiones": { "min": 8, "max": 12 },
 *     "intensidad": 70,
 *     "velocidad": "controlada",
 *     "tempoEjecucion": "2-1-2",
 *     "descanso": 90
 *   },
 *   "zonaEnergetica": "media",
 *   "demandaSNC": 6,
 *   "metodosCompatibles": ["hipertrofia_progresiva"],
 *   "contraindicaciones": [],
 *   "embarazoSeguro": true,
 *   "notas": "Descripción..."
 * }
 * 
 * PASOS:
 * 1. Copia una entrada existente (ej: press_banca_barra)
 * 2. Reemplaza id, nombre, valores
 * 3. Guarda JSON (¡VÁLIDO!)
 * 4. Nuevo ejercicio disponible inmediatamente
 * 
 * EFECTO:
 * ✅ Motor puede seleccionar el nuevo ejercicio
 * ✅ Rutinas pueden incluirlo según nivel/objetivo
 */

// ============================================
// 6. CAMBIAR DEMANDA SNC DE UN EJERCICIO
// ============================================

/**
 * Archivo: data/BaseEjerciciosNICROSS.json
 * 
 * Busca: "press_banca_barra"
 * 
 * ACTUAL:
 * "demandaSNC": 7
 * 
 * CAMBIO: Aumentar a 8 (más exigente)
 * DESPUÉS:
 * "demandaSNC": 8
 * 
 * EFECTO:
 * ✅ Motor lo considera más exigente
 * ✅ Menos probable que lo combine con otros pesados
 */

// ============================================
// 7. CAMBIAR CONTRAINDICACIONES
// ============================================

/**
 * Archivo: data/BaseEjerciciosNICROSS.json
 * 
 * Busca: "sentadilla_barra_atras"
 * 
 * ACTUAL:
 * "contraindicaciones": ["rodilla", "espalda"]
 * 
 * CAMBIO: Solo rodilla (espalda es segura)
 * DESPUÉS:
 * "contraindicaciones": ["rodilla"]
 * 
 * EFECTO:
 * ✅ Usuarios con lesión de espalda pueden hacer no incluye
 * ✅ Usuarios con lesión de rodilla aún la excluye
 */

// ============================================
// 8. CAMBIAR ZONA ENERGÉTICA
// ============================================

/**
 * Archivo: data/BaseEjerciciosNICROSS.json
 * 
 * Busca: "goblet_squat"
 * 
 * ACTUAL:
 * "zonaEnergetica": "media-baja"
 * 
 * CAMBIO: Hacerlo más ligero
 * DESPUÉS:
 * "zonaEnergetica": "baja"
 * 
 * EFECTO:
 * ✅ Motor lo considera más accesible
 * ✅ Puede ser activación o complementario (no principal)
 */

// ============================================
// 9. CAMBIAR NIVEL MÍNIMO REQUERIDO
// ============================================

/**
 * Archivo: data/BaseEjerciciosNICROSS.json
 * 
 * Busca: "dominadas"
 * 
 * ACTUAL:
 * "nivel": ["N2", "N3", "N4"]
 * 
 * CAMBIO: Permitir N1 también (aunque más fácil)
 * DESPUÉS:
 * "nivel": ["N1", "N2", "N3", "N4"]
 * 
 * EFECTO:
 * ✅ Motor puede generar dominadas asistidas para N1
 * ✅ Más opciones disponibles
 */

// ============================================
// 10. CAMBIAR SEGURIDAD EN EMBARAZO
// ============================================

/**
 * Archivo: data/BaseEjerciciosNICROSS.json
 * 
 * Busca: "plancha"
 * 
 * ACTUAL:
 * "embarazoSeguro": true
 * 
 * CAMBIO: No permitir en embarazo (si prefieres ser conservador)
 * DESPUÉS:
 * "embarazoSeguro": false
 * 
 * EFECTO:
 * ✅ Motor excluye automáticamente para embarazo
 * ✅ Rutinas más conservadoras
 */

// ============================================
// 11. CAMBIAR TEXTO EN UI
// ============================================

/**
 * Archivo: index.html
 * 
 * Busca: "Generar mi Rutina" (el botón)
 * 
 * ACTUAL:
 * <button ... > Generar mi Rutina </button>
 * 
 * CAMBIO: Cambiar texto
 * DESPUÉS:
 * <button ... > CREAR RUTINA PERSONALIZADA </button>
 * 
 * EFECTO:
 * ✅ Texto del botón cambia inmediatamente
 * ✅ No afecta funcionalidad
 */

// ============================================
// 12. CAMBIAR COLORES DEL BLOQUE
// ============================================

/**
 * Archivo: index.html
 * 
 * Busca: .bloque-activacion (o similar)
 * 
 * ACTUAL:
 * background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
 * 
 * CAMBIO: Colores diferentes
 * DESPUÉS:
 * background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
 * 
 * EFECTO:
 * ✅ UI con nuevos colores
 * ✅ Cada bloque puede tener color diferente
 */

// ============================================
// 13. CAMBIAR VALORES POR DEFECTO EN FORM
// ============================================

/**
 * Archivo: index.html
 * 
 * Busca: function resetearForm()
 * 
 * ACTUAL:
 * document.getElementById("nivel").value = "N3"
 * 
 * CAMBIO: Default es N1
 * DESPUÉS:
 * document.getElementById("nivel").value = "N1"
 * 
 * EFECTO:
 * ✅ Próxima vez que haga reset, será N1
 */

// ============================================
// 14. CAMBIAR OBJETIVO POR DEFECTO
// ============================================

/**
 * Archivo: index.html
 * 
 * Busca en resetearForm()
 * 
 * ACTUAL:
 * document.getElementById("objetivo").value = "hipertrofia"
 * 
 * CAMBIO: Default es fuerza
 * DESPUÉS:
 * document.getElementById("objetivo").value = "fuerza"
 * 
 * EFECTO:
 * ✅ Nuevo objetivo por defecto
 */

// ============================================
// RESUMEN - CAMBIOS MÁS POPULARES
// ============================================

const CAMBIOS_MAS_COMUNES = {

    "Quiero más ejercicios en rutinas": `
    config/configNICROSS.js
    → ejerciciosPorSesion: 8 cambiar a 10
  `,

    "Quiero menos tiempo de sesión": `
    config/configNICROSS.js
    → duracion: { max: 65 } cambiar a 50
  `,

    "Quiero agregar nuevo ejercicio": `
    data/BaseEjerciciosNICROSS.json
    → Copiar entrada, cambiar valores, guardar
  `,

    "Cambiar color de UI": `
    index.html
    → Buscar background: linear-gradient
    → Cambiar colores hex
  `,

    "Permitir método avanzado en N1": `
    models/nivelesNICROSS.js
    → N1.metodosPermitidos.push("cluster")
  `,

    "Excluir un ejercicio para siempre": `
    data/BaseEjerciciosNICROSS.json
    → Eliminar esa entrada (o nivel: [])
  `,

    "Hacer N1 más desafiante": `
    models/nivelesNICROSS.js
    → N1.limites.intensidadMax cambiar a "70%"
  `
}

export const CAMBIOS_RAPIDOS = {
    total_cambios_sin_tocar_motorNICROSS: 14,
    tiempo_promedio_por_cambio: "30 segundos",
    requires_reload: "Solo el navegador (F5)",
    requires_restart: "No",

    resumen: `
    La mayoría de cambios se hacen en 3 archivos:
    
    1. config/configNICROSS.js (límites y reglas)
    2. models/nivelesNICROSS.js (definición de N1-N4)
    3. data/BaseEjerciciosNICROSS.json (ejercicios)
    4. index.html (UI)
    
    El motor (motorNICROSS.js) NO necesita cambios
    para la mayoría de ajustes.
  `
}

export default CAMBIOS_RAPIDOS
