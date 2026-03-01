/**
 * ⚡ RPE CONVERTER V2
 * 
 * Convierte RPE (Rate of Perceived Exertion) a:
 * - Reps en reserva (RIR)
 * - Cargas ajustadas
 * - Recomendaciones de serie
 * 
 * RPE NICROSS:
 * 5-6: Deload (muy fácil)
 * 6-7: Acumulación (cómodo)
 * 7-8: Acumulación (moderado)
 * 8-9: Intensificación (difícil)
 * 9-10: Máximo esfuerzo
 */

export class RPEConverter {

    /**
     * Tabla de conversión RPE ↔ RIR (Reps In Reserve)
     */
    RPE_CONVERSION_TABLE = {
        5: { rir: 5, description: "Muy fácil", usage: "Calentamiento/Deload" },
        6: { rir: 4, description: "Fácil", usage: "Deload/Recuperación" },
        6.5: { rir: 3.5, description: "Fácil-Moderado", usage: "Transición" },
        7: { rir: 3, description: "Moderado", usage: "Acumulación" },
        7.5: { rir: 2.5, description: "Moderado-Difícil", usage: "Acumulación alta" },
        8: { rir: 2, description: "Difícil", usage: "Acumulación alta / Intensificación" },
        8.5: { rir: 1.5, description: "Muy Difícil", usage: "Intensificación" },
        9: { rir: 1, description: "Casi al fallo", usage: "Intensificación / Peak" },
        9.5: { rir: 0.5, description: "Muy cercano al fallo", usage: "Máximo esfuerzo" },
        10: { rir: 0, description: "Fallo muscular", usage: "Rara vez en NICROSS" }
    }

    /**
     * Convierte un RPE a metadata de serie
     * 
     * @param {number} rpe - RPE (5-10)
     * @param {number} repsCompleted - Reps completadas
     * @param {number} estimatedRepsAvailable - Reps máximas posibles
     * 
     * @returns {Object} Metadata completa
     */
    convertRPE(rpe, repsCompleted, estimatedRepsAvailable) {
        rpe = this.normalizeRPE(rpe)
        const conversion = this.RPE_CONVERSION_TABLE[rpe]

        if (!conversion) {
            throw new Error(`RPE inválido: ${rpe}. Debe estar entre 5 y 10`)
        }

        const rir = conversion.rir
        const repsAfterFailure = estimatedRepsAvailable - repsCompleted
        const rpeAccuracy = Math.abs(repsAfterFailure - rir)

        return {
            rpe,
            rir,
            repsCompleted,
            estimatedMaxReps: estimatedRepsAvailable,
            repsInReserve: repsAfterFailure,
            description: conversion.description,
            usage: conversion.usage,

            // Retroalimentación de exactitud
            accuracy: {
                targetRIR: rir,
                actualRIR: repsAfterFailure,
                difference: repsAfterFailure - rir,
                isAccurate: rpeAccuracy <= 1,
                feedback: this.generateRPEFeedback(rir, repsAfterFailure)
            },

            // Recomendación para próxima sesión
            nextSessionRecommendation: this.getNextSessionRec(rpe, repsAfterFailure)
        }
    }

    /**
     * Normaliza RPE a valores válidos (permite decimales)
     */
    normalizeRPE(rpe) {
        // Redondear a 0.5
        return Math.round(rpe * 2) / 2
    }

    /**
     * Genera feedback sobre la exactitud del RPE
     */
    generateRPEFeedback(targetRIR, actualRIR) {
        const diff = actualRIR - targetRIR

        if (diff >= -1 && diff <= 1) {
            return "✅ RPE evaluado correctamente"
        } else if (diff > 1) {
            return "⬆️ Pudiste hacer más reps - Aumentar carga próxima sesión"
        } else if (diff < -1) {
            return "⬇️ Llegaste muy cerca del fallo - Reducir carga o aumentar descanso"
        }
    }

    /**
     * Genera recomendación para próxima sesión basada en RIR
     */
    getNextSessionRec(rpe, actualRIR) {
        const recommendations = {
            5: "Mantener carga. Aumentar volumen (series/reps) próxima sesión",
            6: "Mantener carga o aumentar ligeramente. Acumular volumen",
            7: "Aumentar carga 2.5-5kg o reps próxima sesión. Deload positivo",
            8: "Mantener carga, aumentar intensidad. O prepararse para deload",
            9: "Descanso bien. Posible deload en siguiente sesión",
            10: "DESCANSA. Este es el máximo. No repetir frecuentemente"
        }

        const recKey = Math.floor(rpe)
        return recommendations[recKey] || recommendations[7]
    }

