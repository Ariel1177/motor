/**
 * 📊 VOLUME VALIDATOR V2
 * 
 * Valida que el volumen total respete límites NICROSS
 * 
 * Límites por nivel y grupo muscular por semana:
 * N1 (Principiante): 8-12 series
 * N2 (Inicial): 10-15 series
 * N3 (Intermedio): 12-18 series
 * N4 (Avanzado): 14-20 series
 */

export class VolumeValidator {

    /**
     * Límites de volumen según nivel NICROSS
     */
    VOLUME_LIMITS = {
        N1: {
            minSeriesPerMuscle: 8,
            maxSeriesPerMuscle: 12,
            maxExercisesPerSession: 6,
            maxSeriesPerSession: 18,
            maxSessionDurationMin: 50
        },
        N2: {
            minSeriesPerMuscle: 10,
            maxSeriesPerMuscle: 15,
            maxExercisesPerSession: 7,
            maxSeriesPerSession: 20,
            maxSessionDurationMin: 60
        },
        N3: {
            minSeriesPerMuscle: 12,
            maxSeriesPerMuscle: 18,
            maxExercisesPerSession: 8,
            maxSeriesPerSession: 22,
            maxSessionDurationMin: 65
        },
        N4: {
            minSeriesPerMuscle: 14,
            maxSeriesPerMuscle: 20,
            maxExercisesPerSession: 8,
            maxSeriesPerSession: 24,
            maxSessionDurationMin: 75
        }
    }

    /**
     * Grupos musculares principales
     */
    MUSCLE_GROUPS = {
        "glutes": ["sentadilla", "hip_thrust", "peso_muerto", "desplante"],
        "hamstrings": ["peso_muerto", "rumana_muerto", "curl_sentado", "curl_nórdico"],
        "quads": ["sentadilla", "prensa_pierna", "ext_cuádriceps", "leg_press"],
        "chest": ["press_banca", "press_inclinado", "vuelo", "dips"],
        "back": ["dominadas", "remo", "jalón_dorsal", "peso_muerto"],
        "shoulders": ["press_militar", "elevaciones", "fondos"],
        "biceps": ["curl_barra", "curl_alterno", "curl_inclinado"],
        "triceps": ["dips", "ext_tríceps", "press_estrecho", "patada_tríceps"],
        "core": ["plancha", "pallof", "ab_wheel", "dead_bug"]
    }

    /**
     * Valida volumen total de una semana de entrenamiento
     * 
     * @param {Object} week - Semana con todos los días
     * @param {string} level - Nivel usuario (N1-N4)
     * @param {string} phase - Fase del mesociclo
     * 
     * @returns {Object} Validación completa con warnings y errores
     */
    validateWeekVolume(week, level, phase) {
        const limits = this.VOLUME_LIMITS[level]
        if (!limits) throw new Error(`Nivel inválido: ${level}`)

        // Calcular volumen por grupo muscular
        const volumeByMuscle = this.calculateVolumeByMuscle(week)

        // Validar cada grupo muscular
        const muscleErrors = []
        const muscleWarnings = []

        for (const [muscle, series] of Object.entries(volumeByMuscle)) {
            if (series < limits.minSeriesPerMuscle) {
                muscleWarnings.push({
                    muscle,
                    series,
                    issue: `Volumen BAJO`,
                    expected: `${limits.minSeriesPerMuscle}-${limits.maxSeriesPerMuscle}`,
                    severity: "warning"
                })
            }

            if (series > limits.maxSeriesPerMuscle) {
                muscleErrors.push({
                    muscle,
                    series,
                    issue: `Volumen ALTO - Exceso de estrés`,
                    expected: `${limits.minSeriesPerMuscle}-${limits.maxSeriesPerMuscle}`,
                    severity: "error"
                })
            }
        }

        // Validar límites por sesión
        const sessionErrors = []
        let totalWeekSeries = 0

        for (const day of week.days || []) {
            const dayVolume = this.calculateDayVolume(day)
            totalWeekSeries += dayVolume.totalSeries

            if (dayVolume.totalSeries > limits.maxSeriesPerSession) {
                sessionErrors.push({
                    day: dayVolume.dayName,
                    series: dayVolume.totalSeries,
                    issue: `Sesión muy voluminosa`,
                    max: limits.maxSeriesPerSession,
                    severity: "error"
                })
            }

            if (dayVolume.exerciseCount > limits.maxExercisesPerSession) {
                sessionErrors.push({
                    day: dayVolume.dayName,
                    exercises: dayVolume.exerciseCount,
                    issue: `Demasiados ejercicios`,
                    max: limits.maxExercisesPerSession,
                    severity: "error"
                })
            }
        }

        // Resumen final
        return {
            valid: muscleErrors.length === 0 && sessionErrors.length === 0,
            level,
            phase,
            summary: {
                totalSeriesWeek: totalWeekSeries,
                volumeByMuscle,
                limits,
                isDeload: phase === "deload"
            },
            muscleValidation: {
                errors: muscleErrors,
                warnings: muscleWarnings
            },
            sessionValidation: {
                errors: sessionErrors
            },
            recommendations: this.generateRecommendations(
                volumeByMuscle,
                limits,
                level,
                phase
            )
        }
    }

