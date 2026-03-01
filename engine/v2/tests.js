/**
 * 🧪 UNIT TESTS V2
 * 
 * Valida cada motor de forma individual
 * Verifica:
 * - Periodización correcta
 * - 1RM estimación realista
 * - Carcas coherentes
 * - Volumen dentro de límites
 * - RPE translations
 * - Ejercicios válidos
 */

// ═══════════════════════════════════════════════════════════════════════════
// IMPORTS
// ═══════════════════════════════════════════════════════════════════════════

import PeriodizationEngine from '../core/periodizationEngine.js'
import LoadCalculator from '../core/loadCalculator.js'
import VolumeValidator from '../core/volumeValidator.js'
import RPEConverter from '../core/rpeConverter.js'
import MathUtils from '../utils/mathUtils.js'
import ExerciseSelectorV2 from '../generators/exerciseSelectorV2.js'
import DayGeneratorV2 from '../generators/dayGeneratorV2.js'
import WeekGeneratorV2 from '../generators/weekGeneratorV2.js'
import MesocycleGeneratorV2 from '../generators/mesocycleGeneratorV2.js'

// ═══════════════════════════════════════════════════════════════════════════
// TEST INFRASTRUCTURE
// ═══════════════════════════════════════════════════════════════════════════

class TestRunner {
    constructor() {
        this.passed = 0
        this.failed = 0
        this.tests = []
    }

    test(name, fn) {
        try {
            fn()
            this.passed++
            console.log(`✅ ${name}`)
        } catch (error) {
            this.failed++
            console.error(`❌ ${name}`)
            console.error(`   Error: ${error.message}`)
        }
    }

    assertEquals(actual, expected, message) {
        if (actual !== expected) {
            throw new Error(`${message || 'Assertion failed'}: expected ${expected}, got ${actual}`)
        }
    }

    assertTrue(condition, message) {
        if (!condition) {
            throw new Error(message || 'Assertion failed: expected true')
        }
    }

    assertBetween(value, min, max, message) {
        if (value < min || value > max) {
            throw new Error(`${message || 'Out of range'}: ${value} not between ${min}-${max}`)
        }
    }

    summary() {
        console.log(`\n${'='.repeat(60)}`)
        console.log(`📊 TEST RESULTS: ${this.passed} passed, ${this.failed} failed`)
        console.log(`${'='.repeat(60)}`)
        return this.failed === 0
    }
}

const runner = new TestRunner()

// ═══════════════════════════════════════════════════════════════════════════
// UNIT TESTS: PERIODIZATION
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n🔄 TESTING PERIODIZATION ENGINE...')

const periodization = new PeriodizationEngine()
const userProfile = {
    level: 'N2',
    age: 28,
    weight: 80
}

runner.test('Periodization generates 5-6 weeks', () => {
    const scheme = periodization.generatePeriodizationScheme(userProfile, 6)
    runner.assertEquals(scheme.length, 6, 'Should have 6 weeks')
    runner.assertTrue(scheme[3].phase === 'deload' || scheme[3].phase === 'high_accumulation', 'Week 4 should be deload or high accumulation')
})

runner.test('Periodization has intensity progression', () => {
    const scheme = periodization.generatePeriodizationScheme(userProfile, 6)
    const intensities = scheme.map(w => w.intensityPercent)

    // Semana 4 debe ser deload (baja intensidad)
    runner.assertTrue(intensities[3] < 0.65, 'Week 4 should be deload (low intensity)')

    // Intensidad debe aumentar después del deload
    runner.assertTrue(intensities[4] > intensities[3], 'Post-deload intensity should increase')
})

runner.test('Periodization includes deload', () => {
    const scheme = periodization.generatePeriodizationScheme(userProfile, 6)
    const hasDeload = scheme.some(w => w.phase === 'deload')
    runner.assertTrue(hasDeload, 'Must have deload week')
})

// ═══════════════════════════════════════════════════════════════════════════
// UNIT TESTS: LOAD CALCULATOR
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n🏋️ TESTING LOAD CALCULATOR...')

const loadCalc = new LoadCalculator()

runner.test('1RM estimation with Epley formula', () => {
    // 80kg x 8 reps → 1RM ≈ 105kg
    const result = loadCalc.estimate1RM(80, 8)
    runner.assertBetween(result, 100, 110, '80x8 should estimate 1RM 100-110')
})

runner.test('Calculate working load (% of 1RM)', () => {
    const result = loadCalc.calculateWorkingLoad({
        oneRM: 100,
        intensityPercent: 0.80,
        reps: 8
    })
    runner.assertBetween(result, 75, 85, '80% of 100kg should be 75-85')
})

