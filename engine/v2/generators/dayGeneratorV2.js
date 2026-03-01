/**
 * 📅 DAY GENERATOR V2
 * 
 * Genera un DÍA de entrenamiento COMPLETO con:
 * - Ejercicios seleccionados (principal, accesorios, core)
 * - Series calculadas
 * - Cargas reales basadas en 1RM y intensidad
 * - Reps según RPE
 * - Descansos
 */

import PeriodizationEngine from '../core/periodizationEngine.js'
import LoadCalculator from '../core/loadCalculator.js'
import ExerciseSelectorV2 from './exerciseSelectorV2.js'
import MathUtils from '../utils/mathUtils.js'

export class DayGeneratorV2 {

    constructor() {
        this.periodization = new PeriodizationEngine()
        this.loadCalc = new LoadCalculator()
        this.selector = new ExerciseSelectorV2()
    }

    /**
     * FUNCIÓN PRINCIPAL
     * Genera un día de entrenamiento completo
     * 
     * @param {Object} params - Parámetros
     * @param {string} params.dayType - Tipo día (PULL, PUSH, LEGS, BACK, METABOLICO)
     * @param {Object} params.userProfile - Perfil usuario
     * @param {Object} params.weekStructure - Estructura de semana (intensidad, RPE, etc)
     * @param {Array} params.previousExercises - Ejercicios previos (para evitar repetición)
     * 
     * @returns {Object} Día de entrenamiento completo
     */
    generateDay({
        dayType,
        dayNumber = 1,
        userProfile,
        weekStructure,
        previousExercises = []
    }) {

        try {
            // 1. SELECCIONAR EJERCICIOS
            const selection = this.selector.selectForDay(
                dayType,
                userProfile,
                weekStructure.phase,
                previousExercises
            )

            // 2. GENERAR BLO QUES
            const day = {
                number: dayNumber,
                type: dayType,
                phase: weekStructure.phase,
                intensityPercent: weekStructure.intensityPercent,
                rpe: weekStructure.rpe,
                volumeMultiplier: weekStructure.volumeMultiplier,

                // BLOQUE PRINCIPAL
                principalBlock: this.generateBlock(
                    'principal',
                    selection.structure.principal,
                    userProfile,
                    weekStructure
                ),

                // BLOQUES ACCESORIOS
                accesorioBlocks: selection.structure.accesorios.map((acc, idx) =>
                    this.generateBlock(
                        `accesorio_${idx + 1}`,
                        acc,
                        userProfile,
                        weekStructure
                    )
                ),

                // BLOQUE CORE
                coreBlock: this.generateBlock(
                    'core',
                    selection.structure.core,
                    userProfile,
                    weekStructure
                ),

                // METADATA
                metadata: {
                    totalExercises: selection.summary.totalExercises,
                    totalSeries: selection.summary.totalSeries,
                    estimatedDurationMin: this.estimateDuration(selection.summary)
                }
            }

            // 3. VALIDAR DAY
            this.validateDay(day)

            return day

        } catch (error) {
            console.error(`❌ Error generando día ${dayType}:`, error.message)
            throw error
        }
    }

    /**
     * Genera un BLOQUE de ejercicios
     * Un bloque = 1 ejercicio con sus series
     */
    generateBlock(blockType, exerciseStructure, userProfile, weekStructure) {
        const { exercise, repsMin, repsMax, series: seriesCount } = exerciseStructure

        // Estimar 1RM para este ejercicio
        const oneRM = this.periodization.estimate1RM(userProfile, exercise.id)

        // Generar series con cargas progresivas
        const sets = this.generateSeries(
            oneRM,
            repsMin,
            repsMax,
            seriesCount,
            weekStructure.intensityPercent,
            weekStructure.rpe
        )

        return {
            number: blockType === 'principal' ? 1 : blockType === 'core' ? 3 : 2,
            type: blockType,
            exercise: {
                id: exercise.id,
                nameEN: exercise.nameEN,
                nameES: exercise.nameES,
                primaryMuscles: exercise.primaryMuscles,
                secondaryMuscles: exercise.secondaryMuscles
            },
            sets,
            totalSeries: sets.length,
            totalVolume: this.calculateBlockVolume(sets),
            estimatedDurationMin: sets.length * 2.5, // ~2.5 min por serie incluye descanso
            notes: this.generateNotes(exercise, weekStructure.phase)
        }
    }

