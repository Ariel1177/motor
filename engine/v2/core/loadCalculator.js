/**
 * 🎯 LOAD CALCULATOR V2
 * 
 * Motor que calcula cargas REALES basadas en:
 * - 1RM estimado
 * - Porcentaje de intensidad
 * - RPE (Rate of Perceived Exertion)
 * - Reps objetivo
 * 
 * Este es el motor que FIX el problema crítico:
 * NO más pesos hardcoded (80kg, 85kg)
 * AHORA: Cálculos matemáticos precisos por usuario
 */

export class LoadCalculator {

    /**
     * FUNCIÓN PRINCIPAL: Calcula carga para una serie
     * 
     * @param {Object} params - Parámetros
     * @param {number} params.oneRM - 1RM estimado del usuario
     * @param {number} params.intensityPercent - Intensidad objetivo (70-90)
     * @param {number} params.reps - Reps objetivo
     * @param {number} params.rpe - RPE objetivo (5-10)
     * @param {boolean} params.roundToPlates - Redondear a placas (default: true)
     * 
     * @returns {Object} Carga calculada con metadata
     */
    calculateLoad({
        oneRM,
        intensityPercent,
        reps = 8,
        rpe = 10,
        roundToPlates = true
    }) {

        if (!oneRM || oneRM <= 0) {
            throw new Error("1RM inválido o no proporcionado")
        }

        // 1. APLICAR PORCENTAJE DE INTENSIDAD
        const intensityLoad = oneRM * (intensityPercent / 100)

        // 2. AJUSTAR POR RPE (si el usuario no va al fallo)
        const rpeAdjustedLoad = this.adjustByRPE(intensityLoad, reps, rpe)

        // 3. REDONDEAR A PLACAS (2.5kg o 1.25kg)
        const finalLoad = roundToPlates ?
            this.roundToPlates(rpeAdjustedLoad) :
            Math.round(rpeAdjustedLoad * 100) / 100

        // 4. VALIDAR CARGA
        const validation = this.validateLoad(finalLoad, oneRM)

        return {
            loadKg: finalLoad,
            formula: `1RM(${oneRM}kg) × ${intensityPercent}% × RPE(${rpe}/10)`,
            calculations: {
                step1_intensity: Math.round(intensityLoad * 100) / 100,
                step2_rpeAdjusted: Math.round(rpeAdjustedLoad * 100) / 100,
                step3_rounded: finalLoad
            },
            percentageOf1RM: Math.round((finalLoad / oneRM) * 100),
            rpeRIR: 10 - rpe, // Reps In Reserve
            validation
        }
    }

    /**
     * Ajusta carga por RPE
     * 
     * Si RPE = 10: El usuario va al fallo (sin ajuste)
     * Si RPE = 9: Deja 1 rep en la reserva
     * Si RPE = 8: Deja 2 reps en la reserva
     * etc.
     */
    adjustByRPE(baseLoad, reps, targetRPE) {
        const rirRequired = 10 - targetRPE

        if (rirRequired === 0) {
            // RPE 10: va al fallo
            return baseLoad
        }

        // Fórmula adaptada de Epley
        // Si el usuario quiere dejar X reps en reserva, reducir carga
        const adjustment = 1 - (rirRequired * 0.03) // Aproximadamente 3% menos por RIR
        return baseLoad * adjustment
    }

    /**
     * Redondea a placas disponibles
     * Prioridad: 2.5kg > 1.25kg > simples
     */
    roundToPlates(weight) {
        // Redondear a 2.5kg (placa estándar)
        return Math.round(weight / 2.5) * 2.5
    }

