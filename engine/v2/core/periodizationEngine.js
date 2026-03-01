/**
 * 🏋️ PERIODIZATION ENGINE V2
 * 
 * Motor que calcula:
 * - Fases del mesociclo
 * - Intensidades % por semana
 * - Volúmenes (multiplicadores)
 * - RPE (Rate of Perceived Exertion)
 * - Estimación de 1RM
 * 
 * PRESERVA FILOSOFÍA NICROSS:
 * - Mesociclos de 4-6 semanas
 * - Progresión lineal
 * - Deload obligatorio
 * - Fases: acumulación, acumulación alta, intensificación, deload, consolidación
 */

export class PeriodizationEngine {

    /**
     * Genera estructura completa de periodización para un mesociclo
     * 
     * @param {number} duration - Duración en semanas (4-6)
     * @param {string} goal - Objetivo: 'strength', 'hypertrophy', 'endurance'
     * @param {string} level - Nivel: 'N1', 'N2', 'N3', 'N4'
     * @returns {Object} Estructura de semanas con fases, intensidades, RPEs
     */
    generateMesocycleStructure(duration, goal, level) {
        if (duration < 4 || duration > 6) {
            throw new Error("Duración debe estar entre 4 y 6 semanas")
        }

        // Determinar tipo de progresión según objetivo
        const progression = this.getProgressionByGoal(goal, duration)

        // Generar semanas
        const weeks = []
        for (let i = 1; i <= duration; i++) {
            weeks.push(this.generateWeekStructure(i, duration, progression, level))
        }

        return {
            duration,
            goal,
            level,
            weeks,
            totalVolume: weeks.reduce((sum, w) => sum + w.volumeMultiplier, 0),
            averageIntensity: (weeks.reduce((sum, w) => sum + w.intensityPercent, 0) / duration).toFixed(1)
        }
    }

    /**
     * Obtiene la progresión según el objetivo
     */
    getProgressionByGoal(goal, duration) {
        const progressions = {
            strength: {
                S1: { intensity: 0.70, volume: 1.0, rpe: 7, phase: "accumulation" },
                S2: { intensity: 0.75, volume: 1.0, rpe: 7, phase: "accumulation" },
                S3: { intensity: 0.82, volume: 0.9, rpe: 8, phase: "intensification" },
                S4: { intensity: 0.65, volume: 0.6, rpe: 5, phase: "deload" },
                S5: { intensity: 0.87, volume: 0.8, rpe: 9, phase: "intensification" },
                S6: { intensity: 0.85, volume: 0.9, rpe: 8, phase: "consolidation" }
            },
            hypertrophy: {
                S1: { intensity: 0.70, volume: 1.0, rpe: 7, phase: "accumulation" },
                S2: { intensity: 0.75, volume: 1.1, rpe: 7, phase: "accumulation" },
                S3: { intensity: 0.78, volume: 1.2, rpe: 8, phase: "high_accumulation" },
                S4: { intensity: 0.65, volume: 0.6, rpe: 6, phase: "deload" },
                S5: { intensity: 0.82, volume: 1.0, rpe: 9, phase: "intensification" },
                S6: { intensity: 0.80, volume: 0.9, rpe: 8, phase: "consolidation" }
            },
            endurance: {
                S1: { intensity: 0.60, volume: 1.2, rpe: 6, phase: "accumulation" },
                S2: { intensity: 0.65, volume: 1.3, rpe: 7, phase: "accumulation" },
                S3: { intensity: 0.70, volume: 1.4, rpe: 7, phase: "high_accumulation" },
                S4: { intensity: 0.50, volume: 0.7, rpe: 5, phase: "deload" },
                S5: { intensity: 0.75, volume: 1.2, rpe: 8, phase: "intensification" },
                S6: { intensity: 0.70, volume: 1.0, rpe: 8, phase: "consolidation" }
            }
        }

        return progressions[goal] || progressions.hypertrophy
    }

