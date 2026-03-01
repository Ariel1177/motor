/**
 * MESOCICLOS NICROSS - PROGRESIÓN DE 5-6 SEMANAS
 * 
 * Genera rutinas con progresión real:
 * - Semanas de sobrecarga, mantenimiento, descarga
 * - Pesos específicos por serie
 * - Variaciones técnicas (pausa, unilateral, etc)
 * - Estructura de bloques por día
 * - Patrones musculares inteligentes
 */

import { generarRutinaNICROSS } from './motorNICROSS.js'
import NIVELES_NICROSS from '../models/nivelesNICROSS.js'
import CONFIG_NICROSS from '../config/configNICROSS.js'

/**
 * FUNCIÓN PRINCIPAL
 * Genera mesociclo completo de 5-6 semanas con progresión
 */
export function generarMesocicloNICROSS(usuario, baseEjercicios, duracionSemanas = 5) {

    try {
        // Mapear objetivos a los disponibles en la base de datos
        const mapeoObjetivos = {
            "hipertrofia": "hipertrofia",
            "fuerza": "fuerza",
            "resistencia": "hipertrofia",    // Resistencia muscular → Hipertrofia (volumen)
            "definicion": "hipertrofia"      // Definición → Hipertrofia (con déficit calórico)
        }

        const objetivoFinal = mapeoObjetivos[usuario.objetivo] || "hipertrofia"

        // Crear copia del usuario con objetivo mapeado
        const usuarioMapeado = {
            ...usuario,
            objetivo: objetivoFinal,
            objetivoOriginal: usuario.objetivo
        }

        // Validar duración (5 o 6 semanas)
        if (duracionSemanas < 5 || duracionSemanas > 6) {
            duracionSemanas = 5
        }

        // Generar estructura base
        const mesociclo = {
            usuario: {
                nombre: usuarioMapeado.nombre,
                nivel: usuarioMapeado.nivelFinal || usuarioMapeado.nivel,
                objetivo: usuarioMapeado.objetivoOriginal || usuarioMapeado.objetivo  // Mostrar original
            },

            configuracion: {
                duracionSemanas,
                inicioSemana: 2, // Comienza en semana 2 del ciclo (semana 1 es descarga/adaptación)
                finSemana: duracionSemanas + 1,
                filosofia: "NICROSS - Progresión lineal con picos y deloads"
            },

            semanas: []
        }

        // Generar cada semana
        for (let s = 2; s <= mesociclo.configuracion.finSemana; s++) {
            const semana = generarSemana(s, usuarioMapeado, baseEjercicios)
            mesociclo.semanas.push(semana)
        }

        return mesociclo

    } catch (error) {
        console.error("❌ Error generando mesociclo:", error.message)
        throw error
    }
}

/**
 * Genera una semana completa de entrenamiento
 */
function generarSemana(numeroSemana, usuario, baseEjercicios) {

    // Determinar características de la semana según número
    const caracteristicas = caracterizarSemana(numeroSemana)

    const semana = {
        numero: numeroSemana,
        titulo: `SEMANA ${numeroSemana} - ${caracteristicas.titulo}`,
        enfoque: caracteristicas.enfoque,
        intensidadPromedio: caracteristicas.intensidad,
        volumen: caracteristicas.volumen,
        moduloRPE: caracteristicas.moduloRPE,
        descripcion: caracteristicas.descripcion,

        dias: [
            generarDiaPull(numeroSemana, usuario),
            generarDiaPush(numeroSemana, usuario),
            generarDiaMetabolico(numeroSemana),
            generarDiaBack(numeroSemana, usuario),
            generarDiaLegs(numeroSemana, usuario)
        ]
    }

    return semana
}

/**
 * Caracteriza qué tipo de semana es (según el número)
 * Semana 2,3,5,6 = Sobrecarga
 * Semana 4 = Deload
 */
