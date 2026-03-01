/**
 * 🎯 EXERCISE SELECTOR V2
 * 
 * Selecciona ejercicios de forma INTELIGENTE basado en:
 * - Patrón de día (PULL, PUSH, LEGS, BACK, METABOLICO)
 * - Nivel del usuario (N1-N4)
 * - Lesiones o limitaciones
 * - Fase del mesociclo
 * - Progresión (no repetir ejercicio idéntico 2 sesiones seguidas)
 */

import { EXERCISE_DATABASE_V2, getExercisesByPattern, getExercisesByDifficulty } from '../data/exerciseDatabaseV2.js'

export class ExerciseSelectorV2 {

    /**
     * FUNCIÓN PRINCIPAL
     * Selecciona estructura de ejercicios para un día específico
     * 
     * @param {string} dayPattern - Tipo de día (PULL, PUSH, LEGS, BACK, METABOLICO)
     * @param {Object} userProfile - Perfil del usuario
     * @param {string} mesocyclePhase - Fase (accum, intensif, deload, etc)
     * @param {Array} previousExercises - Ejercicios de sesiones previas (para evitar repetir)
     * 
     * @returns {Object} Selección: principal + accesorios + core
     */
    selectForDay(dayPattern, userProfile, mesocyclePhase, previousExercises = []) {
        // 1. FILTRAR candidatos por patrón
        let candidates = this.filterByPattern(dayPattern)

        if (candidates.length === 0) {
            console.warn(`⚠️ No hay ejercicios para patrón ${dayPattern}`)
            candidates = Object.values(EXERCISE_DATABASE_V2) // Fallback: todos los ejercicios
        }

        // 2. FILTRAR por seguridad (lesiones)
        let safeExercises = this.filterBySafety(candidates, userProfile)
        if (safeExercises.length === 0) {
            console.warn(`⚠️ Ningún ejercicio seguro para ${dayPattern}`)
            safeExercises = candidates // Fallback
        }

        // 3. FILTRAR por dificultad/nivel
        let appropriateExercises = this.filterByDifficulty(safeExercises, userProfile.level)
        if (appropriateExercises.length === 0) {
            console.warn(`⚠️ Ningún ejercicio apropiado para nivel ${userProfile.level}`)
            appropriateExercises = safeExercises // Fallback
        }

        // 4. EVITAR REPETICIÓN (pero no si quedaría vacío)
        let uniqueExercises = this.filterOutRepetition(appropriateExercises, previousExercises)
        if (uniqueExercises.length === 0) {
            console.warn(`⚠️ Todos los ejercicios ya fueron usados, permitiendo repetición`)
            uniqueExercises = appropriateExercises // Fallback: permitir repetición
        }

        // 5. SELECCIONAR ESTRUCTURA
        const structure = this.selectStructure(
            uniqueExercises,
            dayPattern,
            mesocyclePhase,
            userProfile.level
        )

        return structure
    }

    /**
     * Filtra por patrón de día
     */
    filterByPattern(dayPattern) {
        return Object.values(EXERCISE_DATABASE_V2).filter(
            ex => ex.primaryPattern === dayPattern
        )
    }

    /**
     * Filtra por seguridad (lesiones, restricciones médicas)
     */
    filterBySafety(exercises, userProfile) {
        if (!userProfile.injuries || userProfile.injuries.length === 0) {
            return exercises
        }

        return exercises.filter(exercise => {
            // Si el ejercicio tiene contraindicaciones
            if (!exercise.contraindications) return true

            // Verificar si alguna lesión del usuario contraindica este ejercicio
            const hasContraindication = exercise.contraindications.some(
                constraint => userProfile.injuries.includes(constraint)
            )

            return !hasContraindication
        })
    }

    /**
     * Filtra por dificultad/nivel
     * N1 solo puede hacer ejercicios beginner/intermediate
     * N4 puede hacer cualquiera
     */
    filterByDifficulty(exercises, level) {
        const maxDifficulty = {
            N1: "beginner",
            N2: "intermediate",
            N3: "intermediate",
            N4: "advanced"  // Sin límite
        }

        const max = maxDifficulty[level] || "intermediate"
        const difficultyRank = ["beginner", "intermediate", "advanced"]
        const maxRank = difficultyRank.indexOf(max)

        return exercises.filter(exercise => {
            const exRank = difficultyRank.indexOf(exercise.difficulty)
            return exRank <= maxRank
        })
    }

