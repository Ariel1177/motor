/**
 * MAPA DEL PROYECTO - GUÍA DE ESTRUCTURA
 * 
 * Dónde está cada cosa y por qué está ahí
 */

// ============================================
// ESTRUCTURA DEL PROYECTO DESPUÉS DE FASE 3
// ============================================

const ESTRUCTURA = {
    raiz: {
        descripcion: "Archivos principales del proyecto",
        archivos: {
            "index.html": {
                proposito: "Interface de usuario - punto de entrada",
                tamaño: "536 líneas",
                importancia: "⭐⭐⭐ Crítico",
                contiene: [
                    "Formulario de usuario (perfil, experiencia, objectives, lesiones)",
                    "Mostrador de rutinas con detalles técnicos",
                    "Validación visual de límites",
                    "Bloques coloread(os por función"
                ],
                cambios_fase3: "Completamente reescrito, UI profesional"
            },
            "main.js": {
                proposito: "Punto de entrada para Node.js/CLI",
                tamaño: "~25 líneas",
                importancia: "⭐⭐ Secundario",
                contiene: [
                    "Import de BaseEjerciciosNICROSS.json",
                    "Llamada a generarRutinaNICROSS()",
                    "Console.log de resultado"
                ],
                cambios_fase3: "Actualizado: assert→with en JSON, nivel→N2"
            },
            "notas.txt": {
                proposito: "Documentación libre",
                tamaño: "Variable",
                importancia: "⭐ Informativo"
            }
        }
    },

    engine: {
        descripcion: "Motores de generación y buisunlógica principal",
        archivos: {
            "motorNICROSS.js": {
                proposito: "🔥 MOTOR INTELIGENTE - corazón de Fase 3",
                tamaño: "385 líneas",
                importancia: "⭐⭐⭐ CRÍTICO",
                contiene: [
                    "generarRutinaNICROSS() - orquestador principal",
                    "validarYClasificarUsuario() - clasifica N1-N4",
                    "obtenerLimitesNivel() - límites según nivel",
                    "filtrarEjerciciosSeguros() - seguridad",
                    "seleccionarEjerciciosEstructurados() - selección inteligente",
                    "armarBloquesSesion() - estructura 4 bloques",
                    "validarRutina() - valida límites innegociables",
                    "generarAvisos() - detecta subóptimos"
                ],
                cambios_fase3: "✅ NUEVO - Todo implementado en Fase 3",
                imports: [
                    "NIVELES_NICROSS from models/nivelesNICROSS",
                    "CONFIG_NICROSS from config/configNICROSS"
                ]
            },
            "generarRutinasNICROSS.js": {
                proposito: "Wrapper/adapter que mantiene compatibilidad",
                tamaño: "~35 líneas",
                importancia: "⭐⭐ Secundario",
                contiene: [
                    "generarRutinaNICROSS() - delega a motorNICROSS"
                ],
                cambios_fase3: "Refactorizado -Was: 80 líneas Now: 35 líneas delegación"
            }
        }
    },

    models: {
        descripcion: "Estructura de datos y modelos NICROSS",
        archivos: {
            "nivelesNICROSS.js": {
                proposito: "Define 4 niveles conforme especificación NICROSS",
                tamaño: "185 líneas",
                importancia: "⭐⭐⭐ Crítico",
                contiene: [
                    "NIVELES_NICROSS: N1, N2, N3, N4",
                    "Cada nivel: características, límites, métodos",
                    "clasificarNivel() - auto-clasifica por experiencia",
                    "obtenerLimitesSesion() - retorna límites",
                    "esMetodoPermitido() - valida métodos"
                ],
                cambios_fase3: "✅ NUEVO - Todo implementado"
            },
            "esquemaEjercicioNICROSS.js": {
                proposito: "Template/schema para estructura correcta de ejercicio",
                tamaño: "70 líneas",
                importancia: "⭐⭐ Secundario(guía)",
                contiene: [
                    "ESQUEMA_EJERCICIO_NICROSS - template",
                    "EJEMPLO_EJERCICIO_COMPLETO - referencia completa",
                    "Documenta todos los campos requeridos"
                ],
                cambios_fase3: "✅ NUEVO - Guía para enrichment"
            },
            "usuario.js": {
                proposito: "Modelo antiguo de usuario (posible deprecado)",
                tamaño: "Variable",
                importancia: "⭐ Antiguo/Posible deprecación"
            }
        }
    },

    config: {
        descripcion: "Configuración centralizada del sistema",
        archivos: {
            "configNICROSS.js": {
                proposito: "Single source of truth para reglas NICROSS",
                tamaño: "361 líneas",
                importancia: "⭐⭐⭐ Crítico",
                contiene: [
                    "CONFIG_NICROSS.limites: 8 ejercicios, 22 series, 60-65 min",
                    "zonasIntensidad: Alta, Media, Media-baja, Baja",
                    "metodosEntrenamiento: 8 métodos",
                    "bloqueSesion: estructura de sesión",
                    "reglasObjetivo: reglas por cada objetivo"
                ],
                cambios_fase3: "✅ NUEVO - Centralización de lógica"
            },
            "parametrosNICROSS.js": {
                proposito: "Parámetros específicos (puede solapar con configNICROSS)",
                tamaño: "Variable",
                importancia: "⭐ Revisar si depreca"
            }
        }
    },

    data: {
        descripcion: "Base de datos de ejercicios",
        archivos: {
            "BaseEjerciciosNICROSS.json": {
                proposito: "Librería de ejercicios del sistema",
                tamaño: "245 líneas total",
                importancia: "⭐⭐⭐ Crítico",
                contiene: [
                    "7 ejercicios ENRIQUECIDOS CON PARÁMETROS NICROSS:",
                    "  1. sentadilla_barra_atras (N2+, máxima demanda)",
                    "  2. goblet_squat_manc (N1+, beginner-friendly)",
                    "  3. peso_muerto_conv (N2+, máxima SNC = 9)",
                    "  4. press_banca_barra (N1+, fundamental)",
                    "  5. remo_polea_baja (N1+, versatile)",
                    "  6. remo_barra (N2+, fundamental espalda)",
                    "  7. dominadas (N2+, prioritario)",
                    "",
                    "~200 ejercicios EN FORMATO ANTIGUO (para enriquecer)",
                    "",
                    "Cada ejercicio enriquecido tiene:",
                    "  - programacion: series, reps, intensidad, tempo, descanso",
                    "  - zonaEnergetica: alta, media, media-baja, baja",
                    "  - demandaSNC: 1-10 (demanda del SNC)",
                    "  - metodosCompatibles: métodos aplicables",
                    "  - contraindicaciones: lesiones a evitar",
                    "  - embarazoSeguro: true/false"
                ],
                cambios_fase3: "Enriquecidos 7 ejercicios, patrón establecido"
            }
        }
    }
}

