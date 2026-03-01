/**
 * 📆 WEEK GENERATOR V2
 * 
 * Genera una SEMANA DE ENTRENAMIENTO completa
 * 
 * CRÍTICO: Respeta la FRECUENCIA del usuario
 * - Frecuencia 3: LEGS, PULL, PUSH (Full Body 3x)
 * - Frecuencia 4: LEGS, PULL, PUSH, METABOLICO
 * - Frecuencia 5: LEGS, PULL, PUSH, BACK, METABOLICO
 * - Frecuencia 6: LEGS, LEGS, PULL, PUSH, BACK, METABOLICO
 */

import DayGeneratorV2 from './dayGeneratorV2.js'
import PeriodizationEngine from '../core/periodizationEngine.js'
import VolumeValidator from '../core/volumeValidator.js'

export class WeekGeneratorV2 {

    constructor() {
        this.dayGenerator = new DayGeneratorV2()
        this.periodization = new PeriodizationEngine()
        this.volumeValidator = new VolumeValidator()
    }

    // ═══════════════════════════════════════════════════════════
    // FUNCIÓN PRINCIPAL
    // ═══════════════════════════════════════════════════════════

    generateWeek({
        weekNumber = 1,
        userProfile,
        periodizationScheme,
        exerciseDatabase,
        mesocycleConfig
    }) {

        try {
            // 1. OBTENER METADATA DE LA SEMANA
            const weekMeta = this.getWeekMetadata(
                weekNumber,
                periodizationScheme
            )

            // 2. SELECCIONAR PATRONES por FRECUENCIA
            const dayPatterns = this.selectDayPatterns(
                userProfile.frequency,
                weekNumber
            )

            console.log(`📆 Semana ${weekNumber} (${weekMeta.phase}): ${dayPatterns.length} días`)

            // 3. GENERAR CADA DÍA
            const days = []
            let allExercisesUsed = []

            for (let i = 0; i < dayPatterns.length; i++) {
                const dayType = dayPatterns[i]

                const day = this.dayGenerator.generateDay({
                    dayType,
                    dayNumber: i + 1,
                    userProfile,
                    weekStructure: weekMeta,
                    previousExercises: allExercisesUsed
                })

                days.push(day)

                // Actualizar ejercicios usados (para evitar repetición innecesaria)
                allExercisesUsed = allExercisesUsed.concat(
                    day.principalBlock.exercise.id,
                    ...day.accesorioBlocks.map(b => b.exercise.id),
                    day.coreBlock.exercise.id
                )
            }

            // 4. CALCULAR ESTADÍSTICAS
            const stats = this.calculateWeekStats(days, userProfile)

            // 5. BUILD WEEK OBJECT
            const week = {
                number: weekNumber,
                phase: weekMeta.phase,
                phaseName: weekMeta.phaseName,
                intensityPercent: weekMeta.intensityPercent,
                rpe: weekMeta.rpe,
                volumeMultiplier: weekMeta.volumeMultiplier,
                frequency: {
                    planned: userProfile.frequency,
                    actual: days.length,
                    patterns: dayPatterns
                },
                days,
                statistics: stats,
                validation: this.validateWeek(days, stats, userProfile)
            }

            return week

        } catch (error) {
            console.error(`❌ Error generando semana ${weekNumber}:`, error.message)
            throw error
        }
    }

    // ═══════════════════════════════════════════════════════════
    // SELECCIÓN DE PATRONES (CRÍTICO: Por FRECUENCIA)
    // ═══════════════════════════════════════════════════════════

