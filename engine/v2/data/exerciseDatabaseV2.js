/**
 * 💾 EXERCISE DATABASE V2 - NORMALIZADA
 * 
 * Base de datos completa con:
 * - IDs únicos normalizados (ej: deadlift_conventional)
 * - Múltiples idiomas
 * - Metadata completa
 * - Referencias de fuerza por nivel
 * - Variantes de ejercicios
 * 
 * FILOSOFÍA: Un ejercicio = Una entrada normalizada
 * Con traducción multidioma
 */

export const EXERCISE_DATABASE_V2 = {

    // ==========================================
    // EJERCICIOS PRINCIPALES (COMPOUND)
    // ==========================================

    deadlift_conventional: {
        // IDENTIDAD
        id: "deadlift_conventional",
        nameEN: "Deadlift (Conventional)",
        nameES: "Peso muerto convencional",

        // CLASIFICACIÓN
        type: "compound",
        primaryPattern: "PULL",
        primaryMuscles: ["glutes", "hamstrings", "lower_back"],
        secondaryMuscles: ["upper_back", "core", "grip"],
        equipment: ["barbell"],
        difficulty: "intermediate",

        // PROGRAMACIÓN
        recommendedReps: { min: 3, max: 12 },
        repRanges: {
            strength: { min: 3, max: 6 },
            hypertrophy: { min: 6, max: 10 },
            endurance: { min: 12, max: 15 }
        },

        // FUERZA REFERENCIA POR NIVEL (múltiplos de peso corporal)
        strengthReference: {
            N1: 1.0,
            N2: 1.5,
            N3: 1.75,
            N4: 2.5
        },

        // VARIANTES
        variants: [
            { id: "deadlift_sumo", name: "Sumo Deadlift", difficulty: "intermediate" },
            { id: "deadlift_trap_bar", name: "Trap Bar Deadlift", difficulty: "beginner" },
            { id: "deadlift_romanian", name: "Romanian Deadlift", difficulty: "intermediate" }
        ],

        // RESTRICCIONES
        contraindications: ["lower_back_injury_severe", "sacroiliac_dysfunction"],
        safeInPregnancy: false,

        // RECUPERACIÓN
        recoveryDays: 2,
        sncDemand: "high",
        complexity: 8,

        // DESCANSO
        restSeconds: { min: 180, max: 300 },

        metadata: {
            source: "NICROSS_v2",
            lastUpdated: "2026-03-01",
            confidence: 0.95
        }
    },

    deadlift_sumo: {
        id: "deadlift_sumo",
        nameEN: "Deadlift (Sumo)",
        nameES: "Peso muerto sumo",
        type: "compound",
        primaryPattern: "PULL",
        primaryMuscles: ["glutes", "quads", "inner_thighs"],
        secondaryMuscles: ["hamstrings", "lower_back", "core"],
        equipment: ["barbell"],
        difficulty: "intermediate",
        recommendedReps: { min: 3, max: 12 },
        strengthReference: { N1: 1.1, N2: 1.6, N3: 1.85, N4: 2.6 },
        contraindications: ["ankle_mobility_limited", "groin_injury"],
        recoveryDays: 2,
        sncDemand: "high",
        complexity: 7
    },

    squat_back: {
        id: "squat_back",
        nameEN: "Back Squat",
        nameES: "Sentadilla trasera",
        type: "compound",
        primaryPattern: "LEGS",
        primaryMuscles: ["quads", "glutes"],
        secondaryMuscles: ["hamstrings", "lower_back", "core"],
        equipment: ["barbell", "rack"],
        difficulty: "beginner",
        recommendedReps: { min: 5, max: 12 },
        strengthReference: { N1: 1.0, N2: 1.4, N3: 1.75, N4: 2.3 },
        contraindications: ["knee_injury_severe", "lower_back_injury_severe"],
        recoveryDays: 2,
        sncDemand: "high",
        complexity: 8
    },

    squat_front: {
        id: "squat_front",
        nameEN: "Front Squat",
        nameES: "Sentadilla frontal",
        type: "compound",
        primaryPattern: "LEGS",
        primaryMuscles: ["quads"],
        secondaryMuscles: ["glutes", "core"],
        equipment: ["barbell", "rack"],
        difficulty: "intermediate",
        recommendedReps: { min: 5, max: 12 },
        strengthReference: { N1: 0.7, N2: 1.0, N3: 1.2, N4: 1.6 },
        contraindications: ["wrist_injury", "ankle_mobility_limited"],
        recoveryDays: 1,
        sncDemand: "medium",
        complexity: 7
    },

    bench_press: {
        id: "bench_press",
        nameEN: "Bench Press",
        nameES: "Press de banca",
        type: "compound",
        primaryPattern: "PUSH",
        primaryMuscles: ["chest", "triceps"],
        secondaryMuscles: ["shoulders", "core"],
        equipment: ["barbell", "bench"],
        difficulty: "beginner",
        recommendedReps: { min: 5, max: 12 },
        strengthReference: { N1: 0.8, N2: 1.2, N3: 1.5, N4: 2.0 },
        contraindications: ["shoulder_impingement", "chest_injury"],
        recoveryDays: 1,
        sncDemand: "high",
        complexity: 7
    },

    bench_incline: {
        id: "bench_incline",
        nameEN: "Incline Press",
        nameES: "Press inclinado",
        type: "compound",
        primaryPattern: "PUSH",
        primaryMuscles: ["chest_upper", "shoulders"],
        secondaryMuscles: ["triceps"],
        equipment: ["barbell", "bench"],
        difficulty: "intermediate",
        recommendedReps: { min: 6, max: 12 },
        strengthReference: { N1: 0.7, N2: 1.0, N3: 1.25, N4: 1.65 },
        contraindications: ["shoulder_injury"],
        recoveryDays: 1,
        sncDemand: "medium",
        complexity: 6
    },

    pull_up: {
        id: "pull_up",
        nameEN: "Pull-up",
        nameES: "Dominadas",
        type: "compound",
        primaryPattern: "PULL",
        primaryMuscles: ["lats", "back"],
        secondaryMuscles: ["biceps", "core"],
        equipment: ["pull_up_bar"],
        difficulty: "intermediate",
        recommendedReps: { min: 3, max: 15 },
        strengthReference: { N1: 0.5, N2: 0.75, N3: 1.0, N4: 1.25 },
        contraindications: ["shoulder_injury", "elbow_injury"],
        recoveryDays: 1,
        sncDemand: "medium",
        complexity: 6
    },

    hip_thrust: {
        id: "hip_thrust",
        nameEN: "Hip Thrust",
        nameES: "Hip thrust",
        type: "compound",
        primaryPattern: "PUSH_GLUTES",
        primaryMuscles: ["glutes"],
        secondaryMuscles: ["hamstrings", "quads", "core"],
        equipment: ["barbell", "bench"],
        difficulty: "beginner",
        recommendedReps: { min: 8, max: 20 },
        strengthReference: { N1: 0.8, N2: 1.2, N3: 1.5, N4: 1.8 },
        contraindications: ["lower_back_pain"],
        recoveryDays: 1,
        sncDemand: "low",
        complexity: 4
    },

    // ==========================================
    // EJERCICIOS ACCESORIOS (ISOLATION/SECONDARY)
    // ==========================================

    lat_pulldown: {
        id: "lat_pulldown",
        nameEN: "Lat Pulldown",
        nameES: "Jalón dorsal",
        type: "isolation",
        primaryPattern: "PULL",
        primaryMuscles: ["lats"],
        secondaryMuscles: ["biceps", "upper_back"],
        equipment: ["cable_machine"],
        difficulty: "beginner",
        recommendedReps: { min: 8, max: 15 },
        strengthReference: { N1: 0.7, N2: 1.0, N3: 1.3, N4: 1.6 },
        contraindications: ["shoulder_injury"],
        recoveryDays: 0,
        sncDemand: "low",
        complexity: 3
    },

    barbell_row: {
        id: "barbell_row",
        nameEN: "Barbell Row",
        nameES: "Remo con barra",
        type: "compound",
        primaryPattern: "PULL",
        primaryMuscles: ["back", "lats"],
        secondaryMuscles: ["biceps", "upper_back"],
        equipment: ["barbell"],
        difficulty: "intermediate",
        recommendedReps: { min: 5, max: 12 },
        strengthReference: { N1: 1.2, N2: 1.5, N3: 1.75, N4: 2.2 },
        contraindications: ["lower_back_injury"],
        recoveryDays: 1,
        sncDemand: "high",
        complexity: 7
    },

    leg_press: {
        id: "leg_press",
        nameEN: "Leg Press",
        nameES: "Prensa de pierna",
        type: "compound",
        primaryPattern: "LEGS",
        primaryMuscles: ["quads", "glutes"],
        secondaryMuscles: ["hamstrings"],
        equipment: ["leg_press_machine"],
        difficulty: "beginner",
        recommendedReps: { min: 8, max: 15 },
        strengthReference: { N1: 1.5, N2: 2.5, N3: 3.5, N4: 4.5 },
        contraindications: ["lower_back_pain"],
        recoveryDays: 1,
        sncDemand: "low",
        complexity: 4
    },

    leg_curl: {
        id: "leg_curl",
        nameEN: "Leg Curl",
        nameES: "Curl de isquios",
        type: "isolation",
        primaryPattern: "LEGS",
        primaryMuscles: ["hamstrings"],
        secondaryMuscles: [],
        equipment: ["leg_curl_machine", "cable"],
        difficulty: "beginner",
        recommendedReps: { min: 10, max: 20 },
        strengthReference: { N1: 0.5, N2: 0.7, N3: 0.9, N4: 1.1 },
        contraindications: [],
        recoveryDays: 0,
        sncDemand: "very_low",
        complexity: 2
    },

    leg_extension: {
        id: "leg_extension",
        nameEN: "Leg Extension",
        nameES: "Extensión de cuádriceps",
        type: "isolation",
        primaryPattern: "LEGS",
        primaryMuscles: ["quads"],
        secondaryMuscles: [],
        equipment: ["leg_extension_machine"],
        difficulty: "beginner",
        recommendedReps: { min: 10, max: 20 },
        strengthReference: { N1: 0.6, N2: 0.8, N3: 1.0, N4: 1.2 },
        contraindications: ["knee_injury"],
        recoveryDays: 0,
        sncDemand: "very_low",
        complexity: 2
    },

    dumbbell_curl: {
        id: "dumbbell_curl",
        nameEN: "Dumbbell Curl",
        nameES: "Curl con mancuerna",
        type: "isolation",
        primaryPattern: "PULL",
        primaryMuscles: ["biceps"],
        secondaryMuscles: [],
        equipment: ["dumbbells"],
        difficulty: "beginner",
        recommendedReps: { min: 8, max: 15 },
        strengthReference: { N1: 0.25, N2: 0.40, N3: 0.50, N4: 0.65 },
        contraindications: [],
        recoveryDays: 0,
        sncDemand: "very_low",
        complexity: 2
    },

    tricep_dips: {
        id: "tricep_dips",
        nameEN: "Dips",
        nameES: "Fondos",
        type: "compound",
        primaryPattern: "PUSH",
        primaryMuscles: ["triceps", "chest"],
        secondaryMuscles: ["shoulders"],
        equipment: ["dip_bar"],
        difficulty: "intermediate",
        recommendedReps: { min: 6, max: 15 },
        strengthReference: { N1: 0.55, N2: 0.80, N3: 1.0, N4: 1.25 },
        contraindications: ["shoulder_injury", "chest_injury"],
        recoveryDays: 1,
        sncDemand: "medium",
        complexity: 5
    },

    shoulder_press: {
        id: "shoulder_press",
        nameEN: "Shoulder Press (OHP)",
        nameES: "Press militar",
        type: "compound",
        primaryPattern: "PUSH",
        primaryMuscles: ["shoulders"],
        secondaryMuscles: ["triceps", "upper_chest"],
        equipment: ["barbell"],
        difficulty: "intermediate",
        recommendedReps: { min: 5, max: 10 },
        strengthReference: { N1: 0.6, N2: 0.85, N3: 1.0, N4: 1.3 },
        contraindications: ["shoulder_injury"],
        recoveryDays: 1,
        sncDemand: "medium",
        complexity: 6
    },

    lateral_raise: {
        id: "lateral_raise",
        nameEN: "Lateral Raise",
        nameES: "Elevación lateral",
        type: "isolation",
        primaryPattern: "PUSH",
        primaryMuscles: ["shoulders_lateral"],
        secondaryMuscles: [],
        equipment: ["dumbbells", "cable"],
        difficulty: "beginner",
        recommendedReps: { min: 12, max: 20 },
        strengthReference: { N1: 0.15, N2: 0.25, N3: 0.35, N4: 0.45 },
        contraindications: [],
        recoveryDays: 0,
        sncDemand: "very_low",
        complexity: 2
    },

    // ==========================================
    // EJERCICIOS METABÓLICOS / CORE
    // ==========================================

    plank: {
        id: "plank",
        nameEN: "Plank",
        nameES: "Plancha",
        type: "isometric",
        primaryPattern: "CORE",
        primaryMuscles: ["core", "rectus_abdominis"],
        secondaryMuscles: ["shoulders"],
        equipment: [],
        difficulty: "beginner",
        recommendedReps: { min: 20, max: 120 }, // segundos
        strengthReference: { N1: 30, N2: 45, N3: 60, N4: 90 },
        contraindications: ["wrist_injury", "shoulder_injury"],
        recoveryDays: 0,
        sncDemand: "low",
        complexity: 2
    },

    ab_wheel: {
        id: "ab_wheel",
        nameEN: "Ab Wheel Rollout",
        nameES: "Rueda abdominal",
        type: "isolation",
        primaryPattern: "CORE",
        primaryMuscles: ["rectus_abdominis"],
        secondaryMuscles: ["core"],
        equipment: ["ab_wheel"],
        difficulty: "intermediate",
        recommendedReps: { min: 8, max: 20 },
        strengthReference: { N1: 0, N2: 8, N3: 12, N4: 20 },
        contraindications: ["lower_back_injury"],
        recoveryDays: 0,
        sncDemand: "low",
        complexity: 4
    },

    kettlebell_swing: {
        id: "kettlebell_swing",
        nameEN: "Kettlebell Swing",
        nameES: "Swing con pesa rusa",
        type: "metabolic",
        primaryPattern: "METABOLICO",
        primaryMuscles: ["glutes", "hamstrings"],
        secondaryMuscles: ["core", "shoulders"],
        equipment: ["kettlebell"],
        difficulty: "beginner",
        recommendedReps: { min: 15, max: 30 },
        strengthReference: { N1: 8, N2: 12, N3: 16, N4: 20 },
        contraindications: ["lower_back_injury"],
        recoveryDays: 0,
        sncDemand: "medium",
        complexity: 5
    },

    burpee: {
        id: "burpee",
        nameEN: "Burpee",
        nameES: "Burpee",
        type: "metabolic",
        primaryPattern: "METABOLICO",
        primaryMuscles: ["full_body"],
        secondaryMuscles: ["full_body"],
        equipment: [],
        difficulty: "intermediate",
        recommendedReps: { min: 10, max: 30 },
        strengthReference: { N1: 10, N2: 15, N3: 20, N4: 30 },
        contraindications: ["lower_back_injury", "wrist_injury"],
        recoveryDays: 0,
        sncDemand: "high",
        complexity: 5
    }
}