function caracterizarSemana(numeroSemana) {

    const caracteristicas = {
        2: {
            titulo: "Acumulación I",
            enfoque: "hipertrofia",
            intensidad: 75,
            volumen: "alto",
            moduloRPE: "7-8/10",
            descripcion: "Inicio de mesociclo, volumen moderado, pesos crecientes"
        },
        3: {
            titulo: "Acumulación II",
            enfoque: "fuerza-hipertrofia",
            intensidad: 78,
            volumen: "muy alto",
            moduloRPE: "8-9/10",
            descripcion: "Máximo volumen, pesos mayores, variaciones introducidas"
        },
        4: {
            titulo: "Descarga / Deload",
            enfoque: "recuperación",
            intensidad: 65,
            volumen: "bajo",
            moduloRPE: "5-6/10",
            descripcion: "Semana de recuperación, pesos bajos, pocas series"
        },
        5: {
            titulo: "Intensificación",
            enfoque: "fuerza",
            intensidad: 82,
            volumen: "alto",
            moduloRPE: "8-9/10",
            descripcion: "Pesos pesados, volumen controlado, máxima densidad"
        },
        6: {
            titulo: "Finalización",
            enfoque: "fuerza-hipertrofia",
            intensidad: 80,
            volumen: "alto",
            moduloRPE: "8/10",
            descripcion: "Peak final, consolidación de ganancias"
        }
    }

    return caracteristicas[numeroSemana] || caracteristicas[2]
}

/**
 * Genera DÍA 1 - PULL (Espalda/posteriores)
 */
function generarDiaPull(semana, usuario) {

    const baseWeight = {
        2: { muerto: 80, hip: 75, curl: 20 },
        3: { muerto: 85, hip: 80, curl: 22.5 },
        4: { muerto: 70, hip: 65, curl: 15 }, // Deload
        5: { muerto: 90, hip: 85, curl: 25 },
        6: { muerto: 85, hip: 80, curl: 25 }
    }

    const pesos = baseWeight[semana] || baseWeight[2]

    return {
        numero: 1,
        titulo: `DÍA 1 - PULL (Espalda/Posteriores)`,
        patron: "pull",
        gruposMusculares: ["espalda", "posterior cadena"],

        bloques: [
            {
                numero: 1,
                tipo: "principal",
                titulo: "BLOQUE 1 - Fuerza Principal",
                proposito: "Máximo estímulo",
                ejercicios: [
                    {
                        nombre: "Peso muerto convencional",
                        variacion: semana === 2 ? "convencional" : semana === 3 ? "agarré mixto" : semana === 5 ? "convencional" : "convencional",
                        series: [
                            { serie: 1, reps: 8, peso: pesos.muerto, notas: "" },
                            { serie: 2, reps: 8, peso: pesos.muerto + 5, notas: "" },
                            { serie: 3, reps: 8, peso: pesos.muerto + 10, notas: "" },
                            { serie: 4, reps: 8, peso: pesos.muerto + 10, notas: semana === 3 ? "última serie + 1 rep si posible" : "" }
                        ],
                        demandaSNC: 9,
                        descansoJSON: 240
                    }
                ]
            },

            {
                numero: 2,
                tipo: "complementario",
                titulo: "BLOQUE 2 - Complementarios",
                proposito: "Volumen y balanceo",
                ejercicios: semana === 4 ?
                    [
                        {
                            nombre: "Remo inclinado",
                            series: [
                                { serie: 1, reps: 10, peso: 50, notas: "" },
                                { serie: 2, reps: 10, peso: 50, notas: "" },
                                { serie: 3, reps: 10, peso: 50, notas: "" }
                            ]
                        }
                    ] :
                    [
                        {
                            nombre: "Hip thrust con pausa arriba",
                            variacion: semana === 3 ? "con banda" : semana === 5 ? "pesado + pausa larga" : "con pausa",
                            series: semana === 3 ?
                                [{ serie: 1, reps: 8, peso: pesos.hip, notas: "pausa 2''" },
                                { serie: 2, reps: 8, peso: pesos.hip, notas: "pausa 2''" },
                                { serie: 3, reps: 8, peso: pesos.hip, notas: "pausa 2''" },
                                { serie: 4, reps: 8, peso: pesos.hip, notas: "pausa 2''" }]
                                :
                                [{ serie: 1, reps: 15, peso: pesos.hip, notas: "" },
                                { serie: 2, reps: 15, peso: pesos.hip, notas: "" },
                                { serie: 3, reps: 15, peso: pesos.hip, notas: "" }],
                            demandaSNC: 5
                        },
                        {
                            nombre: "Subida lateral con barra",
                            variacion: semana === 3 ? "alta" : "",
                            series: semana === 3 ?
                                [{ serie: 1, reps: "8+8", peso: pesos.curl + 2.5, notas: "" },
                                { serie: 2, reps: "8+8", peso: pesos.curl + 2.5, notas: "" },
                                { serie: 3, reps: "8+8", peso: pesos.curl + 2.5, notas: "" }]
                                :
                                [{ serie: 1, reps: 15, peso: pesos.curl, notas: "" },
                                { serie: 2, reps: 15, peso: pesos.curl, notas: "" },
                                { serie: 3, reps: 15, peso: pesos.curl, notas: "" }]
                        }
                    ]
            },

            {
                numero: 3,
                tipo: "final",
                titulo: "BLOQUE FINAL - Zona Media/Core",
                proposito: "Estabilidad y cierre",
                ejercicios: [
                    {
                        nombre: "Caminata con banda + isométrico + empuje",
                        series: [
                            { serie: 1, reps: "20 pasos + 20'' iso + empuje", notas: "" },
                            { serie: 2, reps: "20 pasos + 20'' iso + empuje", notas: "" },
                            { serie: 3, reps: "20 pasos + 20'' iso + empuje", notas: "" }
                        ]
                    }
                ]
            }
        ]
    }
}

