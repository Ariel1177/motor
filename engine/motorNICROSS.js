/**
 * MOTOR INTELIGENTE DE GENERACIÓN NICROSS
 * 
 * Sistema completo que genera rutinas personalizadas respetando:
 * - Límites innegociables (8 ejerc, 22 series, 60-65 min)
 * - Niveles N1-N4 y sus restricciones
 * - Zonas de intensidad NICROSS
 * - Estructura de bloques
 * - Seguridad (lesiones, embarazo)
 * - Progresión real
 */

import NIVELES_NICROSS, { clasificarNivel } from "../models/nivelesNICROSS.js"
import CONFIG_NICROSS from "../config/configNICROSS.js"

/**
 * FUNCIÓN PRINCIPAL
 * Genera rutina completa NICROSS para un usuario específico
 */
export function generarRutinaNICROSS(usuario, baseEjercicios) {

    try {
        // ============================================
        // 1. VALIDAR Y CLASIFICAR USUARIO
        // ============================================
        const usuarioValidado = validarYClasificarUsuario(usuario)

        // ============================================
        // 2. OBTENER LÍMITES SEGÚN NIVEL
        // ============================================
        const limites = obtenerLimitesNivel(usuarioValidado.nivelFinal)

        // ============================================
        // 3. FILTRAR EJERCICIOS SEGUROS
        // ============================================
        const ejerciciosCandidatos = filtrarEjerciciosSeguros(
            baseEjercicios,
            usuarioValidado
        )

        if (ejerciciosCandidatos.length < 4) {
            throw new Error("Ejercicios insuficientes para este perfil. Ampliar base de datos.")
        }

        // ============================================
        // 4. SELECCIONAR EJERCICIOS INTELIGENTEMENTE
        // ============================================
        const ejerciciosSeleccionados = seleccionarEjerciciosEstructurados(
            ejerciciosCandidatos,
            usuarioValidado,
            limites
        )

        // ============================================
        // 5. ARMAR BLOQUES DE SESIÓN
        // ============================================
        const rutina = armarBloquesSesion(
            usuarioValidado,
            ejerciciosSeleccionados,
            limites
        )

        // ============================================
        // 6. VALIDAR LÍMITES FINALES
        // ============================================
        validarRutina(rutina, limites)

        return rutina

    } catch (error) {
        console.error("❌ Error generando rutina NICROSS:", error.message)
        throw error
    }
}

/**
 * Valida datos del usuario y lo clasifica automáticamente si es necesario
 */
function validarYClasificarUsuario(usuario) {
    // Clasificar por experiencia si no viene nivel explícito
    let nivelFinal = usuario.nivel || usuario.nivelFinal

    if (!nivelFinal && usuario.experienciaMeses !== undefined) {
        const nivelObj = clasificarNivel(usuario.experienciaMeses)
        nivelFinal = nivelObj.id
    }

    if (!nivelFinal) {
        throw new Error("❌ Se requiere: nivel O experienciaMeses")
    }

    // Validar que el nivel existe
    if (!NIVELES_NICROSS[nivelFinal]) {
        throw new Error(`❌ Nivel inválido: ${nivelFinal}. Debe ser N1, N2, N3 o N4`)
    }

    // Mapear objetivos a los disponibles en la base de datos
    const mapeoObjetivos = {
        "hipertrofia": "hipertrofia",
        "fuerza": "fuerza",
        "resistencia": "hipertrofia",    // Resistencia muscular → Hipertrofia (volumen)
        "definicion": "hipertrofia"      // Definición → Hipertrofia (con déficit calórico)
    }

    const objetivoFinal = mapeoObjetivos[usuario.objetivo] || "hipertrofia"

    return {
        ...usuario,
        nivelFinal,
        objetivo: objetivoFinal,
        objetivoOriginal: usuario.objetivo,  // Guardar el objetivo original
        lesiones: usuario.lesiones || [],
        embarazo: usuario.embarazo || false,
        prioridad: usuario.prioridad || "hipertrofia"
    }
}

/**
 * Obtiene límites específicos del nivel del usuario
 */
function obtenerLimitesNivel(nivelId) {
    const nivel = NIVELES_NICROSS[nivelId]

    return {
        ejerciciosMax: nivel.limites.ejerciciosPorSesion,
        seriesMax: nivel.limites.seriesMaximas,
        intensidadMax: nivel.limites.intensidadMax,
        metodosIntensivosMax: nivel.limites.metodosIntensivos,
        metodosPermitidos: nivel.metodosPermitidos,
        duracionSesion: nivel.duracionSesion
    }
}

/**
 * Filtra ejercicios que son seguros para el usuario
 */