/**
 * Helper: Obtener ejercicio por ID
 */
export function getExerciseByID(id) {
    return EXERCISE_DATABASE_V2[id]
}

/**
 * Helper: Listar ejercicios por patrón
 */
export function getExercisesByPattern(pattern) {
    return Object.values(EXERCISE_DATABASE_V2).filter(ex => ex.primaryPattern === pattern)
}

/**
 * Helper: Listar ejercicios por grupo muscular
 */
export function getExercisesByMuscle(muscle) {
    return Object.values(EXERCISE_DATABASE_V2).filter(ex =>
        ex.primaryMuscles.includes(muscle) || ex.secondaryMuscles.includes(muscle)
    )
}

/**
 * Helper: Listar ejercicios por dificultad
 */
export function getExercisesByDifficulty(difficulty) {
    return Object.values(EXERCISE_DATABASE_V2).filter(ex => ex.difficulty === difficulty)
}

/**
 * 🏋️ CLASS WRAPPER para acceso orientado a objetos
 */
export class ExerciseDatabase {
    constructor() {
        this.database = EXERCISE_DATABASE_V2
    }

    getExerciseByID(id) {
        return this.database[id]
    }

    getExercisesByPattern(pattern) {
        return Object.values(this.database).filter(ex => ex.primaryPattern === pattern)
    }

    getExercisesByMuscle(muscle) {
        return Object.values(this.database).filter(ex =>
            ex.primaryMuscles.includes(muscle) || ex.secondaryMuscles.includes(muscle)
        )
    }

    getExercisesByDifficulty(difficulty) {
        return Object.values(this.database).filter(ex => ex.difficulty === difficulty)
    }

    getAllExercises() {
        return Object.values(this.database)
    }

    getExerciseCount() {
        return Object.keys(this.database).length
    }
}

export default ExerciseDatabase