runner.test('RPE adjusted load', () => {
    const baseLoad = 80
    const rpe7Load = loadCalc.adjustLoadForRPE(baseLoad, 7)
    const rpe9Load = loadCalc.adjustLoadForRPE(baseLoad, 9)

    runner.assertTrue(rpe7Load < rpe9Load, 'RPE 9 load should be heavier than RPE 7')
})

runner.test('Plate rounding works correctly', () => {
    const rounded = loadCalc.roundToPlates(84, 2.5)
    runner.assertTrue(rounded % 2.5 === 0, 'Should round to nearest 2.5kg')
    runner.assertBetween(rounded, 82.5, 85, 'Should be near original (84)')
})

// ═══════════════════════════════════════════════════════════════════════════
// UNIT TESTS: VOLUME VALIDATOR
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n📈 TESTING VOLUME VALIDATOR...')

const volumeValidator = new VolumeValidator()

runner.test('Volume limits by level N1', () => {
    const result = volumeValidator.validateVolume({
        exercises: 5,
        series: 10,
        muscleGroup: 'legs'
    }, 'N1')
    runner.assertTrue(result.isValid, 'N1 should accept 10 series on legs (8-12 range)')
})

runner.test('Volume limits by level N3', () => {
    const result = volumeValidator.validateVolume({
        exercises: 6,
        series: 16,
        muscleGroup: 'chest'
    }, 'N3')
    runner.assertTrue(result.isValid, 'N3 should accept 16 series on chest (12-20 range)')
})

runner.test('Detect overtraining', () => {
    const result = volumeValidator.validateVolume({
        exercises: 8,
        series: 25,
        muscleGroup: 'back'
    }, 'N2')
    runner.assertTrue(!result.isValid, 'Should flag 25 series as too much for N2 (max 16)')
})

// ═══════════════════════════════════════════════════════════════════════════
// UNIT TESTS: RPE CONVERTER
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n💪 TESTING RPE CONVERTER...')

const rpeConverter = new RPEConverter()

runner.test('RPE to RIR (reps in reserve)', () => {
    const rpe9RIR = rpeConverter.rpeToRIR(9)
    runner.assertEquals(rpe9RIR, 1, 'RPE 9 = 1 rep in reserve')

    const rpe6RIR = rpeConverter.rpeToRIR(6)
    runner.assertEquals(rpe6RIR, 4, 'RPE 6 = 4 reps in reserve')
})

runner.test('RPE affects working load', () => {
    const lightLoad = rpeConverter.adjustLoad(80, 5)  // RPE 5 - muy fácil
    const heavyLoad = rpeConverter.adjustLoad(80, 9)  // RPE 9 - muy difícil

    runner.assertTrue(lightLoad < heavyLoad, 'RPE 9 should have heavier load than RPE 5')
})

// ═══════════════════════════════════════════════════════════════════════════
// UNIT TESTS: MATH UTILS
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n🔢 TESTING MATH UTILS...')

runner.test('Multiple 1RM formula methods available', () => {
    const epley = MathUtils.estimate1RM(80, 8, 'epley')
    const brzycki = MathUtils.estimate1RM(80, 8, 'brzycki')

    // Ambas deberían estar en rango similar (100-110)
    runner.assertBetween(epley, 100, 110, 'Epley formula: 80x8')
    runner.assertBetween(brzycki, 100, 115, 'Brzycki formula: 80x8')
})

runner.test('Intensity calculation', () => {
    const intensity = MathUtils.calculateIntensity(80, 100)
    runner.assertEquals(intensity, 0.80, '80kg of 100kg = 80%')
})

runner.test('Progress load week to week', () => {
    const original = 80
    const progressed = MathUtils.progressLoad(original, 0.05)
    runner.assertBetween(progressed, 83, 85, '5% progression of 80kg should be 84kg')
})

// ═══════════════════════════════════════════════════════════════════════════
// INTEGRATION TESTS: DAY GENERATOR
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n📅 TESTING DAY GENERATOR...')

const dayGen = new DayGeneratorV2()

runner.test('Day generator produces valid day structure', () => {
    const day = dayGen.generateDay({
        dayType: 'PULL',
        userProfile: { level: 'N2', weight: 80, age: 28 },
        weekStructure: {
            phase: 'accumulation',
            intensityPercent: 0.70,
            rpe: 7,
            volumeMultiplier: 1.0
        }
    })

    runner.assertTrue(day.principalBlock, 'Should have principal block')
    runner.assertTrue(day.accesorioBlocks.length > 0, 'Should have accesorio blocks')
    runner.assertTrue(day.coreBlock, 'Should have core block')
})