/**
 * Genera DÍA 2 - PUSH (Pecho/Hombros)
 */
function generarDiaPush(semana, usuario) {

    const baseWeight = {
        2: { press: 40, vuelo: 35, militar: 30 },
        3: { press: 42.5, vuelo: 35, militar: 32.5 },
        4: { press: 35, vuelo: 30, militar: 25 }, // Deload
        5: { press: 45, vuelo: 37.5, militar: 35 },
        6: { press: 45, vuelo: 37.5, militar: 35 }
    }

    const pesos = baseWeight[semana] || baseWeight[2]

    return {
        numero: 2,
        titulo: `DÍA 2 - PUSH (Pecho/Hombros)`,
        patron: "push",
        gruposMusculares: ["pecho", "hombros", "tríceps"],

        bloques: [
            {
                numero: 1,
                tipo: "principal",
                titulo: "BLOQUE 1 - Press Principal",
                ejercicios: [
                    {
                        nombre: "Press inclinado con mancuernas",
                        variacion: semana === 3 ? "agarre neutro" : "inclinado",
                        series: [
                            { serie: 1, reps: 10, peso: pesos.press, notas: "" },
                            { serie: 2, reps: 10, peso: pesos.press, notas: "" },
                            { serie: 3, reps: 10, peso: pesos.press, notas: "" },
                            { serie: 4, reps: 10, peso: pesos.press, notas: semana === 3 ? "última +1 si posible" : "" }
                        ]
                    },
                    {
                        nombre: "Vuelo acostado",
                        series: [
                            { serie: 1, reps: 15, peso: pesos.vuelo, notas: "" },
                            { serie: 2, reps: 15, peso: pesos.vuelo, notas: "" },
                            { serie: 3, reps: 15, peso: pesos.vuelo, notas: "" }
                        ]
                    }
                ]
            },

            {
                numero: 2,
                tipo: "complementario",
                titulo: "BLOQUE 2 - Complementarios",
                ejercicios: [
                    {
                        nombre: "Landmine press unilateral",
                        variacion: semana === 3 ? "unilateral" : "",
                        series: semana === 3 ?
                            [{ serie: 1, reps: "10+10", peso: 30, notas: "cada lado" },
                            { serie: 2, reps: "10+10", peso: 30, notas: "cada lado" },
                            { serie: 3, reps: "10+10", peso: 30, notas: "cada lado" }]
                            :
                            [{ serie: 1, reps: 12, peso: 25, notas: "" },
                            { serie: 2, reps: 12, peso: 25, notas: "" },
                            { serie: 3, reps: 12, peso: 25, notas: "" }]
                    },
                    {
                        nombre: "Fondos en paralelas",
                        variacion: semana === 5 ? "con lastre +5kg" : semana === 3 ? "con 5kg" : "",
                        series: semana === 5 ?
                            [{ serie: 1, reps: 12, peso: 5, notas: "lastre" },
                            { serie: 2, reps: 12, peso: 5, notas: "lastre" },
                            { serie: 3, reps: 12, peso: 5, notas: "lastre" }]
                            :
                            [{ serie: 1, reps: 15, peso: 0, notas: "solo peso corporal o 5kg" },
                            { serie: 2, reps: 15, peso: 0, notas: "solo peso corporal o 5kg" },
                            { serie: 3, reps: 15, peso: 0, notas: "solo peso corporal o 5kg" }]
                    }
                ]
            },

            {
                numero: 3,
                tipo: "final",
                titulo: "BLOQUE FINAL - Hombros/Core",
                ejercicios: [
                    {
                        nombre: "Elevaciones laterales 1 y ½ rep",
                        series: [
                            { serie: 1, reps: 15, peso: pesos.militar, notas: "1 full + ½" },
                            { serie: 2, reps: 15, peso: pesos.militar, notas: "1 full + ½" },
                            { serie: 3, reps: 15, peso: pesos.militar, notas: "1 full + ½" }
                        ]
                    },
                    {
                        nombre: "Jalón a la cara",
                        series: [
                            { serie: 1, reps: 15, peso: 25, notas: "" },
                            { serie: 2, reps: 15, peso: 25, notas: "" },
                            { serie: 3, reps: 15, peso: 25, notas: "" }
                        ]
                    }
                ]
            },

            {
                numero: 4,
                tipo: "core",
                titulo: "CORE",
                ejercicios: [
                    {
                        nombre: "Isométrico colgado + rodillas a cadera",
                        series: [
                            { serie: 1, duracion: "40'' + 10", notas: "alternado" },
                            { serie: 2, duracion: "40'' + 10", notas: "alternado" },
                            { serie: 3, duracion: "40'' + 10", notas: "alternado" }
                        ]
                    }
                ]
            }
        ]
    }
}