// ============================================
// FLUJO DE IMPORTACIONES (MAPA DE DEPENDENCIAS)
// ============================================

const MAPA_DEPENDENCIAS = {
    "index.html (UI)": {
        importa_de: [
            "data/BaseEjerciciosNICROSS.json (JSON con ejercicios)",
            "engine/generarRutinasNICROSS.js (función generadora)"
        ],
        usa: "baseEjercicios, generarRutinaNICROSS()"
    },

    "engine/generarRutinasNICROSS.js": {
        importa_de: [
            "engine/motorNICROSS.js (motor inteligente)"
        ],
        usa: "generarRutinaNICROSS() como wrapper",
        proposito: "Mantener interface compatible"
    },

    "engine/motorNICROSS.js (🔥 CORAZÓN)": {
        importa_de: [
            "models/nivelesNICROSS.js (definiciones N1-N4)",
            "config/configNICROSS.js (reglas y límites)"
        ],
        usa: "NIVELES_NICROSS, CONFIG_NICROSS",
        proposito: "Generar rutinas inteligentes validadas"
    },

    "models/nivelesNICROSS.js": {
        importa_de: [],
        usa: "Datos puros (no importa nada)",
        proposito: "Definir N1-N4"
    },

    "config/configNICROSS.js": {
        importa_de: [],
        usa: "Configuración pura",
        proposito: "Centralizar reglas"
    },

    "main.js (CLI)": {
        importa_de: [
            "data/BaseEjerciciosNICROSS.json",
            "engine/generarRutinasNICROSS.js"
        ],
        usa: "generarRutinaNICROSS(usuario, ejercicios)"
    }
}