    /**
     * Valida que la carga calculada sea sensata
     */
    validateLoad(load, oneRM) {
        const percentOf1RM = (load / oneRM) * 100
        const warnings = []
        const errors = []

        if (load <= 0) {
            errors.push("Carga debe ser positiva")
        }

        if (percentOf1RM > 95) {
            errors.push("Carga muy cercana a 1RM - riesgo de lesión")
        }

        if (percentOf1RM < 30) {
            warnings.push("Carga muy baja - poco estímulo")
        }

        if (load > oneRM * 1.1) {
            errors.push("Carga excede 1RM - error en cálculo")
        }

        return {
            valid: errors.length === 0,
            errors,
            warnings,
            percentOf1RM: Math.round(percentOf1RM)
        }
    }

    /**
     * FUNCIÓN ALTERNATIVA: Calcula reps máximas posibles
     * Dado: Peso levantado, Reps hechas, 1RM
     * Retorna: Rueda de ejercicio (1RM, 95%, 90%, 85%, etc)
     */
    generateExerciseWheel(oneRM, incrementPercent = 5) {
        const wheel = []

        for (let intensity = 100; intensity >= 50; intensity -= incrementPercent) {
            const load = oneRM * (intensity / 100)

            wheel.push({
                intensityPercent: intensity,
                loadKg: this.roundToPlates(load),
                estimatedReps: this.estimateRepsAtIntensity(oneRM, load)
            })
        }

        return wheel
    }

    /**
     * Estima reps máximas a una intensidad dada
     * Fórmula de Brzycki
     */
    estimateRepsAtIntensity(oneRM, load) {
        if (load >= oneRM) return 1

        // Brzycki: Reps = 36 / (37 - 36w/1RM)
        const reps = 36 / (37 - (36 * load) / oneRM)
        return Math.max(1, Math.round(reps))
    }

    /**
     * Calcula progresión de cargas entre semanas
     * Ejemplo: Semana 1 @ 75% → Semana 2 @ 78% → etc
     */
    generateWeeklyProgression(
        oneRM,
        reps,
        startIntensity,
        endIntensity,
        weeks,
        rpe = 10
    ) {
        const progression = []
        const intensityStep = (endIntensity - startIntensity) / (weeks - 1)

        for (let w = 0; w < weeks; w++) {
            const weekIntensity = startIntensity + (intensityStep * w)

            const load = this.calculateLoad({
                oneRM,
                intensityPercent: weekIntensity,
                reps,
                rpe,
                roundToPlates: true
            })

            progression.push({
                week: w + 1,
                intensityPercent: Math.round(weekIntensity),
                loadKg: load.loadKg,
                reps,
                rpe
            })
        }

        return progression
    }

    /**
     * 🔥 PROGRESIÓN DOBLE PROGRESIÓN
     * 
     * Sistema: Si logras todas las reps con RPE < 8:
     * - Siguiente sesión: Mismo peso, +1 rep
     * - Cuando llegas a 12 reps: Aumenta peso 2-5%
     */
    doubleProgression(
        currentLoad,
        currentReps,
        repsGoal,
        oneRM,
        progressionPercent = 2.5
    ) {
        const repsReached = currentReps

        if (repsReached >= repsGoal) {
            // Aumentar peso
            const newLoad = currentLoad * (1 + progressionPercent / 100)
            return {
                strategy: "AUMENTAR CARGA",
                newLoadKg: this.roundToPlates(newLoad),
                newReps: 6, // Volver a 6 reps
                percentIncrease: progressionPercent,
                reasoning: `Alcanzaste ${repsReached} reps - hora de aumentar peso`
            }
        } else {
            // Mantener peso, agregar reps
            return {
                strategy: "AGREGAR REPS",
                newLoadKg: currentLoad,
                newReps: repsReached + 1,
                reasoning: `${repsReached} reps conseguidas - próxima sesión: ${repsReached + 1} reps`
            }
        }
    }