    /**
     * Selecciona qué PATRONES entrenar cada día según FRECUENCIA
     * ESTO ES FUNDAMENTAL: Determina la estructura de la semana
     */
    selectDayPatterns(frequency, weekNumber) {
        const patterns = {
            3: [
                // Full Body 3x (Clásico)
                ['LEGS', 'PUSH', 'PULL'],
            ],
            4: [
                // Upper/Lower + Metabolico
                ['LEGS', 'PUSH', 'PULL', 'METABOLICO'],
            ],
            5: [
                // PPL + BACK + Metabolico
                ['PUSH', 'PULL', 'LEGS', 'BACK', 'METABOLICO'],
            ],
            6: [
                // Dos LEGS + completo
                ['LEGS', 'PUSH', 'PULL', 'BACK', 'LEGS', 'METABOLICO'],
            ]
        }

        const selected = patterns[frequency]?.[0] || patterns[3][0]

        // Shuffle opciones para variabilidad (mantener patrón pero variar orden)
        return this.shufflePatternsForVariety(selected, weekNumber)
    }

    /**
     * Varía el orden de patrones para mantener interés
     * Pero mantiene FRECUENCIA y patrones fijos
     */
    shufflePatternsForVariety(patterns, weekNumber) {
        // Estrategia: Rotar patrón ligeramente cada 2 semanas
        if (weekNumber % 2 === 0) {
            // Semanas pares: rotar inicio
            return [patterns[1], ...patterns.slice(2), patterns[0]]
        }
        return patterns
    }

    // ═══════════════════════════════════════════════════════════
    // METADATA POR SEMANA
    // ═══════════════════════════════════════════════════════════

    /**
     * Obtiene metadata para cada semana
     * Mapeo: Week# → Phase → Intensidad%, RPE, volumen
     */
    getWeekMetadata(weekNumber, periodizationScheme) {
        // Usar esquema de periodización o defaults
        const phase = periodizationScheme?.phases?.[weekNumber - 1]
            || this.getDefaultPhase(weekNumber)

        return {
            phase: phase.phase || 'accumulation',
            phaseName: phase.phaseName || 'Acumulación',
            intensityPercent: phase.intensityPercent || 0.70,
            rpe: phase.rpe || 7,
            volumeMultiplier: phase.volumeMultiplier || 1.0,
            description: phase.description || ""
        }
    }

    /**
     * Fases por defecto si no hay esquema
     */
    getDefaultPhase(weekNumber) {
        const phases = {
            1: {
                phase: 'accumulation',
                phaseName: 'Acumulación I',
                intensityPercent: 0.70,
                rpe: 7,
                volumeMultiplier: 1.0,
                description: 'Establecer base de volumen'
            },
            2: {
                phase: 'accumulation',
                phaseName: 'Acumulación I',
                intensityPercent: 0.70,
                rpe: 7,
                volumeMultiplier: 1.0,
                description: 'Mantener volumen'
            },
            3: {
                phase: 'high_accumulation',
                phaseName: 'Acumulación II',
                intensityPercent: 0.75,
                rpe: 8,
                volumeMultiplier: 1.2,
                description: 'Pico de volumen'
            },
            4: {
                phase: 'deload',
                phaseName: 'Descarga',
                intensityPercent: 0.60,
                rpe: 5,
                volumeMultiplier: 0.6,
                description: 'Recuperación activa'
            },
            5: {
                phase: 'intensification',
                phaseName: 'Intensificación',
                intensityPercent: 0.80,
                rpe: 8,
                volumeMultiplier: 0.9,
                description: 'Aumentar intensidad'
            },
            6: {
                phase: 'consolidation',
                phaseName: 'Consolidación',
                intensityPercent: 0.82,
                rpe: 8,
                volumeMultiplier: 0.8,
                description: 'Consolidar ganancias'
            }
        }

        return phases[weekNumber] || phases[1]
    }

    // ═══════════════════════════════════════════════════════════
    // ESTADÍSTICAS
    // ═══════════════════════════════════════════════════════════

