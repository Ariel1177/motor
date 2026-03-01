/**
 * 🎯 MESOCYCLE GENERATOR V2 (MAIN ORCHESTRATOR)
 * 
 * Este es el DIRECTORIO GENERAL del sistema V2
 * 
 * Entrada: Perfil de usuario sin procesar
 * Salida: Mesociclo profesional, coherente, validado
 * 
 * Orquesta todo:
 * - Periodización (5 fases)
 * - Selección de ejercicios (inteligente por patrón)
 * - Cálculo de cargas (1RM-based)
 * - Generación de días/semanas
 * - Validación completa
 */

import PeriodizationEngine from '../core/periodizationEngine.js'
import LoadCalculator from '../core/loadCalculator.js'
import VolumeValidator from '../core/volumeValidator.js'
import RPEConverter from '../core/rpeConverter.js'
import ExerciseSelectorV2 from './exerciseSelectorV2.js'
import DayGeneratorV2 from './dayGeneratorV2.js'
import WeekGeneratorV2 from './weekGeneratorV2.js'
import ExerciseDatabase from '../data/exerciseDatabaseV2.js'

export class MesocycleGeneratorV2 {

    constructor() {
        this.periodization = new PeriodizationEngine()
        this.loadCalc = new LoadCalculator()
        this.vectorValidator = new VolumeValidator()
        this.rpeConverter = new RPEConverter()
        this.selector = new ExerciseSelectorV2()
        this.dayGen = new DayGeneratorV2()
        this.weekGen = new WeekGeneratorV2()
        this.exerciseDB = new ExerciseDatabase()
    }

    // ═════════════════════════════════════════════════════════════════
    // 🎯 FUNCIÓN PRINCIPAL - GENERAR MESOCICLO COMPLETO
    // ═════════════════════════════════════════════════════════════════

    /**
     * ENTRADA: Raw user profile del formulario
     * SALIDA: Mesociclo profesional completo
     */
    generateMesocycle(userFormData) {

        console.log('\n🎯 INICIANDO GENERACIÓN DE MESOCICLO V2...')
        console.log(`👤 Usuario: ${userFormData.name}, Nivel: ${userFormData.level}, Frecuencia: ${userFormData.frequency}x`)

        try {
            // 1. NORMALIZAR PERFIL
            const userProfile = this.normalizeUserProfile(userFormData)
            console.log('✅ Perfil normalizado')

            // 2. GENERAR PERIODIZACIÓN (5-6 semanas)
            const periodizationScheme = this.periodization.generatePeriodizationScheme(
                userProfile,
                userFormData.weeks || 6
            )
            console.log(`✅ Periodización generada (${periodizationScheme.length} semanas)`)

            // 3. ESTIMAR 1RMs (baseline para todas las cargas)
            const estimatedMaxes = this.loadCalc.estimateUserMaxes(userProfile)
            console.log(`✅ 1RMs estimados`)

            // 4. GENERAR SEMANAS
            const weeks = []
            for (let w = 1; w <= periodizationScheme.length; w++) {
                const week = this.weekGen.generateWeek({
                    weekNumber: w,
                    userProfile: { ...userProfile, estimatedMaxes },
                    periodizationScheme,
                    exerciseDatabase: this.exerciseDB
                })

                weeks.push(week)
                console.log(`✅ Semana ${w} generada (${week.days.length} días)`)
            }

            // 5. VALIDACIÓN COMPLETA
            const validation = this.validateMesocycle(weeks, userProfile)

            // 6. BUILD MESOCYCLE
            const mesocycle = {
                id: this.generateID(),
                meta: {
                    createdAt: new Date().toISOString(),
                    version: '2.0',
                    system: 'NICROSS V2'
                },
                user: {
                    id: userProfile.id || 'unknown',
                    name: userFormData.name,
                    level: userProfile.level,
                    goal: userProfile.goal,
                    age: userFormData.age,
                    weight: userFormData.weight,
                    sex: userFormData.sex
                },
                config: {
                    frequency: userProfile.frequency,
                    weeks: weeks.length,
                    estimatedMaxes
                },
                periodization: {
                    scheme: periodizationScheme,
                    philosophy: 'NICROSS 5-Phase Model'
                },
                weeks,
                statistics: this.calculateMesocycleStats(weeks),
                validation
            }

            console.log(`\n✅ MESOCICLO GENERADO EXITOSAMENTE`)
            console.log(`📊 ${mesocycle.statistics.totalExercises} ejercicios, ${mesocycle.statistics.totalVolume.toFixed(0)} volumen total`)

            return mesocycle

        } catch (error) {
            console.error(`\n❌ ERROR GENERANDO MESOCICLO:`, error.message)
            throw error
        }
    }