    /**
     * Genera SERIES (sets) de un ejercicio
     * Cada serie tiene: reps, carga, RPE, descanso
     * 
     * Serie 1: Más peso, menos reps
     * Serie 2-N: Mantenimiento o rampa descendente
     */
    generateSeries(oneRM, repsMin, repsMax, seriesCount, intensityPercent, rpe) {
        const sets = []

        // PROGRESIÓN DE SERIES
        // Estrategia: Rampa ascendente de intensidad
        const repProgression = this.generateRepProgression(repsMin, repsMax, seriesCount)

        for (let s = 1; s <= seriesCount; s++) {
            const reps = repProgression[s - 1]

            // Calcular carga progresiva (cada serie un poco más pesada)
            const intensityFactor = 0.95 + (0.02 * s) // +2% por serie
            const loadIntensity = intensityPercent * intensityFactor

            const load = this.loadCalc.calculateLoad({
                oneRM,
                intensityPercent: loadIntensity,
                reps,
                rpe,
                roundToPlates: true
            })

            sets.push({
                set: s,
                reps,
                loadKg: load.loadKg,
                percentOf1RM: load.validation.percentOf1RM,
                rpe,
                rir: load.rpeRIR,
                restSeconds: this.getRestByIntensity(loadIntensity),
                notes: s === 1 ? "Warm-up final / set up" : s === seriesCount ? "Última serie - máximo esfuerzo dentro de RPE" : ""
            })
        }

        return sets
    }

    /**
     * Genera progresión de reps para una serie
     * Series con rampa descendente: 12 > 10 > 8 > 8
     * O rampa ascendente: 5 > 8 > 10 > 12
     */
    generateRepProgression(repsMin, repsMax, seriesCount) {
        const progression = []

        // Estrategia: Empezar conservador, terminar fuerte
        const repStep = (repsMax - repsMin) / (seriesCount - 1)

        for (let i = 0; i < seriesCount; i++) {
            progression.push(
                Math.round(repsMin + repStep * i)
            )
        }

        return progression
    }

    /**
     * Calcula descanso según intensidad
     */
    getRestByIntensity(intensityPercent) {
        if (intensityPercent >= 85) return 240  // 4 min - fuerza/intenso
        if (intensityPercent >= 75) return 180  // 3 min - hipertrofia pesada
        if (intensityPercent >= 65) return 120  // 2 min - hipertrofia
        return 60                                // 1 min - accesorios ligeros
    }

    /**
     * Calcula volumen total de un bloque
     */
    calculateBlockVolume(sets) {
        return sets.reduce((sum, set) => sum + (set.reps * set.loadKg), 0)
    }

    /**
     * Estima duración del día
     */
    estimateDuration(summary) {
        const minPerExercise = 8
        const exercisesTime = summary.totalExercises * minPerExercise

        // Aproximación: 3 min por serie (incl. descanso)
        const seriesTime = (summary.totalSeries * 2.5)

        return Math.round(exercisesTime + seriesTime)
    }

    /**
     * Genera notas contextuales por ejercicio y fase
     */
    generateNotes(exercise, phase) {
        const phaseNotes = {
            accumulation: "Acumular volumen - prioriza técnica",
            high_accumulation: "Máximo volumen - mantén forma",
            intensification: "Pesos pesados - máxima atención a forma",
            deload: "Recuperación activa - muy fácil",
            consolidation: "Consolidar ganancias - calidad"
        }

        const note = phaseNotes[phase] || ""
        const equipment = exercise.equipment || ['equipment']
        const equipmentNote = Array.isArray(equipment) ? equipment.join(", ") : "equipment"

        return `${note}. Equipo: ${equipmentNote}`
    }

    /**
     * Valida que el día generado respete límites NICROSS
     */
    validateDay(day) {
        const errors = []

        // Máximo 8 ejercicios
        if (day.metadata.totalExercises > 8) {
            errors.push(`Demasiados ejercicios: ${day.metadata.totalExercises} (max: 8)`)
        }

        // Máximo 22 series
        if (day.metadata.totalSeries > 22) {
            errors.push(`Demasiadas series: ${day.metadata.totalSeries} (max: 22)`)
        }

        // Duración máx 65 min
        if (day.metadata.estimatedDurationMin > 65) {
            errors.push(`Sesión muy larga: ${day.metadata.estimatedDurationMin} min (max: 65)`)
        }

        if (errors.length > 0) {
            console.warn("⚠️ Validación de día:", errors)
        }

        return {
            valid: errors.length === 0,
            errors
        }
    }

    /**
     * MÉTODO ALTERNATIVO: Generar día por RPE
     * En lugar de usar estructura fija, definir RPE y dejar que calcule todo
     */
    generateDayByRPE({ dayType, userProfile, rpe }) {
        // Esta es una alternativa más flexible
        // Útil para entrenamientos reactivos

        return this.generateDay({
            dayType,
            userProfile,
            weekStructure: {
                phase: 'accumulation',
                intensityPercent: this.rpeToIntensity(rpe),
                rpe,
                volumeMultiplier: 1.0
            }
        })
    }

    /**
     * Helper: Convierte RPE a porcentaje de intensidad
     */
    rpeToIntensity(rpe) {
        const mapping = {
            5: 0.60,
            6: 0.65,
            7: 0.72,
            8: 0.80,
            9: 0.87,
            10: 0.95
        }
        return mapping[Math.round(rpe)] || 0.72
    }
}

export default DayGeneratorV2