/**
 * Genera DÍA 3 - METABÓLICO (Cardio/AMRAP)
 */
function generarDiaMetabolico(semana) {

    const tiposMetabolico = {
        2: {
            tipo: "AMRAP 24'",
            ejercicios: [
                "15'' Ondas con soga",
                "10 Push press × 22.5 kg (ambas)",
                "20 Russian twist × 10 kg",
                "20 pasos caminata de oso",
                "30'' Farmer pesado"
            ],
            final: "2 vueltas: Ruedita lenta ×10 + Slam estocada ×30''"
        },
        3: {
            tipo: "AMRAP 24'",
            ejercicios: [
                "12 slam alternado estocada × 9 kg",
                "10 Cluster × 30 kg",
                "4 subidas soga",
                "20 Russian twist × 10 kg",
                "10 Sit ups con barra"
            ],
            final: "2 vueltas: Rodillas cadera ×10 + Bicicleta abs ×30''"
        },
        4: {
            tipo: "Aeróbico Continuo 15'",
            ejercicios: [
                "Saltar a la comba 2 min",
                "Rower 10 cal",
                "Bike 10 cal",
                "Burpees x5"
            ],
            final: "Estiramientos 5'"
        },
        5: {
            tipo: "EMOM 18'",
            ejercicios: [
                "Min 1-3: Sentadilla + Press × 40 kg (10 reps)",
                "Min 4-6: Pies a la barra (12 reps)",
                "Min 7-9: Ondas soga (30'')",
                "Min 10-12: Cluster × 30 kg (8 reps)",
                "Min 13-15: Slam × 9 kg (8 reps)",
                "Min 16-18: Russian twist × 10 kg (20 reps)"
            ],
            final: "AMRAP 8': 6 burpees cajon + 8 salto sentadilla + 8 plancha"
        },
        6: {
            tipo: "AMRAP 20'",
            ejercicios: [
                "8 Push press × 30 kg",
                "10 Slam suelo × 9 kg",
                "20 pasos caminata oso",
                "20 Russian twist × 10 kg"
            ],
            final: "Aeróbico 8': 6 saltos plancha + 10 saltos podio + bisagras ×12"
        }
    }

    const config = tiposMetabolico[semana] || tiposMetabolico[2]

    return {
        numero: 3,
        titulo: `DÍA 3 - METABOLICO (${config.tipo})`,
        tipo: config.tipo,
        gruposMusculares: ["full body"],

        proposito: "Acondicionamiento, potencia, trabajo metabólico",

        bloques: [
            {
                numero: 1,
                tipo: "metabolico",
                titulo: config.tipo,
                ejercicios: config.ejercicios.map((e, i) => ({
                    posicion: i + 1,
                    descripcion: e
                })),
                final: config.final
            }
        ]
    }
}

/**
 * Genera DÍA 4 - BACK (Espalda/Brazos)
 */
