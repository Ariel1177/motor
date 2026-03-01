/**
 * Test Script para NICROSS V2 Generator
 * Ejecutar: node test_v2_generator.js
 */

import { MesocycleGeneratorV2 } from './engine/v2/generators/mesocycleGeneratorV2.js'

console.log('🧪 INICIANDO TEST DE GENERADOR V2...\n')

// Simular datos del formulario
const testUserData = {
    name: "Juan García",
    sex: "M",
    age: 28,
    weight: 75,
    height: 178,
    experience: 12,
    level: "N3",
    objective: "hipertrofia",
    frequency: 5,
    injuries: [],
    pregnant: false,
    weeks: 6,
    equipment: ['barbell', 'dumbbell', 'machine']
}

try {
    console.log(`📝 Datos de Usuario:`)
    console.log(`   Nombre: ${testUserData.name}`)
    console.log(`   Nivel: ${testUserData.level}`)
    console.log(`   Frecuencia: ${testUserData.frequency}x`)
    console.log(`   Objetivo: ${testUserData.objective}`)
    console.log()

    // Crear generador
    const generator = new MesocycleGeneratorV2()
    console.log('✅ Generador instanciado\n')

    // Generar mesociclo
    console.log('🚀 Generando mesociclo completo...\n')
    const mesocycle = generator.generateMesocycle(testUserData)

    if (!mesocycle) {
        throw new Error('El generador retornó undefined o null')
    }

    // Validar estructura
    console.log('\n✅ MESOCICLO GENERADO EXITOSAMENTE\n')
    console.log('📊 Estructura:')
    console.log(`   - Version: ${mesocycle.meta?.version}`)
    console.log(`   - Semanas: ${mesocycle.weeks?.length}`)

    if (mesocycle.weeks && mesocycle.weeks.length > 0) {
        console.log(`   - Días totales: ${mesocycle.weeks.reduce((sum, w) => sum + (w.days?.length || 0), 0)}`)
    }

    console.log(`   - Validación: ${mesocycle.validation?.valid ? '✅ VÁLIDO' : '❌ INVÁLIDO'}`)

    if (mesocycle.validation?.warnings?.length > 0) {
        console.log(`   - Avisos: ${mesocycle.validation.warnings.length}`)
        mesocycle.validation.warnings.slice(0, 5).forEach(w => {
            console.log(`     • ${w}`)
        })
        if (mesocycle.validation.warnings.length > 5) {
            console.log(`     ... y ${mesocycle.validation.warnings.length - 5} más`)
        }
    }

    // Mostrar primera semana
    if (mesocycle.weeks && mesocycle.weeks[0]) {
        const week1 = mesocycle.weeks[0]
        console.log(`\n📆 Semana 1:`)
        console.log(`   - Fase: ${week1.phaseName}`)
        console.log(`   - Días: ${week1.days?.length}`)
        console.log(`   - RPE: ${week1.rpe}`)
        console.log(`   - Intensidad: ${(week1.intensityPercent * 100).toFixed(0)}%`)

        if (week1.days && week1.days[0]) {
            const day1 = week1.days[0]
            console.log(`\n   📝 Primer Día (${day1.type}):`)
            console.log(`      - Ejercicios: ${day1.metadata?.totalExercises}`)
            console.log(`      - Series: ${day1.metadata?.totalSeries}`)
            console.log(`      - Duración: ~${day1.metadata?.estimatedDurationMin} min`)

            if (day1.principalBlock) {
                console.log(`      - Principal: ${day1.principalBlock.exercise?.nameES}`)
                console.log(`      - Reps: ${day1.principalBlock.repsMin}-${day1.principalBlock.repsMax}`)
            }
        }
    }

    console.log('\n✨ TEST COMPLETADO EXITOSAMENTE\n')
    process.exit(0)

} catch (error) {
    console.error('\n❌ ERROR DURANTE TEST:\n')
    console.error(`Mensaje: ${error.message}`)
    console.error(`\nStack Trace:`)
    console.error(error.stack)
    process.exit(1)
}