    /**
     * Calcula volumen (series) por grupo muscular en una semana
     */
    calculateVolumeByMuscle(week) {
        const volumeMap = {}

        // Inicializar todos los grupos
        for (const muscle in this.MUSCLE_GROUPS) {
            volumeMap[muscle] = 0
        }

        // Iterar sobre días
        if (!week.days) return volumeMap

        for (const day of week.days) {
            if (!day.exercises) continue

            for (const exercise of day.exercises) {
                const seriesCount = exercise.sets ? exercise.sets.length : 1

                // Asignar a grupos musculares
                for (const [muscle, keywords] of Object.entries(this.MUSCLE_GROUPS)) {
                    const exerciseName = exercise.name?.toLowerCase() || ""
                    if (keywords.some(k => exerciseName.includes(k.toLowerCase()))) {
                        volumeMap[muscle] += seriesCount
                    }
                }
            }
        }

        return volumeMap
    }

    /**
     * Calcula volumen de una sesión
     */
    calculateDayVolume(day) {
        const exercises = day.exercises || []
        const totalSeries = exercises.reduce((sum, ex) => sum + (ex.sets ? ex.sets.length : 1), 0)

        return {
            dayName: day.type || day.name || "Unknown",
            exerciseCount: exercises.length,
            totalSeries,
            estimatedDurationMin: exercises.length * 8 + totalSeries * 2
        }
    }

    /**
     * Valida estructura mínima de mesociclo (N1+)
     */
    validateMesocycleStructure(mesocycle, level) {
        const errors = []
        const warnings = []

        // Verificar que existe deload
        const hasDeload = mesocycle.weeks.some(w => w.phase === "deload")
        if (!hasDeload) {
            errors.push("CRÍTICO: Falta semana de DELOAD - obligatorio en NICROSS")
        }

        // Verificar fase de acumulación
        const hasAccumulation = mesocycle.weeks.some(w =>
            w.phase === "accumulation" || w.phase === "high_accumulation"
        )
        if (!hasAccumulation) {
            errors.push("Falta fase de acumulación")
        }

        // Verificar fase de intensificación
        const hasIntensification = mesocycle.weeks.some(w => w.phase === "intensification")
        if (mesocycle.duration >= 5 && !hasIntensification) {
            warnings.push("Se recomienda fase de intensificación en mesociclos largos")
        }

        // Validar que cada semana tiene dias
        for (let w = 0; w < mesocycle.weeks.length; w++) {
            const week = mesocycle.weeks[w]
            if (!week.days || week.days.length === 0) {
                errors.push(`Semana ${w + 1}: Sin días de entrenamiento`)
            }
        }

        return {
            valid: errors.length === 0,
            errors,
            warnings
        }
    }

    /**
     * Valida frecuencia (días por semana)
     */
    validateFrequency(frequency, level) {
        const maxFrequency = {
            N1: 3,
            N2: 4,
            N3: 5,
            N4: 6
        }

        const max = maxFrequency[level] || 4

        if (frequency > max) {
            return {
                valid: false,
                error: `Frecuencia ${frequency} es muy alta para ${level}. Máximo: ${max}`,
                recommendation: `Reducir a ${max} días/semana o mejorar nivel`
            }
        }

        if (frequency < 2) {
            return {
                valid: false,
                error: `Frecuencia ${frequency} es muy baja. Mínimo: 2`,
                recommendation: "Aumentar a al menos 2 días/semana"
            }
        }

        return {
            valid: true,
            frequency,
            level,
            message: `Frecuencia ${frequency} días/semana es válida para ${level}`
        }
    }

    /**
     * Genera recomendaciones para optimizar volumen
     */
    generateRecommendations(volumeByMuscle, limits, level, phase) {
        const recommendations = []

        for (const [muscle, series] of Object.entries(volumeByMuscle)) {
            if (series === 0) {
                recommendations.push({
                    muscle,
                    recommendation: "👀 CERO VOLUMEN - Agregar ejercicios para este grupo"
                })
            } else if (series < limits.minSeriesPerMuscle) {
                const deficit = limits.minSeriesPerMuscle - series
                recommendations.push({
                    muscle,
                    recommendation: `⬆️ Agregar ${deficit} series más de ${muscle}`,
                    current: series,
                    target: limits.minSeriesPerMuscle
                })
            } else if (series > limits.maxSeriesPerMuscle) {
                const excess = series - limits.maxSeriesPerMuscle
                recommendations.push({
                    muscle,
                    recommendation: `⬇️ Reducir ${excess} series de ${muscle}`,
                    current: series,
                    target: limits.maxSeriesPerMuscle
                })
            }
        }

        if (recommendations.length === 0) {
            recommendations.push({
                status: "✅ VOLUMEN ÓPTIMO",
                message: `Sistema bien balanceado para ${level} en fase ${phase}`
            })
        }

        return recommendations
    }

    /**
     * Calcula carga total del mesociclo
     * Useful para comparar mesociclos
     */
    calculateMesocycleTotalVolume(mesocycle) {
        let totalVolume = 0
        let totalExercises = 0
        let totalSessions = 0

        for (const week of mesocycle.weeks) {
            for (const day of week.days || []) {
                totalSessions++
                for (const exercise of day.exercises || []) {
                    totalExercises++
                    const serieCount = exercise.sets ? exercise.sets.length : 1
                    totalVolume += serieCount
                }
            }
        }

        return {
            totalVolume,
            totalExercises,
            totalSessions,
            averageSeriesPerSession: (totalVolume / totalSessions).toFixed(1),
            averageExercisesPerSession: (totalExercises / totalSessions).toFixed(1)
        }
    }
}

export default VolumeValidator