    // ═════════════════════════════════════════════════════════════════
    // 👤 NORMALIZACIÓN DE PERFIL
    // ═════════════════════════════════════════════════════════════════

    /**
     * Convierte datos del formulario → Perfil estándar V2
     */
    normalizeUserProfile(formData) {

        // Mapeo de objetivos (resolver aliases)
        const objectiveMap = {
            'fuerza': 'strength',
            'hipertrofia': 'hypertrophy',
            'resistencia': 'hypertrophy', // Mapeado a hipertrofia (volumen)
            'definicion': 'hypertrophy',    // Mapeado a hipertrofia (deficit calórico)
            'strength': 'strength',
            'hypertrophy': 'hypertrophy',
            'endurance': 'hypertrophy'
        }

        // Mapeo de niveles
        const levelMap = {
            'N1': 'N1',
            'N2': 'N2',
            'N3': 'N3',
            'N4': 'N4',
            'Principiante': 'N1',
            'Inicial Activo': 'N2',
            'Intermedio': 'N3',
            'Avanzado': 'N4'
        }

        const profile = {
            id: formData.id || this.generateID(),
            name: formData.name || 'Usuario',
            sex: formData.sex?.toLowerCase() || 'M',
            age: parseInt(formData.age) || 30,
            weight: parseFloat(formData.weight) || 70,
            goal: objectiveMap[formData.objective]?.toLowerCase() || 'hypertrophy',
            level: levelMap[formData.level] || 'N2',
            frequency: parseInt(formData.frequency) || 4,
            equipment: formData.equipment || ['barbell', 'dumbbell', 'machine'],
            injuryLimitations: formData.injuries || [],
            experience: formData.experience || 'intermediate'
        }

        // Validar frecuencia
        if (![3, 4, 5, 6].includes(profile.frequency)) {
            console.warn(`⚠️ Frecuencia ${profile.frequency} inválida, usando 4`)
            profile.frequency = 4
        }

        return profile
    }

    // ═════════════════════════════════════════════════════════════════
    // 📊 ESTADÍSTICAS
    // ═════════════════════════════════════════════════════════════════

    /**
     * Calcula estadísticas del mesociclo completo
     */
    calculateMesocycleStats(weeks) {
        let totalDays = 0
        let totalExercises = 0
        let totalSeries = 0
        let totalVolume = 0
        let totalDurationMin = 0

        const muscleGroupVolume = {}
        const phaseDistribution = {}

        for (const week of weeks) {
            totalDays += week.days.length
            totalExercises += week.statistics.totalExercises
            totalSeries += week.statistics.totalSeries
            totalVolume += week.statistics.totalVolume
            totalDurationMin += week.statistics.estimatedDurationMin

            // Acumular músculos
            for (const [muscle, vol] of Object.entries(week.statistics.muscleGroupVolume || {})) {
                muscleGroupVolume[muscle] = (muscleGroupVolume[muscle] || 0) + vol
            }

            // Acumular fases
            const phase = week.phase
            phaseDistribution[phase] = (phaseDistribution[phase] || 0) + 1
        }

        return {
            totalWeeks: weeks.length,
            totalDays,
            totalSessions: totalDays,
            totalExercises,
            totalSeries,
            totalVolume: totalVolume,
            totalDurationHours: (totalDurationMin / 60).toFixed(1),
            averageSessionDuration: Math.round(totalDurationMin / totalDays),
            muscleGroupVolume,
            phaseDistribution,
            estimatedCompletionDays: weeks.length * 7
        }
    }

    // ═════════════════════════════════════════════════════════════════
    // ✅ VALIDACIÓN COMPLETA
    // ═════════════════════════════════════════════════════════════════

