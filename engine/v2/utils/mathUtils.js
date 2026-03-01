/**
 * 🧮 MATH UTILS V2
 * 
 * Utilidades matemáticas y fórmulas para:
 * - Estimación de 1RM
 * - Cálculos de intensidad
 * - Redondeos
 * - Progresiones
 */

export class MathUtils {

    /**
     * Estima 1RM usando fórmula de Brzycki
     * 1RM = w × (36 / (37 - 36r))
     * 
     * @param {number} weight - Peso levantado
     * @param {number} reps - Reps completadas
     * @returns {number} Estimación de 1RM
     */
    static estimateOneRMBrzycki(weight, reps) {
        if (reps === 1) return weight

        const oneRM = weight * (36 / (37 - 36 * reps))
        return Math.round(oneRM * 100) / 100
    }

    /**
     * Estima 1RM usando fórmula de Epley
     * 1RM = w × (1 + r / 30)
     * 
     * @param {number} weight - Peso levantado
     * @param {number} reps - Reps completadas
     * @returns {number} Estimación de 1RM
     */
    static estimateOneRMEpley(weight, reps) {
        if (reps === 1) return weight

        const oneRM = weight * (1 + reps / 30)
        return Math.round(oneRM * 100) / 100
    }

    /**
     * Estima 1RM usando fórmula de Lander
     * 1RM = 100w / (101.3 - 2.67123r)
     * 
     * @param {number} weight - Peso levantado
     * @param {number} reps - Reps completadas
     * @returns {number} Estimación de 1RM
     */
    static estimateOneRMLander(weight, reps) {
        if (reps === 1) return weight

        const oneRM = (100 * weight) / (101.3 - 2.67123 * reps)
        return Math.round(oneRM * 100) / 100
    }

    /**
     * Promedia múltiples estimaciones de 1RM
     * Usa las tres fórmulas y retorna promedio + desviación
     */
    static averageOneRMEstimates(weight, reps) {
        const brzycki = this.estimateOneRMBrzycki(weight, reps)
        const epley = this.estimateOneRMEpley(weight, reps)
        const lander = this.estimateOneRMLander(weight, reps)

        const average = (brzycki + epley + lander) / 3
        const estimates = [brzycki, epley, lander]
        const deviation = Math.max(...estimates) - Math.min(...estimates)

        return {
            peso: weight,
            reps,
            brzycki: Math.round(brzycki * 100) / 100,
            epley: Math.round(epley * 100) / 100,
            lander: Math.round(lander * 100) / 100,
            average: Math.round(average * 100) / 100,
            deviation: Math.round(deviation * 100) / 100,
            confidence: 1 - (deviation / average * 100) // Mayor confianza = menor desviación
        }
    }

    /**
     * Redondea a placas disponibles
     * Opción 1: Redondear a 2.5kg (placa estándar)
     * Opción 2: Redondear a 1.25kg (media placa)
     * Opción 3: Redondear a 0.5kg (cuarto de placa, menos común)
     * 
     * @param {number} weight - Peso a redondear
     * @param {string} plateSize - 'full', 'half', 'quarter'
     * @returns {number} Peso redondeado
     */
    static roundToPlates(weight, plateSize = 'full') {
        const multipliers = {
            full: 2.5,        // Placa completa (2.5kg)
            half: 1.25,       // Media placa (1.25kg)
            quarter: 0.5      // Cuarto de placa (0.5kg)
        }

        const mult = multipliers[plateSize] || 2.5
        return Math.round(weight / mult) * mult
    }

    /**
     * Calcula carga correspondiente a un porcentaje de 1RM
     * 
     * @param {number} oneRM - 1RM en kg
     * @param {number} percent - Porcentaje (50-100)
     * @returns {number} Carga calculada
     */
    static calculateLoadFromPercent(oneRM, percent) {
        if (percent < 30 || percent > 100) {
            throw new Error("Porcentaje debe estar entre 30 y 100")
        }

        return Math.round((oneRM * percent / 100) * 4) / 4
    }

    /**
     * Calcula porcentaje de 1RM dado una carga
     * 
     * @param {number} load - Carga en kg
     * @param {number} oneRM - 1RM en kg
     * @returns {number} Porcentaje (0-100)
     */
    static calculatePercentOf1RM(load, oneRM) {
        return Math.round((load / oneRM) * 100)
    }

    /**
     * Progresión aritmética (incrementos lineales)
     * Ej: semana 1 @ 70%, semana 2 @ 75%, semana 3 @ 80%
     * 
     * @param {number} start - Valor inicial
     * @param {number} end - Valor final
     * @param {number} steps - Cantidad de pasos
     * @returns {Array} Array de valores progresivos
     */
    static arithmeticProgression(start, end, steps) {
        const progression = []
        const step = (end - start) / (steps - 1)

        for (let i = 0; i < steps; i++) {
            progression.push(Math.round((start + step * i) * 100) / 100)
        }

        return progression
    }