    /**
     * Calcula estadísticas de la semana
     */
    calculateWeekStats(days, userProfile) {
        const stats = {
            totalDays: days.length,
            totalExercises: 0,
            totalSeries: 0,
            totalVolume: 0, // kg × reps
            estimatedDurationMin: 0,
            averageSessionDuration: 0,
            muscleGroupVolume: {},
            intensityDistribution: {
                light: 0,
                moderate: 0,
                heavy: 0
            }
        }

        // Recorrer días
        for (const day of days) {
            stats.totalExercises += day.metadata.totalExercises
            stats.totalSeries += day.metadata.totalSeries
            stats.estimatedDurationMin += day.metadata.estimatedDurationMin

            // Volumen por bloque
            stats.totalVolume += day.principalBlock.totalVolume
            day.accesorioBlocks.forEach(b => {
                stats.totalVolume += b.totalVolume
            })
            stats.totalVolume += day.coreBlock.totalVolume

            // Distribuir por músculos
            this.updateMuscleVolume(
                stats.muscleGroupVolume,
                day.principalBlock.exercise
            )
        }

        stats.averageSessionDuration = Math.round(
            stats.estimatedDurationMin / stats.totalDays
        )

        return stats
    }

    /**
     * Actualiza volumen acumulado por grupo muscular
     */
    updateMuscleVolume(muscleMap, exercise) {
        for (const muscle of exercise.primaryMuscles || []) {
            muscleMap[muscle] = (muscleMap[muscle] || 0) + 1
        }
    }

    // ═══════════════════════════════════════════════════════════
    // VALIDACIÓN
    // ═══════════════════════════════════════════════════════════

    /**
     * Valida que TODA la semana respete límites
     */
    validateWeek(days, stats, userProfile) {
        const warnings = []
        const errors = []

        // ✓ Validación de frecuencia
        if (days.length !== userProfile.frequency) {
            warnings.push(
                `Frecuencia: Se generaron ${days.length} días pero usuario tiene ${userProfile.frequency}`
            )
        }

        // ✓ Volumen semanal máximo
        const maxVolume = stats.totalSeries * 50 // Estimación
        if (stats.totalVolume > maxVolume * 1.5) {
            warnings.push(`Volumen extremadamente alto: ${stats.totalVolume}`)
        }

        // ✓ Duración máxima (65 min por sesión)
        const maxDurationPerDay = 65
        const longDays = days.filter(d => d.metadata.estimatedDurationMin > maxDurationPerDay)
        if (longDays.length > 0) {
            errors.push(
                `${longDays.length} sesiones exceden 65 min: ${longDays.map(d => d.metadata.estimatedDurationMin + ' min').join(', ')
                }`
            )
        }

        // ✓ Series máximas por día
        const maxSeriesPerDay = 22
        const heavyDays = days.filter(d => d.metadata.totalSeries > maxSeriesPerDay)
        if (heavyDays.length > 0) {
            errors.push(
                `${heavyDays.length} sesiones exceden 22 series`
            )
        }

        // ✓ Repetición de ejercicios
        const exerciseFrequency = this.calculateExerciseFrequency(days)
        const overusedExercises = Object.entries(exerciseFrequency)
            .filter(([, freq]) => freq > 3)
            .map(([ex]) => ex)

        if (overusedExercises.length > 0) {
            warnings.push(
                `Ejercicios repetidos >3 veces: ${overusedExercises.join(', ')}`
            )
        }

        return {
            valid: errors.length === 0,
            warnings,
            errors
        }
    }

    /**
     * Cuenta frecuencia de ejecutable
     */
    calculateExerciseFrequency(days) {
        const freq = {}

        for (const day of days) {
            const exercises = [
                day.principalBlock.exercise.id,
                ...day.accesorioBlocks.map(b => b.exercise.id),
                day.coreBlock.exercise.id
            ]

            for (const ex of exercises) {
                freq[ex] = (freq[ex] || 0) + 1
            }
        }

        return freq
    }

    // ═══════════════════════════════════════════════════════════
    // UTILIDADES
    // ═══════════════════════════════════════════════════════════

    /**
     * Genera una semana de ejemplo (DEBUG)
     */
    static generateExample() {
        const generator = new WeekGeneratorV2()

        const userProfile = {
            frequency: 4,
            level: 'N2',
            goals: 'hypertrophy',
            equipment: ['barbell', 'dumbbell', 'machine']
        }

        return generator.generateWeek({
            weekNumber: 1,
            userProfile,
            periodizationScheme: null,
            exerciseDatabase: {}
        })
    }
}

export default WeekGeneratorV2