    /**
     * Genera la estructura de una semana específica
     */
    generateWeekStructure(weekNumber, totalWeeks, progression, level) {
        const weekKey = `S${weekNumber}`
        const baseStructure = progression[weekKey] || progression.S1

        return {
            week: weekNumber,
            phase: baseStructure.phase,
            intensityPercent: Math.round(baseStructure.intensity * 100),
            volumeMultiplier: baseStructure.volume,
            rpe: baseStructure.rpe,
            description: this.getPhaseDescription(baseStructure.phase, weekNumber, totalWeeks),
            levelAdjustment: this.getLevelAdjustment(level),

            // Metadata para cálculos posteriores
            metadata: {
                isDeload: baseStructure.phase === "deload",
                isPeak: baseStructure.phase === "intensification",
                estimatedDuration: 45 + (baseStructure.volume * 5), // en minutos
            }
        }
    }

    /**
     * Obtiene ajuste por nivel
     */
    getLevelAdjustment(level) {
        const adjustments = {
            N1: { volumeReduction: 0.85, intensityReduction: 0.95, rpeAdjustment: -1 },
            N2: { volumeReduction: 0.90, intensityReduction: 0.97, rpeAdjustment: 0 },
            N3: { volumeReduction: 1.0, intensityReduction: 1.0, rpeAdjustment: 0 },
            N4: { volumeReduction: 1.05, intensityReduction: 1.02, rpeAdjustment: 1 }
        }
        return adjustments[level] || adjustments.N2
    }

    /**
     * Descripción humana de cada fase
     */
    getPhaseDescription(phase, weekNumber, totalWeeks) {
        const descriptions = {
            accumulation: `Acumulación - Volumen moderado, adaptación inicial`,
            high_accumulation: `Acumulación Alta - Máximo volumen, pesos mayores`,
            intensification: `Intensificación - Pesos pesados, volumen controlado`,
            deload: `Descarga / Deload - Recuperación, bajo volumen`,
            consolidation: `Consolidación - Consolidar ganancias, pico final`
        }
        return descriptions[phase] || "Fase entrenamiento"
    }

    /**
     * 🔑 ESTIMACIÓN DE 1RM - La pieza maestra
     * 
     * Combina múltiples métodos para estimar fuerza real del usuario
     * 
     * @param {Object} userProfile - Perfil del usuario
     * @param {string} exercise - ID del ejercicio
     * @returns {number} 1RM estimado
     */
    estimate1RM(userProfile, exercise) {
        // 1. Si el usuario tiene 1RM conocido, usarlo
        if (userProfile.knownMaxes && userProfile.knownMaxes[exercise]) {
            return userProfile.knownMaxes[exercise]
        }

        // 2. Si tiene histórico de entrenamientos, calcular promedio
        if (userProfile.trainingHistory && userProfile.trainingHistory[exercise]) {
            const avg = userProfile.trainingHistory[exercise].reduce((a, b) => a + b) / userProfile.trainingHistory[exercise].length
            return avg
        }

        // 3. Sino, estimar por nivel, peso corporal y ejercicio
        return this.estimateByLevelAndBodyweight(userProfile, exercise)
    }

    /**
     * Estima 1RM basado en nivel y peso corporal
     * Usa referencias de fuerza NICROSS por nivel
     */
    estimateByLevelAndBodyweight(userProfile, exercise) {
        const { level, weight } = userProfile

        // Referencias de fuerza por ejercicio y nivel (expresadas como múltiplos de peso corporal)
        const strengthReferences = {
            deadlift_conventional: {
                N1: weight * 1.0,
                N2: weight * 1.5,
                N3: weight * 1.75,
                N4: weight * 2.5
            },
            deadlift_sumo: {
                N1: weight * 1.1,
                N2: weight * 1.6,
                N3: weight * 1.85,
                N4: weight * 2.6
            },
            squat_back: {
                N1: weight * 1.0,
                N2: weight * 1.4,
                N3: weight * 1.75,
                N4: weight * 2.3
            },
            squat_front: {
                N1: weight * 0.7,
                N2: weight * 1.0,
                N3: weight * 1.2,
                N4: weight * 1.6
            },
            bench_press: {
                N1: weight * 0.8,
                N2: weight * 1.2,
                N3: weight * 1.5,
                N4: weight * 2.0
            },
            bench_incline: {
                N1: weight * 0.7,
                N2: weight * 1.0,
                N3: weight * 1.25,
                N4: weight * 1.65
            },
            pull_up: {
                N1: weight * 0.5,
                N2: weight * 0.75,
                N3: weight * 1.0,
                N4: weight * 1.25
            },
            hip_thrust: {
                N1: weight * 0.8,
                N2: weight * 1.2,
                N3: weight * 1.5,
                N4: weight * 1.8
            }
        }

        const reference = strengthReferences[exercise]
        if (!reference) {
            // Default conservador para ejercicios desconocidos
            return weight * 1.0
        }

        return reference[level] || reference.N2
    }