function generarDiaBack(semana, usuario) {

    const baseWeight = {
        2: { dominada: "bw", remo: 30, jalon: 50, curl: 25 },
        3: { dominada: "+2.5kg", remo: 32.5, jalon: 55, curl: 27.5 },
        4: { dominada: "bw", remo: 25, jalon: 40, curl: 20 }, // Deload
        5: { dominada: "+5kg", remo: 35, jalon: 60, curl: 30 },
        6: { dominada: "+5kg", remo: 40, jalon: 65, curl: 32.5 }
    }

    const pesos = baseWeight[semana] || baseWeight[2]

    return {
        numero: 4,
        titulo: `DÍA 4 - BACK (Espalda/Brazos)`,
        patron: "pull",
        gruposMusculares: ["espalda", "bíceps", "antebrazo"],

        bloques: [
            {
                numero: 1,
                tipo: "principal",
                titulo: "BLOQUE 1 - Espalda Pesada",
                ejercicios: [
                    {
                        nombre: "Dominadas",
                        variacion: semana === 2 ? "peso corporal" : semana === 3 ? "peso corporal" : semana === 4 ? "peso corporal" : semana === 5 ? "lastradas +5kg" : "lastradas +5kg",
                        series: [
                            { serie: 1, reps: 6, peso: pesos.dominada, notas: "" },
                            { serie: 2, reps: 6, peso: pesos.dominada, notas: "" },
                            { serie: 3, reps: 6, peso: pesos.dominada, notas: "" },
                            { serie: 4, reps: 6, peso: pesos.dominada, notas: semana === 3 ? "máximas reps" : "" }
                        ]
                    },
                    {
                        nombre: "Remo unilateral",
                        variacion: semana === 3 ? "lento cada lado" : semana === 5 ? "rápido" : "",
                        series: [
                            { serie: 1, reps: "15+15", peso: pesos.remo, notas: "cada lado" },
                            { serie: 2, reps: "15+15", peso: pesos.remo, notas: "cada lado" },
                            { serie: 3, reps: "15+15", peso: pesos.remo, notas: "cada lado" }
                        ]
                    }
                ]
            },

            {
                numero: 2,
                tipo: "complementario",
                titulo: "BLOQUE 2 - Brazos",
                ejercicios: [
                    {
                        nombre: "Jalón a la cara / alto",
                        series: [
                            { serie: 1, reps: 15, peso: pesos.jalon, notas: "" },
                            { serie: 2, reps: 15, peso: pesos.jalon, notas: "" },
                            { serie: 3, reps: 15, peso: pesos.jalon, notas: "" }
                        ]
                    },
                    {
                        nombre: "Curl martillo / inclinado",
                        variacion: semana === 3 ? "cruzado" : "martillo",
                        series: [
                            { serie: 1, reps: 12, peso: pesos.curl - 5, notas: "" },
                            { serie: 2, reps: 12, peso: pesos.curl - 5, notas: "" },
                            { serie: 3, reps: 12, peso: pesos.curl - 5, notas: "" }
                        ]
                    },
                    {
                        nombre: "Extensión de tríceps",
                        series: [
                            { serie: 1, reps: 15, peso: pesos.curl - 5, notas: "" },
                            { serie: 2, reps: 15, peso: pesos.curl - 5, notas: "" },
                            { serie: 3, reps: 15, peso: pesos.curl - 5, notas: "" }
                        ]
                    }
                ]
            },

            {
                numero: 3,
                tipo: "final",
                titulo: "BLOQUE FINAL",
                ejercicios: [
                    {
                        nombre: "Face pull + Posteriores de pie",
                        series: [
                            { serie: 1, reps: "15 + 15", peso: "20+20", notas: "paired set" },
                            { serie: 2, reps: "15 + 15", peso: "20+20", notas: "paired set" },
                            { serie: 3, reps: "15 + 15", peso: "20+20", notas: "paired set" }
                        ]
                    },
                    {
                        nombre: "Flexiones con banda",
                        series: [
                            { serie: 1, reps: 12, peso: "banda", notas: "" },
                            { serie: 2, reps: 12, peso: "banda", notas: "" },
                            { serie: 3, reps: 12, peso: "banda", notas: "" }
                        ]
                    }
                ]
            }
        ]
    }
}

/**
 * Genera DÍA 5 - LEGS (Piernas)
 */
