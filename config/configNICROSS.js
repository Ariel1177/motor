/**
 * CONFIGURACIÓN COMPLETA SISTEMA NICROSS
 * 
 * Define todas las constantes, límites y reglas del sistema
 * Punto centralizado para administrar la filosofía NICROSS
 */

export const CONFIG_NICROSS = {

    // ============================================
    // LÍMITES INNEGOCIABLES NICROSS
    // ============================================
    limites: {
        ejerciciosPorSesionMax: 8,
        seriesRealesMaximo: 22,
        duracionSesionMinuto: 60,
        duracionSesionMaximo: 65,
        descansoMinimoEntreSesiones: 24 // horas
    },

    // ============================================
    // ZONAS DE INTENSIDAD (Sistema NICROSS)
    // ============================================
    zonasIntensidad: {
        ALTA: {
            id: "alta",
            rango: "90-100%",
            minimo: 90,
            maximo: 100,
            foco: "Fuerza máxima",
            reclutamientoFibras: "Alto",
            volumen: "Bajo",
            descansoMinimo: 240, // segundos
            metodosPermitidos: ["fuerza_maxima", "cluster", "potencia_explosiva"],
            recuperacionDias: 3,
            peligroSNC: "Alto"
        },
        MEDIA: {
            id: "media",
            rango: "75-90%",
            minimo: 75,
            maximo: 90,
            foco: "Fuerza e hipertrofia",
            reclutamientoFibras: "Moderado-Alto",
            volumen: "Moderado",
            descansoMinimo: 120,
            metodosPermitidos: ["hipertrofia_progresiva", "series_descendentes", "rest_pause"],
            recuperacionDias: 2,
            peligroSNC: "Moderado"
        },
        MEDIA_BAJA: {
            id: "media-baja",
            rango: "50-75%",
            minimo: 50,
            maximo: 75,
            foco: "Trabajo estructural y base",
            reclutamientoFibras: "Moderado",
            volumen: "Alto",
            descansoMinimo: 60,
            metodosPermitidos: ["hipertrofia_progresiva", "fuerza_basica"],
            recuperacionDias: 1,
            peligroSNC: "Bajo"
        },
        BAJA: {
            id: "baja",
            rango: "<50%",
            minimo: 0,
            maximo: 50,
            foco: "Aeróbico o recuperación activa",
            reclutamientoFibras: "Bajo",
            volumen: "Muy alto",
            descansoMinimo: 30,
            metodosPermitidos: ["metabolico", "cardio"],
            recuperacionDias: 0,
            peligroSNC: "Muy bajo"
        }
    },

    // ============================================
    // MÉTODOS DE ENTRENAMIENTO PERMITIDOS
    // ============================================
    metodosEntrenamiento: {
        fuerza_basica: {
            id: "fuerza_basica",
            nombre: "Fuerza Básica",
            series: "3-4",
            repeticiones: "6-10",
            intensidad: "70-85%",
            descanso: "2-3 min",
            nivelMinimo: "N1",
            factorFatiga: 7
        },
        hipertrofia_progresiva: {
            id: "hipertrofia_progresiva",
            nombre: "Hipertrofia Progresiva",
            series: "3-4",
            repeticiones: "8-15",
            intensidad: "65-80%",
            descanso: "60-90 seg",
            nivelMinimo: "N1",
            factorFatiga: 6
        },
        series_descendentes: {
            id: "series_descendentes",
            nombre: "Series Descendentes",
            series: "1-2",
            repeticiones: "6-15",
            intensidad: "75-90%",
            descanso: "mínimo",
            nivelMinimo: "N2",
            factorFatiga: 8
        },
        rest_pause: {
            id: "rest_pause",
            nombre: "Rest Pause",
            series: "1-2",
            repeticiones: "6-12",
            intensidad: "75-90%",
            descanso: "15-20 seg",
            nivelMinimo: "N3",
            factorFatiga: 9
        },
        cluster: {
            id: "cluster",
            nombre: "Cluster",
            series: "varios mini-sets",
            repeticiones: "1-5",
            intensidad: "85-100%",
            descanso: "20-30 seg",
            nivelMinimo: "N3",
            factorFatiga: 9
        },
        potencia_explosiva: {
            id: "potencia_explosiva",
            nombre: "Potencia Explosiva",
            series: "3-5",
            repeticiones: "1-5",
            intensidad: "30-60%",
            descanso: "2-3 min",
            nivelMinimo: "N3",
            factorFatiga: 8
        },
        supersets: {
            id: "supersets",
            nombre: "Supersets",
            series: "3-4",
            repeticiones: "6-12",
            intensidad: "65-80%",
            descanso: "90 seg",
            nivelMinimo: "N2",
            factorFatiga: 8
        },
        fuerza_maxima: {
            id: "fuerza_maxima",
            nombre: "Fuerza Máxima",
            series: "4-5",
            repeticiones: "1-5",
            intensidad: "85-100%",
            descanso: "3-4 min",
            nivelMinimo: "N3",
            factorFatiga: 10
        }
    },

    // ============================================
    // BLOQUES DE UNA SESIÓN NICROSS
    // ============================================
    bloqueSesion: {
        ACTIVACION: {
            id: "activacion",
            nombre: "Activación",
            duracionMinuto: 10,
            objetivo: "Preparar articulaciones, SNC y musculatura",
            componentes: ["movilidad", "activacion_muscular", "preparacion_tecnica"],
            obligatorio: true
        },
        PRINCIPAL: {
            id: "principal",
            nombre: "Bloque Principal",
            duracionMinuto: "30-45",
            objetivo: "Foco principal del día",
            metodosIntensivos: 1,
            obligatorio: true
        },
        COMPLEMENTARIO: {
            id: "complementario",
            nombre: "Bloque Complementario",
            duracionMinuto: "10-15",
            objetivo: "Apoyo a objetivos principales",
            metodosIntensivos: 0,
            obligatorio: true
        },
        METABOLICO: {
            id: "metabolico",
            nombre: "Bloque Metabólico",
            duracionMinuto: "10-15",
            objetivo: "Acondicionamiento y densidad",
            metodosIntensivos: 0,
            obligatorio: false,
            recomendado: "Especialmente para descenso de grasa"
        },
        CORE: {
            id: "core",
            nombre: "Core + Fin",
            duracionMinuto: "5-10",
            objetivo: "Estabilidad central",
            ejerciciosMaximo: 2,
            obligatorio: false
        }
    },

    // ============================================
    // PROGRESIÓN PLANIFICADA
    // ============================================
    progresion: {
        mesociclo: {
            duracion: 4,
            unidad: "semanas",
            estructura: [
                { semana: 1, foco: "Adaptación", intensidad: "normal" },
                { semana: 2, foco: "Sobrecarga", intensidad: "incrementada" },
                { semana: 3, foco: "Máximo estímulo", intensidad: "máxima" },
                { semana: 4, foco: "Descarga", intensidad: "reducida" }
            ]
        },
        alternanciaFrequencia: {
            duracion: 2,
            unidad: "semanas",
            descripcion: "Alterna volumen y frecuencia muscular"
        },
        controlFatiga: {
            umbralMaximo: 7, // escala 0-10
            accionAutomatic: "Semana de descarga"
        }
    },

    // ============================================
    // PATRONES DE ENTRENAMIENTO
    // ============================================
    patrones: {
        full_body: {
            id: "full_body",
            nombre: "Full Body",
            frecuencia: "2-3 días",
            recomendadoPara: ["N1", "mayores35", "principiantes"],
            grupos: ["superior", "inferior", "core"]
        },
        superior_inferior: {
            id: "superior_inferior",
            nombre: "Superior/Inferior",
            frecuencia: "4 días",
            recomendadoPara: ["N2", "N3"],
            grupos: ["superior", "inferior"]
        },
        ppl: {
            id: "ppl",
            nombre: "Push/Pull/Legs",
            frecuencia: "3-6 días",
            recomendadoPara: ["N3", "N4"],
            grupos: ["push", "pull", "pierna"]
        },
        upper_lower: {
            id: "upper_lower",
            nombre: "Upper/Lower especifico",
            frecuencia: "4-5 días",
            recomendadoPara: ["N3", "N4"],
            grupos: ["upper", "lower"]
        }
    },

    // ============================================
    // REGLAS INNEGOCIABLES POR OBJETIVO
    // ============================================
    reglasObjetivo: {
        FUERZA_MAXIMA: {
            siempre: ["trabajo_fuerza", "bajoVolumen"],
            nunca: ["cardio_prolongado", "metodos_intensivos_multiples"],
            frecuencia: "1 vez por semana máximo",
            descargaOrdenada: "Cada 4-5 semanas"
        },
        HIPERTROFIA: {
            siempre: ["trabajo_fuerza", "volumenModerado", "sobrecargaProgresiva"],
            nunca: ["solo_cardio"],
            frecuencia: "2-3 veces por semana por grupo",
            reps: "8-12",
            intensidad: "65-80%"
        },
        RESISTENCIA: {
            siempre: ["trabajo_metabolico", "altoDensidad"],
            nunca: ["carga_maxima"],
            frecuencia: "3-5 días",
            duracion: "Sesiones completas"
        },
        POTENCIA: {
            siempre: ["velocidad_prioritaria", "bajoVolumen", "altaCalidad"],
            nunca: ["fatiga_acumulada", "trabajo_lento"],
            frecuencia: "1-2 veces por semana",
            descansoDeMesociclo: "Obligatorio"
        },
        RECOMPOSICION: {
            siempre: ["balance_fuerza_metabolico", "controlSNC"],
            nunca: ["deficit_severo"],
            frecuencia: "4-5 días",
            monitoreo: "Constante"
        }
    },

    // ============================================
    // DESCARGA PROGRAMADA
    // ============================================
    descarga: {
        frecuencia: "Cada 4-5 semanas",
        duracion: "1 semana",
        caracteristicas: {
            volumen: "Reducido 40-50%",
            intensidad: "Reducida 30-40%",
            objetivo: "Recuperación SNC",
            fatiga: "Prácticamente nula",
            emocion: "Actividad regenerativa"
        }
    },

    // ============================================
    // CONTROL DE FATIGA
    // ============================================
    controlFatiga: {
        escala: "0-10",
        umbralesTrigger: {
            bajo: "0-3",
            moderado: "4-6",
            alto: "7-8",
            critico: "9-10"
        },
        accionesPorNivel: {
            bajo: "Continuar normalmente",
            moderado: "Monitorear de cerca",
            alto: "Considerar reducción",
            critico: "Semana de descarga inmediata"
        }
    },

    // ============================================
    // HISTORIAL OBLIGATORIO DEL ALUMNO
    // ============================================
    preguntasObligatorias: [
        "edad",
        "peso",
        "altura",
        "experienciaPrevia",
        "tiepoSinEntrenar",
        "lesionesActuales",
        "practicaDeporte",
        "diasDisponibles",
        "objetivoPrincipal",
        "grupoMuscularPrioritario",
        "estiloPreferido"
    ]
}

export default CONFIG_NICROSS
