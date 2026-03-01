/**
 * SISTEMA DE NIVELES NICROSS
 * 
 * Define las características, capacidades y limitaciones de cada nivel.
 * Basado en experiencia, técnica y tolerancia a intensidad del alumno.
 */

export const NIVELES_NICROSS = {

    N1: {
        id: "N1",
        nombre: "Sedentario",
        descripcion: "Sin experiencia reciente, técnica deficiente, recuperación lenta",
        experienciaMin: 0,
        experienciaMax: 3,
        caracteristicas: {
            tecnica: "Básica deficiente",
            volumenTolerancia: "Bajo",
            intensidadMaxima: 65,
            frecuenciaRecomendada: "2-3 días/semana"
        },
        limites: {
            ejerciciosPorSesion: 5,
            seriesMaximas: 12,
            metodosIntensivos: 0,
            intensidadMax: "65% 1RM",
            descansoMinimo: 48 // horas entre sesiones
        },
        metodosPermitidos: ["fuerza_basica", "hipertrofia_leve"],
        metodosProhibidos: ["rest_pause", "cluster", "drop_sets", "potencia_explosiva"],
        activacion: "Basica",
        bloquesPrincipales: ["fuerza_basica", "estructural"],
        bloqueComplementario: true,
        bloqueMetabolico: false,
        duracionSesion: "45-50 min",
        patron: "Full body",
        consideraciones: [
            "Priorizar técnica sobre carga",
            "Movimientos básicos solamente",
            "No ejercicios unilaterales complejos",
            "Supervisión constante",
            "Evaluación de forma cada 2 semanas"
        ]
    },

    N2: {
        id: "N2",
        nombre: "Inicial Activo",
        descripcion: "Entrena ocasionalmente, técnica inconsistente, tolerancia moderada",
        experienciaMin: 3,
        experienciaMax: 12,
        caracteristicas: {
            tecnica: "Moderada con errores",
            volumenTolerancia: "Moderado",
            intensidadMaxima: 75,
            frecuenciaRecomendada: "3-4 días/semana"
        },
        limites: {
            ejerciciosPorSesion: 6,
            seriesMaximas: 16,
            metodosIntensivos: 0,
            intensidadMax: "75% 1RM",
            descansoMinimo: 36 // horas entre sesiones
        },
        metodosPermitidos: ["fuerza_basica", "hipertrofia_progresiva", "series_descendentes"],
        metodosProhibidos: ["rest_pause", "cluster", "potencia_explosiva", "1RM"],
        activacion: "Especifica_basica",
        bloquesPrincipales: ["fuerza_basica", "hipertrofia"],
        bloqueComplementario: true,
        bloqueMetabolico: "ligero",
        duracionSesion: "55-60 min",
        patron: "Full body o división simple",
        consideraciones: [
            "Progresión lineal lenta",
            "Control de forma clave",
            "Introducir variaciones simples",
            "Monitorear fatiga",
            "Descarga cada 6 semanas"
        ]
    },

    N3: {
        id: "N3",
        nombre: "Intermedio",
        descripcion: "Entrena regularmente, buena técnica, tolerancia a métodos moderados",
        experienciaMin: 12,
        experienciaMax: 60,
        caracteristicas: {
            tecnica: "Buena, confiable",
            volumenTolerancia: "Alto",
            intensidadMaxima: 85,
            frecuenciaRecomendada: "4-5 días/semana"
        },
        limites: {
            ejerciciosPorSesion: 7,
            seriesMaximas: 20,
            metodosIntensivos: 1,
            intensidadMax: "85% 1RM",
            descansoMinimo: 36
        },
        metodosPermitidos: [
            "fuerza_basica",
            "hipertrofia_progresiva",
            "series_descendentes",
            "rest_pause_ligero",
            "supersets",
            "potencia_moderada"
        ],
        metodosProhibidos: ["cluster_pesado", "1RM_prueba", "potencia_explosiva_maxima"],
        activacion: "Especifica_completa",
        bloquesPrincipales: ["fuerza", "hipertrofia"],
        bloqueComplementario: true,
        bloqueMetabolico: "moderado",
        duracionSesion: "60-65 min",
        patron: "División estratégica (superior/inferior o PPL)",
        consideraciones: [
            "Puede usar contrastes moderados",
            "Progresión real y medible",
            "Alternancia de métodos",
            "Control obligatorio de volumen",
            "Descarga cada 4-5 semanas"
        ]
    },

    N4: {
        id: "N4",
        nombre: "Avanzado",
        descripcion: "Alta experiencia, técnica excelente, tolerancia a intensidad elevada",
        experienciaMin: 60,
        experienciaMax: Infinity,
        caracteristicas: {
            tecnica: "Excelente, automática",
            volumenTolerancia: "Muy alto",
            intensidadMaxima: 100,
            frecuenciaRecomendada: "5-6 días/semana"
        },
        limites: {
            ejerciciosPorSesion: 8,
            seriesMaximas: 22,
            metodosIntensivos: 2, // Pero no simultáneamente
            intensidadMax: "100% 1RM (pruebas controladas)",
            descansoMinimo: 24
        },
        metodosPermitidos: [
            "fuerza_basica",
            "fuerza_maxima",
            "hipertrofia_progresiva",
            "series_descendentes",
            "rest_pause",
            "cluster",
            "potencia_explosiva",
            "supersets_complejos",
            "drop_sets",
            "pause_reps"
        ],
        metodosProhibidos: [],
        activacion: "Especifica_avanzada",
        bloquesPrincipales: ["fuerza_maxima", "hipertrofia", "potencia"],
        bloqueComplementario: true,
        bloqueMetabolico: "estrategico",
        duracionSesion: "60-70 min",
        patron: "División especializada (UPP, Push/Pull/Pierna, etc)",
        consideraciones: [
            "Nunca dos métodos intensivos en misma sesión",
            "Control obligatorio de SNC",
            "Descarga cada 4-5 semanas NO NEGOCIABLE",
            "Monitoreo constante de fatiga",
            "Puede hacer 5-6 días pero no es recomendable constantemente"
        ]
    }
}

/**
 * Función auxiliar: Clasificar usuario según experiencia
 */
export function clasificarNivel(experienciaMeses) {
    if (experienciaMeses <= 3) return NIVELES_NICROSS.N1
    if (experienciaMeses <= 12) return NIVELES_NICROSS.N2
    if (experienciaMeses <= 60) return NIVELES_NICROSS.N3
    return NIVELES_NICROSS.N4
}

/**
 * Función auxiliar: Obtener límites de sesión según nivel
 */
export function obtenerLimitesSesion(nivel) {
    const nivelObj = typeof nivel === 'string' ? NIVELES_NICROSS[nivel] : nivel
    return {
        ejerciciosMax: nivelObj.limites.ejerciciosPorSesion,
        seriesMax: nivelObj.limites.seriesMaximas,
        intensidadMax: nivelObj.limites.intensidadMax,
        duracion: nivelObj.duracionSesion
    }
}

/**
 * Función auxiliar: Validar si método es permitido
 */
export function esMetodoPermitido(nivel, metodo) {
    const nivelObj = typeof nivel === 'string' ? NIVELES_NICROSS[nivel] : nivel
    return nivelObj.metodosPermitidos.includes(metodo)
}

export default NIVELES_NICROSS