function filtrarEjerciciosSeguros(baseEjercicios, usuario) {
    return baseEjercicios.filter(ejercicio => {
        // 1. Nivel correcto
        if (!ejercicio.nivel.includes(usuario.nivelFinal)) {
            return false
        }

        // 2. No contraindicado por lesiones
        if (usuario.lesiones && usuario.lesiones.length > 0) {
            const contraIndicado = usuario.lesiones.some(lesion =>
                ejercicio.contraindicaciones?.some(c =>
                    c.toLowerCase().includes(lesion.toLowerCase())
                )
            )
            if (contraIndicado) return false
        }

        // 3. Si está embarazada, solo ejercicios seguros en embarazo
        if (usuario.embarazo && !ejercicio.embarazoSeguro) {
            return false
        }

        // 4. Objetivo compatible
        if (!ejercicio.objetivos.includes(usuario.objetivo)) {
            return false
        }

        return true
    })
}

/**
 * Selecciona ejercicios de forma INTELIGENTE y estructurada
 * Garantiza siempre fuerza primaria + complementarios balanceados
 */
function seleccionarEjerciciosEstructurados(ejerciciosCandidatos, usuario, limites) {

    const seleccionados = {
        principal: [],      // Fuerza primaria (máxima intensidad)
        complementario: [], // Apoyo y balanceo
        metabolico: [],     // Opcional: acondicionamiento
        core: []            // Opcional: estabilidad
    }

    const nivelUser = NIVELES_NICROSS[usuario.nivelFinal]

    // ============================================
    // PASO 1: Seleccionar ejercicio PRINCIPAL
    // ============================================

    // Filtrar por tipo "fuerza" y máxima intensidad
    const ejerciciosPrincipales = ejerciciosCandidatos
        .filter(e => e.tipo === "fuerza" && e.bloque === "principal")
        .sort((a, b) => {
            // Priorizar por: demandaSNC (mayor), luego complejidad (mayor)
            const diffSNC = (b.demandaSNC || 0) - (a.demandaSNC || 0)
            if (diffSNC !== 0) return diffSNC
            return (b.complejidad || 0) - (a.complejidad || 0)
        })

    if (ejerciciosPrincipales.length > 0) {
        seleccionados.principal.push(ejerciciosPrincipales[0])
    }

    // ============================================
    // PASO 2: Seleccionar ejercicios COMPLEMENTARIOS
    // ============================================

    const filtroComplementarios = ejerciciosCandidatos
        .filter(e =>
            e.id !== seleccionados.principal[0]?.id && // Excluir el principal
            (e.bloque === "accesorio" || e.bloque === "principal") &&
            e.tipo !== "potencia" // Los de potencia van al final
        )
        .sort(() => Math.random() - 0.5) // Variedad

    // Cantidad según nivel
    const complementariosRequeridos = Math.floor(limites.ejerciciosMax / 2)
    for (let i = 0; i < complementariosRequeridos && i < filtroComplementarios.length; i++) {
        seleccionados.complementario.push(filtroComplementarios[i])
    }

    // ============================================
    // PASO 3: Seleccionar CORE (si no está embarazada)
    // ============================================

    if (!usuario.embarazo && nivelUser.bloqueComplementario && seleccionados.principal.length > 0) {
        const coreejercicios = ejerciciosCandidatos
            .filter(e => e.bloque === "core" || (e.grupoMuscular.includes("core") && e.tipo === "fuerza"))

        if (coreejercicios.length > 0) {
            seleccionados.core.push(coreejercicios[0])
        }
    }

    return seleccionados
}

/**
 * Arma los bloques de una sesión completa NICROSS
 * Estructura: Activación → Principal → Complementario → [Metabólico] → [Core]
 */