    /**
     * Progresión geométrica (incrementos % acelerados)
     * Útil para progresiones de volumen
     * 
     * @param {number} start - Valor inicial
     * @param {number} ratio - Ratio de incremento (1.1 = 10%)
     * @param {number} steps - Cantidad de pasos
     * @returns {Array} Array de valores progresivos
     */
    static geometricProgression(start, ratio, steps) {
        const progression = []

        for (let i = 0; i < steps; i++) {
            progression.push(Math.round(start * Math.pow(ratio, i) * 100) / 100)
        }

        return progression
    }

    /**
     * Doble Progresión (el patrón favorito para hipertrofia)
     * Si llegas a X reps: aumenta peso
     * Si no llegas: mantén peso, suma 1 rep
     * 
     * @param {number} currentWeight - Peso actual
     * @param {number} repsAchieved - Reps conseguidas
     * @param {number} repsGoal - Reps objetivo
     * @param {number} weightIncrease - % de aumento (default: 2.5%)
     * @returns {Object} Recomendación siguiente sesión
     */
    static doubleProgression(currentWeight, repsAchieved, repsGoal, weightIncrease = 2.5) {
        if (repsAchieved >= repsGoal) {
            // Aumentar peso: +2.5%
            const newWeight = currentWeight * (1 + weightIncrease / 100)
            return {
                strategy: "INCREASE_WEIGHT",
                nextWeight: this.roundToPlates(newWeight),
                nextReps: 6, // Volver a ~6 reps
                weightIncreasePercent: weightIncrease,
                description: `Alcanzaste ${repsAchieved} reps → Aumenta peso ${weightIncrease}%`
            }
        } else {
            // Mantener peso, agregar 1 rep
            return {
                strategy: "INCREASE_REPS",
                nextWeight: currentWeight,
                nextReps: repsAchieved + 1,
                description: `Conseguiste ${repsAchieved} reps → Próxima sesión: ${repsAchieved + 1} reps`
            }
        }
    }

    /**
     * Calcula pesos intermedios para progresión de múltiples semanas
     * Ej: Semana 1 @ 70% → Semana 5 @ 90%, ¿qué peso cada semana?
     * 
     * @param {number} oneRM - 1RM
     * @param {Array} percentages - Array de porcentajes [70, 75, 80, 85, 90]
     * @returns {Array} Array de cargas
     */
    static generateWeeklyLoads(oneRM, percentages) {
        return percentages.map((percent, index) => ({
            week: index + 1,
            percent,
            loadKg: this.roundToPlates(this.calculateLoadFromPercent(oneRM, percent))
        }))
    }

    /**
     * Calcula reductor% para deload
     * Típicamente: 15-20% menos de intensidad
     * 
     * @param {number} load - Carga actual
     * @param {number} deloadPercent - Porcentaje de reducción (default: 18)
     * @returns {number} Carga de deload
     */
    static calculateDeloadLoad(load, deloadPercent = 18) {
        const deload = load * (1 - deloadPercent / 100)
        return this.roundToPlates(deload)
    }

    /**
     * Calcula volumen total (sets × reps × weight)
     * Para comparar esfuerzo entre entrenamientos
     * 
     * @param {number} sets - Cantidad de series
     * @param {number} reps - Reps por serie
     * @param {number} weight - Peso
     * @returns {number} Volumen total
     */
    static calculateTotalVolume(sets, reps, weight) {
        return sets * reps * weight
    }

    /**
     * Estima densidad de entrenamiento (volumen X reps / tiempo)
     * Métrica de intensidad relativa
     */
    static calculateTrainingDensity(totalVolume, durationSeconds) {
        return (totalVolume / durationSeconds * 60).toFixed(2)
    }

    /**
     * Calcula carga media de una sesión
     * (Suma de todos los pesos levantados) / (series totales)
     */
    static calculateAverageLoad(exercises) {
        let totalLoad = 0
        let totalSeries = 0

        for (const exercise of exercises) {
            const serieCount = exercise.sets || 1
            const weight = exercise.weight || 0
            totalLoad += weight * serieCount
            totalSeries += serieCount
        }

        return totalSeries > 0 ? (totalLoad / totalSeries).toFixed(2) : 0
    }

    /**
     * Estima duración de sesión basado en volumen
     * Regla empírica: ~3-5 min por serie + descansa
     */
    static estimateSessionDuration(
        totalSeries,
        averageRestSeconds = 90,
        avgTimePerSet = 45
    ) {
        // Tiempo de ejecución + descanso
        const executionTime = totalSeries * avgTimePerSet
        const restTime = (totalSeries - 1) * averageRestSeconds // -1 porque no hay descanso después del último
        const setupTime = 5 * 60 // 5 min de setup/warmup

        const totalSeconds = executionTime + restTime + setupTime
        const minutes = Math.round(totalSeconds / 60)

        return {
            totalMinutes: minutes,
            executionMinutes: Math.round(executionTime / 60),
            restMinutes: Math.round(restTime / 60),
            setupMinutes: Math.round(setupTime / 60)
        }
    }
}

export default MathUtils