function generarDiaLegs(semana, usuario) {

    const baseWeight = {
        2: { squat: 60, desplante: 22.5, muerto: 30, quad: 45, gemelo: 35 },
        3: { squat: 65, desplante: 25, muerto: 30, quad: 50, gemelo: 40 },
        4: { squat: 50, desplante: 20, muerto: 25, quad: 40, gemelo: 30 }, // Deload
        5: { squat: 70, desplante: 27.5, muerto: 35, quad: 60, gemelo: 50 },
        6: { squat: 75, desplante: 30, muerto: 35, quad: 70, gemelo: 50 }
    }

    const pesos = baseWeight[semana] || baseWeight[2]

    return {
        numero: 5,
        titulo: `DÍA 5 - LEGS (Piernas)`,
        patron: "lower",
        gruposMusculares: ["cuádriceps", "posterior", "glúteo", "pantorrilla"],

        bloques: [
            {
                numero: 1,
                tipo: "principal",
                titulo: "BLOQUE 1 - Pierna Pesada",
                ejercicios: [
                    {
                        nombre: "Sentadilla frontal a caja",
                        variacion: semana === 2 ? "a caja" : semana === 3 ? "sumo" : semana === 4 ? "frontal caja" : semana === 5 ? "frontal 8 reps" : semana === 6 ? "frontal" : "caja",
                        series: [
                            { serie: 1, reps: 8, peso: pesos.squat, notas: "" },
                            { serie: 2, reps: 8, peso: pesos.squat, notas: "" },
                            { serie: 3, reps: 8, peso: pesos.squat, notas: "" },
                            { serie: 4, reps: 8, peso: pesos.squat, notas: "" }
                        ]
                    }
                ]
            },

            {
                numero: 2,
                tipo: "complementario",
                titulo: "BLOQUE 2 - Volumen Pierna",
                ejercicios: [
                    {
                        nombre: "Desplante atrás largo",
                        variacion: semana === 5 ? "lento" : "",
                        series: [
                            { serie: 1, reps: "10+10", peso: pesos.desplante, notas: "cada lado" },
                            { serie: 2, reps: "10+10", peso: pesos.desplante, notas: "cada lado" },
                            { serie: 3, reps: "10+10", peso: pesos.desplante, notas: "cada lado" }
                        ]
                    },
                    {
                        nombre: "Peso muerto unilateral",
                        variacion: semana === 5 ? "lento" : "",
                        series: [
                            { serie: 1, reps: semana === 3 ? "12+12" : "12+12", peso: pesos.muerto, notas: "cada lado" },
                            { serie: 2, reps: semana === 3 ? "12+12" : "12+12", peso: pesos.muerto, notas: "cada lado" },
                            { serie: 3, reps: semana === 3 ? "12+12" : "12+12", peso: pesos.muerto, notas: "cada lado" }
                        ]
                    },
                    {
                        nombre: "Sillón cuádriceps unilateral",
                        variacion: semana === 5 ? "rápido" : "",
                        series: [
                            { serie: 1, reps: "12+12", peso: pesos.quad, notas: "cada lado" },
                            { serie: 2, reps: "12+12", peso: pesos.quad, notas: "cada lado" },
                            { serie: 3, reps: "12+12", peso: pesos.quad, notas: "cada lado" }
                        ]
                    }
                ]
            },

            {
                numero: 3,
                tipo: "final",
                titulo: "BLOQUE FINAL - Zona Media/Gémelos",
                ejercicios: [
                    {
                        nombre: "Plancha lateral dinámica",
                        series: [
                            { serie: 1, duracion: "30'' lado 1", notas: "" },
                            { serie: 2, duracion: "30'' lado 2", notas: "" },
                            { serie: 3, duracion: "30'' lado 1", notas: "" }
                        ]
                    },
                    {
                        nombre: "Elevación de gémelos",
                        variacion: semana === 3 ? "en disco + carga" : semana === 5 ? "en step" : "simple",
                        series: [
                            { serie: 1, reps: 20, peso: pesos.gemelo, notas: "" },
                            { serie: 2, reps: 20, peso: pesos.gemelo, notas: "" },
                            { serie: 3, reps: 20, peso: pesos.gemelo, notas: "" },
                            { serie: 4, reps: 20, peso: pesos.gemelo, notas: semana === 3 ? "con carga" : "" }
                        ]
                    }
                ]
            }
        ]
    }
}

export default generarMesocicloNICROSS