    /**
     * Evita repetir el mismo ejercicio de las últimas sesiones
     */
    filterOutRepetition(exercises, previousExercises = []) {
        if (previousExercises.length === 0) return exercises

        // previousExercises es un array de IDs (strings), no objetos
        return exercises.filter(
            exercise => !previousExercises.includes(exercise.id)
        )
    }

    /**
     * SELECCIONA LA ESTRUCTURA FINAL
     * 
     * Estructura típica NICROSS:
     * 1 Principal (máxima intensidad)
     * 2-3 Accesorios (complementarios)
     * 1 Core (core/estabilidad)
     */
    selectStructure(exercises, dayPattern, phase, level) {
        // Asegurar que tenemos ejercicios válidos
        if (!exercises || exercises.length === 0) {
            console.warn(`⚠️ Array de ejercicios vacío para ${dayPattern}`)
            exercises = [this.getDefaultExercise()]
        }

        const maxExercises = {
            N1: 5, // Max 5 ejercicios
            N2: 6,
            N3: 7,
            N4: 8
        }

        const maxCount = maxExercises[level] || 6

        // a) Seleccionar PRINCIPAL
        const principal = this.selectPrincipal(exercises)

        // Asegurar que principal tiene repRanges
        if (!principal || !principal.repRanges) {
            console.warn(`⚠️ Principal sin repRanges, usando fallback`)
            const fallback = this.getDefaultExercise()
            return this.selectStructure([fallback, ...exercises], dayPattern, phase, level)
        }

        // b) Seleccionar ACCESORIOS (2-3 según nivel)
        const accesorioCount = level === 'N1' ? 2 : level === 'N2' ? 2 : 3
        const accesorios = this.selectAccesorios(
            exercises.filter(e => e.id !== principal.id),
            accesorioCount,
            dayPattern
        )

        // c) Seleccionar CORE (especializado)
        const core = this.selectCore(dayPattern)

        // Helper: Obtener repsMin/Max de manera segura
        const getRepRange = (exercise, phase) => {
            const repRange = this.phaseToRepRange(phase)
            if (exercise.repRanges && exercise.repRanges[repRange]) {
                return {
                    min: exercise.repRanges[repRange].min || 6,
                    max: exercise.repRanges[repRange].max || 10
                }
            }
            return { min: 6, max: 10 }
        }

        const principalReps = getRepRange(principal, phase)

        return {
            dayPattern,
            phase,
            level,
            structure: {
                principal: {
                    exercise: principal,
                    repsMin: principalReps.min,
                    repsMax: principalReps.max,
                    series: this.getSeriesByPhase(phase, level)
                },
                accesorios: accesorios.map(ex => {
                    const exReps = getRepRange(ex, phase)
                    return {
                        exercise: ex,
                        repsMin: exReps.min,
                        repsMax: exReps.max,
                        series: this.getSeriesByPhase(phase, level) - 1
                    }
                }),
                core: {
                    exercise: core,
                    repsMin: core.recommendedReps?.min || 20,
                    repsMax: core.recommendedReps?.max || 40,
                    series: 2 // Core siempre 2-3 series
                }
            },
            summary: {
                totalExercises: 1 + accesorios.length + 1,
                totalSeries: this.getSeriesByPhase(phase, level) * 2 + 2,
                estimatedDurationMin: 45 + (accesorios.length * 5)
            }
        }
    }

    /**
     * Retorna un ejercicio por defecto cuando nada más funciona
     */
    getDefaultExercise() {
        return {
            id: 'barbell_back_squat',
            nameES: 'Sentadilla Trasera',
            nameEN: 'Barbell Back Squat',
            type: 'compound',
            primaryPattern: 'LEGS',
            primaryMuscles: ['quads', 'glutes'],
            secondaryMuscles: ['core'],
            difficulty: 'intermediate',
            complexity: 5,
            equipment: ['barbell', 'rack'],
            sncDemand: 'high',
            repRanges: {
                strength: { min: 3, max: 6 },
                hypertrophy: { min: 6, max: 10 },
                endurance: { min: 12, max: 15 }
            },
            recommendedReps: { min: 6, max: 10 },
            contraindications: [],
            safeInPregnancy: false,
            variants: []
        }
    }