// ============================================
// QÚAL ARCHIVO EDITAR PARA QUÉ
// ============================================

const GUIA_EDICION = {
    "Agregar más ejercicios": {
        archivo: "data/BaseEjerciciosNICROSS.json",
        pasos: [
            "1. Copiar estructura de un ejercicio enriquecido",
            "2. Cambiar id, nombre",
            "3. Llenar programacion, zonaEnergetica, demandaSNC",
            "4. Agregar contraindicaciones",
            "5. Guardar y probar"
        ]
    },

    "Cambiar límites NICROSS": {
        archivo: "config/configNICROSS.js",
        pasos: [
            "1. Editar CONFIG_NICROSS.limites",
            "2. Automáticamente afecta a motorNICROSS",
            "3. Todas las validaciones se actualizan"
        ]
    },

    "Modificar comportamiento de nivel N2": {
        archivo: "models/nivelesNICROSS.js",
        pasos: [
            "1. Editar NIVELES_NICROSS.N2",
            "2. Cambiar limites, métodos, etc",
            "3. motorNICROSS automáticamente lo usa"
        ]
    },

    "Cambiar UI de mostrarRutina()": {
        archivo: "index.html",
        pasos: [
            "1. Buscar function mostrarRutina()",
            "2. Editar HTML/CSS interior",
            "3. Guardar y refrescar navegador"
        ]
    },

    "Cambiar lógica de selección de ejercicios": {
        archivo: "engine/motorNICROSS.js",
        pasos: [
            "1. Editar function seleccionarEjerciciosEstructurados()",
            "2. Cambiar criterios de selección",
            "3. Todas las rutinas generadas usan lógica nueva"
        ]
    },

    "Agregar nuevo método de entrenamiento": {
        archivo: "config/configNICROSS.js",
        pasos: [
            "1. Editar CONFIG_NICROSS.metodosEntrenamiento",
            "2. Agregar nuevo método con parámetros",
            "3. Editar nivelesNICROSS para asignar N1-N4"
        ]
    }
}

// ============================================
// ARCHIVOS CRÍTICOS VS OPCIONALES
// ============================================

const PRIORIDAD = {
    "CRÍTICOS (no tocar sin entender)": [
        "engine/motorNICROSS.js - Lógica de generación",
        "config/configNICROSS.js - Reglas innegociables",
        "models/nivelesNICROSS.js - Definición de niveles"
    ],

    "IMPORTANTES (necesarios para BD)": [
        "data/BaseEjerciciosNICROSS.json - Datos de ejercicios",
        "index.html - Interface de usuario"
    ],

    "SECUNDARIOS (adaptar según necesidad)": [
        "engine/generarRutinasNICROSS.js - Wrapper compatibility",
        "main.js - Punto entrada CLI"
    ],

    "OPCIONALES (info/documentación)": [
        "models/esquemaEjercicioNICROSS.js - Solo referencia",
        "notas.txt - Documentación libre"
    ]
}

// ============================================
// LÍNEAS DE CÓDIGO IMPORTANTE
// ============================================

