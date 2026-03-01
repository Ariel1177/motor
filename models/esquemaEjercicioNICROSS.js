/**
 * ESQUEMA DE EJERCICIO NICROSS COMPLETO
 * 
 * Define la estructura completa que DEBE tener cada ejercicio
 * para que el motor pueda generar rutinas inteligentes.
 */

export const ESQUEMA_EJERCICIO_NICROSS = {
    // Identificadores
    id: "string (único)",
    nombre: "string",

    // Clasificación anatómica
    grupoMuscular: ["array de strings"],
    musculosSecundarios: ["array de strings"],

    // Equipamiento
    equipamiento: ["array de strings"],
    equipamientoAlternativo: ["array de strings - Si no tiene equipamiento principal"],

    // Clasificación de ejercicio
    tipo: "fuerza | aislamiento | metabolico | potencia | estabilidad",
    bloque: "activacion | principal | accesorio | metabolico | core | regenerativo",

    // Aplicabilidad según nivel
    nivel: ["N1", "N2", "N3", "N4"],

    // Objetivos
    objetivos: ["hipertrofia", "fuerza", "resistencia", "potencia", "definicion", "salud", "estabilidad"],

    // Seguridad
    embarazoSeguro: "boolean",
    contraindicaciones: ["array lesiones que lo prohiben"],

    // PARÁMETROS NICROSS - PROGRAMACIÓN
    programacion: {
        series: "number - Series recomendadas",
        repeticiones: {
            min: "number",
            max: "number",
            ejemplo: "8-12"
        },
        intensidad: "number 0-100 (%1RM recomendado para este ejercicio)",
        velocidad: "explosiva | controlada | lenta | moderada",
        tempoEjecucion: "string formato '3-1-2' (excéntrico-pausa-concéntrico)",
        descanso: "number (segundos entre series)"
    },

    // ZONA ENERGÉTICA (Sistema NICROSS)
    zonaEnergetica: "alta | media | media-baja | baja",

    // Métodos específicos que lo usan
    metodosCompatibles: ["fuerza_basica", "hipertrofia_progresiva", "rest_pause", "cluster", "series_descendentes"],

    // Fatiga y demanda neurológica
    fatiga: "number 1-10 (cuánta fatiga acumula)",
    complejidad: "number 1-10 (cuán técnicamente exigente es)",
    demandaSNC: "number 1-10 (demanda sistema nervioso central)",

    // Características
    metabolico: "boolean - Si genera demanda metabólica significativa",
    unilateral: "boolean - Si es ejercicio de un lado",
    requiereCalentamiento: "boolean - Si necesita activación previa",

    // Progresión
    progresionRecomendada: "carga | volumen | densidad | velocidad",

    // Notas
    notas: "string - Consejos técnicos, consideraciones"
}

/**
 * EJEMPLO REAL: Sentadilla con Barra Atrás (Sentadilla Clásica)
 * Este es el modelo que todos los ejercicios deben seguir
 */
export const EJEMPLO_EJERCICIO_COMPLETO = {
    id: "sentadilla_barra_atras",
    nombre: "Sentadilla con Barra Atrás",

    grupoMuscular: ["cuadriceps", "gluteos"],
    musculosSecundarios: ["isquios", "core"],

    equipamiento: ["barra olimpica", "rack sentadilla"],
    equipamientoAlternativo: [],

    tipo: "fuerza",
    bloque: "principal",

    nivel: ["N2", "N3", "N4"],

    objetivos: ["fuerza", "hipertrofia"],

    embarazoSeguro: false,
    contraindicaciones: ["lesion rodilla severa", "lesion lumbar severa"],

    programacion: {
        series: 4,
        repeticiones: {
            min: 6,
            max: 8,
            ejemplo: "6-8 reps"
        },
        intensidad: 85,
        velocidad: "controlada",
        tempoEjecucion: "3-1-2",
        descanso: 180 // 3 minutos
    },

    zonaEnergetica: "alta",

    metodosCompatibles: ["fuerza_basica", "hipertrofia_progresiva", "cluster"],

    fatiga: 10,
    complejidad: 8,
    demandaSNC: 9,

    metabolico: false,
    unilateral: false,
    requiereCalentamiento: true,

    progresionRecomendada: "carga",

    notas: "Ejercicio fundamental. Requiere técnica excelente. Activación previa obligatoria. Máxima prioridad en fuerza. No hacer más de 2 veces/semana en N1-N2."
}

export default ESQUEMA_EJERCICIO_NICROSS