    /**
     * Selecciona ejercicio principal (el más compuesto/pesado)
     */
    selectPrincipal(exercises) {
        if (exercises.length === 0) {
            // Fallback: retornar un ejercicio por defecto
            return this.getDefaultExercise()
        }

        // Priorizar compound > isolation
        const compounds = exercises.filter(ex => ex.type === 'compound')
        const candidates = compounds.length > 0 ? compounds : exercises

        // De los candidatos, el más complejo/pesado
        const selected = candidates.sort((a, b) => (b.complexity || 0) - (a.complexity || 0))[0]

        // Asegurar que tiene repRanges
        const result = selected || candidates[0] || exercises[0]

        if (!result || !result.repRanges) {
            return this.getDefaultExercise()
        }

        return result
    }

    /**
     * Selecciona ejercicios accesorios
     * Criterios: variación, grupos musculares secundarios, reducir SNC
     */
    selectAccesorios(exercises, count, dayPattern) {
        if (exercises.length === 0) {
            // Fallback: retornar ejercicios por defecto
            return Array(Math.min(count, 2)).fill({
                id: 'dumbbell_curl',
                nameES: 'Curl de Dumbbell',
                type: 'isolation',
                primaryMuscles: ['biceps'],
                difficulty: 'beginner',
                sncDemand: 'low',
                recommendedReps: { min: 8, max: 12 },
                repRanges: {
                    strength: { min: 6, max: 9 },
                    hypertrophy: { min: 8, max: 12 },
                    endurance: { min: 12, max: 15 }
                }
            })
        }

        if (exercises.length <= count) return exercises

        // Preferir exercises con bajo sncDemand
        const sorted = exercises.sort((a, b) => {
            // Priorizar: bajo SNC, variación, isolation
            const scoreA = (a.sncDemand === 'low' ? 10 : 5) + (a.type === 'isolation' ? 5 : 0)
            const scoreB = (b.sncDemand === 'low' ? 10 : 5) + (b.type === 'isolation' ? 5 : 0)
            return scoreB - scoreA
        })

        return sorted.slice(0, count)
    }

    /**
     * Selecciona ejercicio de CORE
     */
    selectCore(dayPattern) {
        // Buscar ejercicio especifico de CORE pattern
        const cores = Object.values(EXERCISE_DATABASE_V2).filter(
            ex => ex.primaryPattern === 'CORE'
        )

        // Si no hay, devolver el más disponible
        if (cores.length > 0) {
            return cores[Math.floor(Math.random() * cores.length)]
        }

        // Fallback definitivo
        return {
            id: 'plank',
            nameES: 'Plancha',
            nameEN: 'Plank',
            type: 'isometric',
            primaryPattern: 'CORE',
            primaryMuscles: ['core'],
            difficulty: 'beginner',
            complexity: 2,
            sncDemand: 'low',
            recommendedReps: { min: 20, max: 60 },
            repRanges: {
                strength: { min: 30, max: 60 },
                hypertrophy: { min: 20, max: 40 },
                endurance: { min: 45, max: 120 }
            }
        }
    }

    /**
     * Helper: Convierte fase a rango de reps
     */
    phaseToRepRange(phase) {
        const mapping = {
            'accumulation': 'hypertrophy',
            'high_accumulation': 'hypertrophy',
            'intensification': 'strength',
            'deload': 'hypertrophy',
            'consolidation': 'hypertrophy'
        }
        return mapping[phase] || 'hypertrophy'
    }

    /**
     * Helper: Series según fase y nivel
     */
    getSeriesByPhase(phase, level) {
        const seriesByPhase = {
            'accumulation': 3,
            'high_accumulation': 4,
            'intensification': 4,
            'deload': 2,
            'consolidation': 3
        }

        let series = seriesByPhase[phase] || 3

        // Ajustar por nivel
        if (level === 'N1') series = Math.max(2, series - 1)
        if (level === 'N4') series = Math.min(series + 1, 5)

        return series
    }

    /**
     * MÉTODO ALTERNATIVO: Seleccionar basado en RPE objetivo
     * Algunos coaches prefieren definir RPE primero
     */
    selectByRPEObjective(dayPattern, userProfile, targetRPE) {
        const exercises = this.filterByPattern(dayPattern)
        const safe = this.filterBySafety(exercises, userProfile)
        const appropriate = this.filterByDifficulty(safe, userProfile.level)

        // Si RPE es alta (9-10), preferir compounds
        // Si RPE es baja (5-6), es OK cualquiera

        if (targetRPE >= 8.5) {
            return appropriate.filter(ex => ex.sncDemand !== 'very_low')
        } else if (targetRPE <= 6) {
            return appropriate // Deload, todo es OK
        } else {
            return appropriate
        }
    }
}

export default ExerciseSelectorV2