runner.test('Day respects max series limit (22)', () => {
    const day = dayGen.generateDay({
        dayType: 'LEGS',
        userProfile: { level: 'N2', weight: 80, age: 28 },
        weekStructure: {
            phase: 'accumulation',
            intensityPercent: 0.70,
            rpe: 7,
            volumeMultiplier: 1.0
        }
    })

    runner.assertTrue(day.metadata.totalSeries <= 22, 'Day should not exceed 22 series')
})

runner.test('Day respects max duration (65 min)', () => {
    const day = dayGen.generateDay({
        dayType: 'PUSH',
        userProfile: { level: 'N2', weight: 80, age: 28 },
        weekStructure: {
            phase: 'accumulation',
            intensityPercent: 0.70,
            rpe: 7,
            volumeMultiplier: 1.0
        }
    })

    runner.assertTrue(day.metadata.estimatedDurationMin <= 65, 'Day should not exceed 65 min')
})

// ═══════════════════════════════════════════════════════════════════════════
// INTEGRATION TESTS: WEEK GENERATOR
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n📆 TESTING WEEK GENERATOR...')

const weekGen = new WeekGeneratorV2()

runner.test('Week respects frequency 4x', () => {
    const week = weekGen.generateWeek({
        weekNumber: 1,
        userProfile: { level: 'N2', frequency: 4, weight: 80, age: 28 },
        exerciseDatabase: {}
    })

    runner.assertEquals(week.days.length, 4, 'Frequency 4 should generate 4 days')
})

runner.test('Week respects frequency 5x', () => {
    const week = weekGen.generateWeek({
        weekNumber: 1,
        userProfile: { level: 'N2', frequency: 5, weight: 80, age: 28 },
        exerciseDatabase: {}
    })

    runner.assertEquals(week.days.length, 5, 'Frequency 5 should generate 5 days')
})

runner.test('Week contains variety of day types', () => {
    const week = weekGen.generateWeek({
        weekNumber: 1,
        userProfile: { level: 'N2', frequency: 4, weight: 80, age: 28 },
        exerciseDatabase: {}
    })

    const types = new Set(week.days.map(d => d.type))
    runner.assertTrue(types.size >= 3, 'Week should have variety of day types')
})

// ═══════════════════════════════════════════════════════════════════════════
// INTEGRATION TESTS: MESOCYCLE GENERATOR
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n🎯 TESTING MESOCYCLE GENERATOR (MAIN)...')

const mesocycleGen = new MesocycleGeneratorV2()

runner.test('Mesocycle generator creates complete mesociclo', () => {
    const mesocycle = mesocycleGen.generateMesocycle({
        name: 'Test User',
        age: 28,
        weight: 80,
        sex: 'M',
        level: 'N2',
        objective: 'hypertrophy',
        frequency: 4,
        weeks: 6
    })

    runner.assertTrue(mesocycle.weeks.length === 6, 'Should have 6 weeks')
    runner.assertTrue(mesocycle.weeks[3].phase === 'deload', 'Week 4 should be deload')
})

runner.test('Mesocycle respects user frequency throughout', () => {
    const mesocycle = mesocycleGen.generateMesocycle({
        name: 'Test User',
        age: 28,
        weight: 80,
        sex: 'M',
        level: 'N3',
        objective: 'hypertrophy',
        frequency: 5,
        weeks: 6
    })

    let allRespectFrequency = true
    for (const week of mesocycle.weeks) {
        if (week.days.length !== 5) {
            allRespectFrequency = false
            break
        }
    }

    runner.assertTrue(allRespectFrequency, 'All weeks should have 5 days for frequency 5')
})

runner.test('Mesocycle generates valid JSON structure', () => {
    const mesocycle = mesocycleGen.generateMesocycle({
        name: 'Test User',
        age: 28,
        weight: 80,
        sex: 'M',
        level: 'N2',
        objective: 'hypertrophy',
        frequency: 4,
        weeks: 6
    })

    runner.assertTrue(mesocycle.meta, 'Should have meta')
    runner.assertTrue(mesocycle.user, 'Should have user')
    runner.assertTrue(mesocycle.weeks, 'Should have weeks')
    runner.assertTrue(mesocycle.statistics, 'Should have statistics')
})

// ═══════════════════════════════════════════════════════════════════════════
// RUN ALL TESTS
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n' + '='.repeat(60))
console.log('🧪 RUNNING ALL UNIT & INTEGRATION TESTS...')
console.log('='.repeat(60))

// Run specific test if import arg provided
export async function runAllTests() {
    return runner.summary()
}

export { TestRunner }