    /**
     * Valida TODO el mesociclo
     */
    validateMesocycle(weeks, userProfile) {
        const validation = {
            valid: true,
            errors: [],
            warnings: [],
            checks: {}
        }

        // 1. Validar Periodización
        validation.checks.periodization = this.validatePeriodization(weeks)
        if (!validation.checks.periodization.valid) {
            validation.errors.push(...validation.checks.periodization.errors)
            validation.valid = false
        }

        // 2. Validar Frecuencia
        validation.checks.frequency = this.validateFrequency(weeks, userProfile)
        if (!validation.checks.frequency.valid) {
            validation.errors.push(...validation.checks.frequency.errors)
            validation.valid = false
        }

        // 3. Validar Progresión
        validation.checks.progression = this.validateProgression(weeks)
        if (!validation.checks.progression.valid) {
            validation.warnings.push(...validation.checks.progression.warnings)
        }

        // 4. Validar Volumen
        validation.checks.volume = this.validateVolume(weeks, userProfile)
        if (!validation.checks.volume.valid) {
            validation.warnings.push(...validation.checks.volume.warnings)
        }

        // 5. Validar Duración
        validation.checks.duration = this.validateSessionDuration(weeks)
        if (!validation.checks.duration.valid) {
            validation.errors.push(...validation.checks.duration.errors)
            validation.valid = false
        }

        return validation
    }

    /**
     * Valida que TODAS las fases estén presentes
     */
    validatePeriodization(weeks) {
        const phases = new Set(weeks.map(w => w.phase))
        const hasDeload = phases.has('deload')

        return {
            valid: hasDeload,
            errors: hasDeload ? [] : ['FALTA FASE DE DESCARGA OBLIGATORIA'],
            phases: Array.from(phases)
        }
    }

    /**
     * Valida que se respete FRECUENCIA
     */
    validateFrequency(weeks, userProfile) {
        const errors = []

        for (const week of weeks) {
            if (week.days.length !== userProfile.frequency) {
                errors.push(
                    `Semana ${week.number}: ${week.days.length} días vs ${userProfile.frequency} planeados`
                )
            }
        }

        return {
            valid: errors.length === 0,
            errors
        }
    }

    /**
     * Valida que progresión sea coherente
     */
    validateProgression(weeks) {
        const warnings = []
        let prevIntensity = 0

        for (const week of weeks) {
            const curr = week.intensityPercent

            // Detectar saltos irracionales
            if (Math.abs(curr - prevIntensity) > 0.25) {
                warnings.push(
                    `Semana ${week.number}: Salto de intensidad ${(prevIntensity * 100).toFixed(0)}% → ${(curr * 100).toFixed(0)}%`
                )
            }
            prevIntensity = curr
        }

        return {
            valid: warnings.length === 0,
            warnings
        }
    }

    /**
     * Valida volumen sea apropiado
     */
    validateVolume(weeks, userProfile) {
        const warnings = []
        const levelLimits = {
            'N1': { min: 40, max: 80 },    // series totales
            'N2': { min: 50, max: 120 },
            'N3': { min: 60, max: 150 },
            'N4': { min: 70, max: 180 }
        }

        const limits = levelLimits[userProfile.level] || levelLimits['N2']

        for (const week of weeks) {
            if (week.statistics.totalSeries < limits.min) {
                warnings.push(
                    `Semana ${week.number}: Muy pocas series (${week.statistics.totalSeries} < ${limits.min})`
                )
            }
            if (week.statistics.totalSeries > limits.max) {
                warnings.push(
                    `Semana ${week.number}: Exceso de series (${week.statistics.totalSeries} > ${limits.max})`
                )
            }
        }

        return {
            valid: warnings.length === 0,
            warnings
        }
    }

    /**
     * Valida duración de sesiones
     */
    validateSessionDuration(weeks) {
        const errors = []
        const maxDuration = 65 // minutos

        for (const week of weeks) {
            for (const day of week.days) {
                if (day.metadata.estimatedDurationMin > maxDuration) {
                    errors.push(
                        `Semana ${week.number}, Día ${day.number} (${day.type}): ${day.metadata.estimatedDurationMin} min > ${maxDuration} max`
                    )
                }
            }
        }

        return {
            valid: errors.length === 0,
            errors
        }
    }

    // ═════════════════════════════════════════════════════════════════
    // 🛠️ UTILIDADES
    // ═════════════════════════════════════════════════════════════════

    /**
     * Genera ID único
     */
    generateID() {
        return `mesocycle_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }

    /**
     * Example generator (para testing)
     */
    static generateExample() {
        const generator = new MesocycleGeneratorV2()

        const exampleUser = {
            name: 'Juan Pérez',
            age: 28,
            weight: 82,
            sex: 'M',
            level: 'N2',
            objective: 'hipertrofia',
            frequency: 4,
            weeks: 6,
            equipment: ['barbell', 'dumbbell', 'machine'],
            injuries: []
        }

        return generator.generateMesocycle(exampleUser)
    }
}

export default MesocycleGeneratorV2