const SNIPPETS_IMPORTANTES = {
    "Cómo generar rutina": `
    // En index.html o main.js:
    import { generarRutinaNICROSS } from './engine/generarRutinasNICROSS.js'
    
    const usuario = {
      nombre: "Juan",
      experienciaMeses: 12,
      objetivo: "hipertrofia",
      lesiones: []
    }
    
    const rutina = generarRutinaNICROSS(usuario, baseEjercicios)
    console.log(rutina)
  `,

    "Estructura de rutina retornada": `
    {
      usuario: { nombre, nivel, objetivo },
      resumen: {
        ejerciciosTotales: X,
        seriesTotales: Y,
        duracionEstimada: Z,
        intensidadPromedio: %,
        validacionLimites: { ejerciciosOK, seriesOK, ... },
        avisos: [...]
      },
      bloques: {
        activacion: { proposito, ejercicios, duracion },
        principal: { proposito, ejercicios, duracion },
        complementario: { proposito, ejercicios, duracion },
        core: { proposito, ejercicios, duracion }
      }
    }
  `,

    "Cómo agregrar ejercicio enriquecido": `
    // En BaseEjerciciosNICROSS.json:
    {
      "id": "press_militar_barra",
      "nombre": "Press Militar con Barra",
      "grupo": "hombros",
      "objetivo": ["fuerza", "hipertrofia"],
      "nivel": ["N2", "N3", "N4"],
      "programacion": {
        "series": 4,
        "repeticiones": { "min": 6, "max": 8 },
        "intensidad": 85,
        "velocidad": "explosiva",
        "tempoEjecucion": "1-0-2",
        "descanso": 180
      },
      "zonaEnergetica": "alta",
      "demandaSNC": 8,
      "metodosCompatibles": ["fuerza_basica", "cluster"],
      "contraindicaciones": ["hombro", "cervical"],
      "embarazoSeguro": false
    }
  `
}

// ============================================
// PRÓXIMAS FASES - DÓNDE IRÁN
// ============================================

const PROXIMAS_FASES = {
    "FASE 4 - Activaciones": {
        archivo_nuevo: "engine/activacionesNICROSS.js",
        importara_de: [
            "models/nivelesNICROSS.js",
            "config/configNICROSS.js"
        ],
        usara_en: "index.html (mostrador antes del principal block)",
        dependencia: "Fase 3 (motorNICROSS)"
    },

    "FASE 5 - Mesociclos": {
        archivo_nuevo: "engine/mesociclosNICROSS.js",
        importara_de: [
            "engine/motorNICROSS.js (generar base semanal)",
            "config/configNICROSS.js"
        ],
        usara_en: "index.html (mostrador de 4 semanas)",
        dependencia: "Fase 3 + Fase 4"
    },

    "FASE 6 - Fatiga": {
        archivo_nuevo: "engine/fatigaNICROSS.js",
        importara_de: [
            "engine/mesociclosNICROSS.js (tracking de semanas)",
            "config/configNICROSS.js"
        ],
        usara_en: "index.html (alertas y sugerencias)",
        dependencia: "Fase 3 + Fase 5"
    }
}

export const MAPA_PROYECTO = {
    estructura: ESTRUCTURA,
    dependencias: MAPA_DEPENDENCIAS,
    guia_edicion: GUIA_EDICION,
    prioridad: PRIORIDAD,
    snippets: SNIPPETS_IMPORTANTES,
    proximas_fases: PROXIMAS_FASES,

    resumen: `
    ESTRUCTURA SIMPLE:
    
    index.html (UI)
         ↓
    engine/generarRutinasNICROSS.js (wrapper)
         ↓
    engine/motorNICROSS.js (🔥 CORAZÓN)
         ↓
    [models/nivelesNICROSS.js] + [config/configNICROSS.js]
         ↓
    data/BaseEjerciciosNICROSS.json (ejercicios)
    
    
    PRIORIDADES:
    1. motorNICROSS.js - No tocar sin entender
    2. configNICROSS.js - Reglas aquí
    3. nivelesNICROSS.js - Niveles aquí
    4. BaseEjerciciosNICROSS.json - Datos aquí
    5. index.html - UI aquí
    
    
    AGREGAR EJERCICIOS: BaseEjerciciosNICROSS.json
    CAMBIAR LÍMITES: config/configNICROSS.js
    CAMBIAR LÓGICA: engine/motorNICROSS.js
  `
}

export default MAPA_PROYECTO