    /**
     * MÉTODO DE COEFICIENTES para variantes de ejercicios
     * 
     * Algunos ejercicios son más fáciles/difíciles
     * Ej: Sentadilla frontal = 75% de sentadilla trasera
     */
    applyExerciseCoefficient(baseLoad, fromExercise, toExercise) {
        const coefficients = {
            "deadlift_conventional_to_deadlift_sumo": 0.95,
            "deadlift_conventional_to_deadlift_trap_bar": 1.05,
            "squat_back_to_squat_front": 0.75,
            "bench_press_to_bench_incline": 0.80,
            "bench_press_to_close_grip": 1.05,
            "pull_up_to_lat_pulldown": 0.70,
            "pull_up_to_assisted_pull_up": 1.25
        }

        const key = `${fromExercise}_to_${toExercise}`
        const coefficient = coefficients[key] || 1.0

        return {
            baseLoad,
            coefficient,
            adjustedLoad: this.roundToPlates(baseLoad * coefficient),
            reasoning: `Ajuste de ${((coefficient - 1) * 100).toFixed(1)}% para variante`
        }
    }

    /**
     * Genera tabla de cargas para una mesociclo completo
     * Retorna: Matriz de semanas × días × ejercicios
     */
    generateMesocycleLoadTable(userProfile, exerciseList, periodization) {
        const table = {}

        for (let week of periodization.weeks) {
            table[`week_${week.week}`] = {}

            for (let exercise of exerciseList) {
                const oneRM = exercise.estimatedOneRM || userProfile.knownMaxes[exercise.id]

                const weekLoad = this.calculateLoad({
                    oneRM,
                    intensityPercent: week.intensityPercent,
                    reps: exercise.defaultReps || 8,
                    rpe: week.rpe,
                    roundToPlates: true
                })

                table[`week_${week.week}`][exercise.id] = {
                    exerciseName: exercise.name,
                    loadKg: weekLoad.loadKg,
                    reps: exercise.defaultReps || 8,
                    percentOf1RM: Math.round((weekLoad.loadKg / oneRM) * 100),
                    rpe: week.rpe
                }
            }
        }

        return table
    }

    /**
     * MÉTODO NUEVO: Estima 1RMs de usuario basado en perfil
     * 
     * @param {Object} userProfile - Perfil del usuario
     * @returns {Object} 1RMs estimados para ejercicios principales
     */
    estimateUserMaxes(userProfile) {
        const bodyweight = userProfile.weight || 70
        const level = userProfile.level || 'N2'
        const sex = userProfile.sex || 'M'

        // Referentes de fuerza por nivel (como múltiplos del peso corporal)
        const strengthStandards = {
            N1: {
                squat: 1.0,
                benchPress: 0.75,
                deadlift: 1.25,
                militaryPress: 0.5,
                barbellRow: 1.0
            },
            N2: {
                squat: 1.5,
                benchPress: 1.0,
                deadlift: 1.75,
                militaryPress: 0.75,
                barbellRow: 1.25
            },
            N3: {
                squat: 2.0,
                benchPress: 1.25,
                deadlift: 2.5,
                militaryPress: 1.0,
                barbellRow: 1.5
            },
            N4: {
                squat: 2.5,
                benchPress: 1.5,
                deadlift: 3.0,
                militaryPress: 1.25,
                barbellRow: 2.0
            }
        }

        // Ajuste por sexo (mujeres típicamente ~60-70% de hombres)
        const sexFactor = sex === 'F' ? 0.65 : 1.0

        const standards = strengthStandards[level] || strengthStandards.N2

        return {
            squat: Math.round((bodyweight * standards.squat * sexFactor) / 2.5) * 2.5,
            benchPress: Math.round((bodyweight * standards.benchPress * sexFactor) / 2.5) * 2.5,
            deadlift: Math.round((bodyweight * standards.deadlift * sexFactor) / 2.5) * 2.5,
            militaryPress: Math.round((bodyweight * standards.militaryPress * sexFactor) / 2.5) * 2.5,
            barbellRow: Math.round((bodyweight * standards.barbellRow * sexFactor) / 2.5) * 2.5,
            // Average para otros ejercicios
            average: Math.round((bodyweight * 1.5 * sexFactor) / 2.5) * 2.5
        }
    }
}

export default LoadCalculator