function armarBloquesSesion(usuario, ejerciciosSeleccionados, limites) {

    const nivel = NIVELES_NICROSS[usuario.nivelFinal]
    const rutina = {
        usuario: {
            nombre: usuario.nombre,
            nivel: usuario.nivelFinal,
            objetivo: usuario.objetivo
        },
        resumen: {
            ejerciciosTotales: 0,
            seriesTotales: 0,
            duracionEstimada: 0,
            intensidadPromedio: 0,
            zonasPresentes: []
        },
        bloques: {}
    }

    let ejercicioTotal = 0
    let seriesTotal = 0
    let duracionTotal = 0
    let intensidadAcumulada = 0

    // ============================================
    // BLOQUE 1: ACTIVACIÓN
    // ============================================
    rutina.bloques.activacion = {
        nombre: "✓ Activación (10 min)",
        proposito: "Preparación técnica y nerviosa",
        duracion: 10,
        ejercicios: [
            {
                nombre: "Movilidad dinámica específica",
                series: 1,
                reps: "según patrón",
                intensidad: "ligera",
                notas: "Preparar articulaciones para bloque principal"
            },
            {
                nombre: "Activación muscular dirigida",
                series: 1,
                reps: "8-10",
                intensidad: "control",
                notas: "Sin generar fatiga"
            }
        ]
    }

    duracionTotal += 10

    // ============================================
    // BLOQUE 2: PRINCIPAL (FUERZA)
    // ============================================

    if (ejerciciosSeleccionados.principal.length > 0) {
        const ejercicio = ejerciciosSeleccionados.principal[0]

        rutina.bloques.principal = {
            nombre: "⭐ Bloque Principal - Fuerza",
            proposito: "Máximo estímulo con foco definido",
            ejercicios: [
                {
                    id: ejercicio.id,
                    nombre: ejercicio.nombre,
                    grupoMuscular: ejercicio.grupoMuscular.join(", "),
                    series: ejercicio.programacion?.series || 4,
                    repeticiones: `${ejercicio.programacion?.repeticiones?.min}-${ejercicio.programacion?.repeticiones?.max}`,
                    intensidad: ejercicio.programacion?.intensidad || 80,
                    velocidad: ejercicio.programacion?.velocidad || "controlada",
                    tempoEjecucion: ejercicio.programacion?.tempoEjecucion || "2-1-2",
                    descanso: `${ejercicio.programacion?.descanso || 120} seg`,
                    zonaEnergetica: ejercicio.zonaEnergetica,
                    demandaSNC: ejercicio.demandaSNC,
                    notas: ejercicio.notas
                }
            ]
        }

        seriesTotal += ejercicio.programacion?.series || 4
        ejercicioTotal += 1
        duracionTotal += 35
        intensidadAcumulada += ejercicio.programacion?.intensidad || 80
    }

    // ============================================
    // BLOQUE 3: COMPLEMENTARIO
    // ============================================

    if (ejerciciosSeleccionados.complementario.length > 0) {
        rutina.bloques.complementario = {
            nombre: "💪 Bloque Complementario",
            proposito: "Apoyo y balanceo estructural",
            ejercicios: ejerciciosSeleccionados.complementario.map(e => ({
                id: e.id,
                nombre: e.nombre,
                grupoMuscular: e.grupoMuscular.join(", "),
                series: e.programacion?.series || 3,
                repeticiones: `${e.programacion?.repeticiones?.min}-${e.programacion?.repeticiones?.max}`,
                intensidad: e.programacion?.intensidad || 70,
                velocidad: e.programacion?.velocidad || "controlada",
                descanso: `${e.programacion?.descanso || 90} seg`,
                zonaEnergetica: e.zonaEnergetica
            }))
        }

        ejerciciosSeleccionados.complementario.forEach(e => {
            seriesTotal += e.programacion?.series || 3
            ejercicioTotal += 1
            duracionTotal += 12
            intensidadAcumulada += e.programacion?.intensidad || 70
        })
    }

    // ============================================
    // BLOQUE 4: CORE (OPCIONAL)
    // ============================================

    if (ejerciciosSeleccionados.core.length > 0 && nivel.bloqueComplementario) {
        const ejercicio = ejerciciosSeleccionados.core[0]

        rutina.bloques.core = {
            nombre: "🔧 Core + Fin",
            proposito: "Estabilidad y cierre",
            ejercicios: [
                {
                    id: ejercicio.id,
                    nombre: ejercicio.nombre,
                    series: 2,
                    repeticiones: "10-15",
                    intensidad: 50,
                    descanso: "45 seg"
                }
            ]
        }

        seriesTotal += 2
        ejercicioTotal += 1
        duracionTotal += 8
    }

    // ============================================
    // RESUMEN FINAL
    // ============================================

    rutina.resumen = {
        ejerciciosTotales: ejercicioTotal,
        seriesTotales: seriesTotal,
        duracionEstimada: duracionTotal,
        intensidadPromedio: (intensidadAcumulada / ejercicioTotal).toFixed(0),
        validacionLimites: {
            ejerciciosOK: ejercicioTotal <= limites.ejerciciosMax,
            seriesOK: seriesTotal <= limites.seriesMax,
            duracionOK: duracionTotal >= 60 && duracionTotal <= 65,
            avisos: generarAvisos(ejercicioTotal, seriesTotal, duracionTotal, limites)
        }
    }

    return rutina
}

/**
 * Valida que la rutina cumpla límites innegociables
 */
function validarRutina(rutina, limites) {
    const { ejerciciosTotales, seriesTotales } = rutina.resumen

    if (ejerciciosTotales > limites.ejerciciosMax) {
        throw new Error(`❌ Ejercicios: ${ejerciciosTotales} > límite ${limites.ejerciciosMax}`)
    }

    if (seriesTotales > limites.seriesMax) {
        throw new Error(`❌ Series: ${seriesTotales} > límite ${limites.seriesMax}`)
    }
}

/**
 * Genera avisos si algo es subóptimo (pero válido)
 */
function generarAvisos(ejercicios, series, duracion, limites) {
    const avisos = []

    if (duracion < 50) {
        avisos.push("⚠️ Sesión muy corta (< 50 min)")
    }

    if (series < 10) {
        avisos.push("⚠️ Volumen bajo (< 10 series)")
    }

    if (ejercicios < 4) {
        avisos.push("⚠️ Pocos ejercicios (< 4)")
    }

    return avisos
}

export default generarRutinaNICROSS