    /**
     * Calcula reps máximas posibles dado un peso y 1RM
     * Usa fórmula de Brzycki
     */
    calculateMaxReps(oneRM, weight) {
        if (weight >= oneRM) return 1

        // Brzycki: Reps = 36 / (37 - 36w/1RM)
        const reps = 36 / (37 - (36 * weight) / oneRM)
        return Math.max(1, Math.round(reps))
    }

    /**
     * Calcula carga recomendada para X reps dado 1RM
     * Fórmula de Epley
     */
    calculateLoadForReps(oneRM, targetReps, rpe = 10) {
        // Ajustar 1RM por RPE (si RPE < 10, el usuario no va al fallo)
        const rirRequired = 10 - rpe // Reps In Reserve
        const adjustedOneRM = oneRM / (1 + rirRequired * 0.0333)

        // Epley: Weight = 1RM / (1 + 0.0333 × reps)
        const weight = adjustedOneRM / (1 + 0.0333 * targetReps)

        return Math.round(weight * 4) / 4 // Redondear a 0.25kg
    }

    /**
     * Valida que la periodización sea coherente
     */
    validatePeriodization(structure) {
        const errors = []

        // Debe haber deload
        if (!structure.weeks.some(w => w.phase === "deload")) {
            errors.push("❌ FALTA SEMANA DE DELOAD - Obligatorio en NICROSS")
        }

        // Intensidad debe ser coherente
        const intensities = structure.weeks.map(w => w.intensityPercent)
        if (Math.max(...intensities) < 75) {
            errors.push("⚠️ Intensidad muy baja para todo el mesociclo")
        }

        // Volumen debe tener variación
        const volumes = structure.weeks.map(w => w.volumeMultiplier)
        const volumeVar = Math.max(...volumes) - Math.min(...volumes)
        if (volumeVar < 0.3) {
            errors.push("⚠️ Volumen muy plano, falta variación")
        }

        return {
            valid: errors.length === 0,
            warnings: errors,
            structure
        }
    }

    /**
     * MÉTODO PRINCIPAL DE COMPATIBILIDAD
     * Genera esquema de periodización desde perfil de usuario
     * 
     * @param {Object} userProfile - Perfil del usuario (level, goal, etc)
     * @param {number} weeks - Número de semanas (5-6)
     * @returns {Array} Array de fases/semanas
     */
    generatePeriodizationScheme(userProfile, weeks = 6) {
        // Usar el método existente con los parámetros del perfil
        const structure = this.generateMesocycleStructure(
            weeks,
            userProfile.goal || 'hypertrophy',
            userProfile.level || 'N2'
        )

        // Retornar como array de semanas con fases
        return structure.weeks.map((week, idx) => ({
            number: idx + 1,
            phase: week.phase,
            phaseName: this.getPhaseName(week.phase),
            intensityPercent: week.intensityPercent / 100, // Convert to decimal
            rpe: week.rpe,
            volumeMultiplier: week.volumeMultiplier,
            description: week.description
        }))
    }

    /**
     * Helper: Obtener nombre amigable de fase
     */
    getPhaseName(phase) {
        const names = {
            accumulation: 'Acumulación',
            high_accumulation: 'Acumulación Alta',
            intensification: 'Intensificación',
            deload: 'Descarga',
            consolidation: 'Consolidación'
        }
        return names[phase] || phase
    }
}

export default PeriodizationEngine
