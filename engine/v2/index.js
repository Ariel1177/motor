/**
 * 🎯 NICROSS V2 ENGINE - MAIN EXPORT
 * 
 * Central point para usar todo el sistema V2
 * 
 * Uso:
 * import { PlanificadorV2 } from './engine/v2/index.js'
 * const mesocycle = PlanificadorV2.generateMesociclo(userFormData)
 */

// Core Engines
export { default as PeriodizationEngine } from './core/periodizationEngine.js'
export { default as LoadCalculator } from './core/loadCalculator.js'
export { default as VolumeValidator } from './core/volumeValidator.js'
export { default as RPEConverter } from './core/rpeConverter.js'

// Data
export { default as ExerciseDatabase } from './data/exerciseDatabaseV2.js'

// Utils
export { default as MathUtils } from './utils/mathUtils.js'

// Generators
export { default as ExerciseSelectorV2 } from './generators/exerciseSelectorV2.js'
export { default as DayGeneratorV2 } from './generators/dayGeneratorV2.js'
export { default as WeekGeneratorV2 } from './generators/weekGeneratorV2.js'
export { MesocycleGeneratorV2 } from './generators/mesocycleGeneratorV2.js'

// Main Orchestrator
import { MesocycleGeneratorV2 } from './generators/mesocycleGeneratorV2.js'

/**
 * 🎯 FACADE - Uso simplificado
 * 
 * Proporciona interfaz simple para generar mesociclos
 */
export class PlanificadorV2 {

    /**
     * Genera mesociclo desde datos del formulario
     * @param {Object} userFormData - Datos del usuario
     * @returns {Object} Mesociclo completo
     */
    static generateMesociclo(userFormData) {
        const generator = new MesocycleGeneratorV2()
        return generator.generateMesocycle(userFormData)
    }

    /**
     * Valida un mesociclo
     * @param {Object} mesocycle
     * @returns {boolean}
     */
    static validateMesociclo(mesocycle) {
        return mesocycle.validation?.valid || false
    }

    /**
     * Exporta mesociclo a JSON
     */
    static exportToJSON(mesocycle) {
        return JSON.stringify(mesocycle, null, 2)
    }

    /**
     * Importa mesociclo desde JSON
     */
    static importFromJSON(jsonString) {
        return JSON.parse(jsonString)
    }
}

export default PlanificadorV2