    /**
     * Calcula carga objetivo dado RPE objetivo
     * 
     * Fórmula: Si quiero RPE 8 con 8 reps, ¿qué peso levanto?
     */
    calculateLoadForTargetRPE(oneRM, targetRpe, targetReps) {
        const conversion = this.RPE_CONVERSION_TABLE[targetRpe]
        if (!conversion) throw new Error(`RPE inválido: ${targetRpe}`)

        const targetRIR = conversion.rir

        // Reps al fallo = targetReps + targetRIR
        const repsToFailure = targetReps + targetRIR

        // Load = 1RM / (1 + 0.0333 × reps)
        const load = oneRM / (1 + 0.0333 * repsToFailure)

        return {
            oneRM,
            targetRpe,
            targetReps,
            targetRIR,
            expectedMaxReps: repsToFailure,
            recommendedLoad: Math.round(load * 4) / 4, // Redondear a 0.25kg
            percentOf1RM: Math.round((load / oneRM) * 100)
        }
    }

    /**
     * Convierte historia de entrenamientos a RPE retrospectivo
     * Útil para análisis de entrenamientos pasados
     */
    inferRPEFromHistory(reps, repsToFailure) {
        const rir = repsToFailure

        // Buscar RPE más cercano
        let closestRPE = 7
        let minDiff = Infinity

        for (const [rpeKey, data] of Object.entries(this.RPE_CONVERSION_TABLE)) {
            const diff = Math.abs(data.rir - rir)
            if (diff < minDiff) {
                minDiff = diff
                closestRPE = parseFloat(rpeKey)
            }
        }

        return {
            inferredRPE: closestRPE,
            repsCompleted: reps,
            repsToFailure,
            confidence: 1 - (minDiff / 5) // Entre 0 y 1
        }
    }

    /**
     * PROGRESIÓN RPE: Cómo aumentar intensidad week-over-week
     * 
     * Estrategia NICROSS: Aumentar RPE gradualmente en acumulación
     */
    generateRPEProgression(startPhase, duration) {
        const progressions = {
            accumulation: [6, 6.5, 7, 7.5],
            high_accumulation: [7, 7.5, 8, 8.5],
            intensification: [8, 8.5, 9, 9],
            deload: [5, 5.5, 6, 6],
            consolidation: [7, 7.5, 8, 8]
        }

        const baseProgression = progressions[startPhase] || progressions.accumulation
        const progression = []

        for (let w = 1; w <= duration; w++) {
            const rpeIndex = Math.min(w - 1, baseProgression.length - 1)
            progression.push({
                week: w,
                rpe: baseProgression[rpeIndex],
                description: this.RPE_CONVERSION_TABLE[baseProgression[rpeIndex]].description
            })
        }

        return progression
    }

    /**
     * 🎯 AJUSTE AUTOMÁTICO DE RPE
     * 
     * Sistema que sugiere cambiar RPE basado en resultado de serie
     */
    autoAdjustRPE(previousRPE, previousRIR, actualRIR, consecutiveAdjustments = 0) {
        let suggestedRPE = previousRPE
        let adjustment = 0

        // Si hiciste más reps que las planeadas
        if (actualRIR < previousRIR - 1) {
            // Muy fácil - aumentar RPE
            suggestedRPE = Math.min(previousRPE + 0.5, 10)
            adjustment = +0.5
        }
        // Si hiciste menos reps que las planeadas (pero cercano)
        else if (actualRIR > previousRIR + 1) {
            // Muy difícil - reducir RPE
            suggestedRPE = Math.max(previousRPE - 0.5, 5)
            adjustment = -0.5
        }
        // Si está en rango
        else {
            adjustment = 0
        }

        return {
            previousRPE,
            suggestedRPE,
            adjustment,
            reason: adjustment > 0 ? "Serie fácil - aumentar intensidad" :
                adjustment < 0 ? "Serie difícil - reducir intensidad" :
                    "Serie perfecta - mantener RPE",
            maxConsecutiveAdjustments: 2,
            recommendation: Math.abs(consecutiveAdjustments) >= 2 ?
                "⚠️ Máximo de ajustes consecutivos. Revisar 1RM estimado" :
                "✅ Ajuste sugerido"
        }
    }

    /**
     * Convierte RPE a factor de intensidad para cálculos
     */
    rpeToIntensityFactor(rpe) {
        const factors = {
            5: 0.60,
            6: 0.65,
            7: 0.72,
            8: 0.80,
            9: 0.87,
            10: 0.95
        }

        const normalizedRpe = Math.round(rpe)
        return factors[normalizedRpe] || 0.72
    }

    /**
     * Genera tabla de RPE × Reps × Porcentaje
     * Útil para entrenamientos sin 1RM conocido
     */
    generateRPETable(oneRM) {
        const table = []
        const repRanges = [1, 3, 5, 8, 10, 12, 15]

        for (const reps of repRanges) {
            const row = {
                reps,
                rpe: {}
            }

            for (const rpe of [6, 7, 8, 9, 10]) {
                const load = oneRM / (1 + 0.0333 * (reps + this.RPE_CONVERSION_TABLE[rpe].rir))
                row.rpe[rpe] = {
                    loadKg: Math.round(load * 4) / 4,
                    percentOf1RM: Math.round((load / oneRM) * 100)
                }
            }

            table.push(row)
        }

        return table
    }
}

export default RPEConverter
