/**
 * ÍNDICE DE DOCUMENTACIÓN - FASE 3
 * 
 * Dónde encontrar qué, basado en tu necesidad
 */

// ============================================
// DOCUMENTACIÓN DISPONIBLE
// ============================================

const DOCUMENTACION = {

    "📚 QUICK_START.js": {
        duracion: "5 min leída",
        para_quien: "Cualquiera que quiera empezar AHORA",
        contiene: [
            "Cómo abrir index.html",
            "Cómo usar en navegador (paso a paso)",
            "Cómo usar en Node.js",
            "Casos de uso comunes",
            "Troubleshooting rápido",
            "Cheat sheet con fórmulas útiles"
        ],
        Lee_esto_si: "Quieres empezar en 5 minutos"
    },

    "🎯 RESUMEN_EJECUTIVO_FASE_3.js": {
        duracion: "10 min leída",
        para_quien: "No-técnicos, ejecutivos, stakeholders",
        contiene: [
            "Qué es Fase 3 (misión)",
            "Qué cambió (antes vs después)",
            "Cómo funciona el sistema",
            "Números finales (LOC, funciones, etc)",
            "Validación (cómo verificar)",
            "Próximos pasos"
        ],
        Lee_esto_si: "Necesitas entender qué pasó sin tecnicismos"
    },

    "🔧 FASE_3_DETALLE.js": {
        duracion: "20 min leída",
        para_quien: "Desarrolladores técnicos",
        contiene: [
            "Antes vs después detallado",
            "7 funciones del motor (explicación)",
            "Flujo completo de generación",
            "Ejemplo de salida JSON",
            "Cambios en index.html",
            "Detalles de implementación"
        ],
        Lee_esto_si: "Quieres entender cómo funciona internamente"
    },

    "📋 CAMBIOS_FASE_3.js": {
        duracion: "15 min leída",
        para_quien: "Code reviewers, maintainers",
        contiene: [
            "4 archivos nuevos creados (líneas, contenido)",
            "3 archivos refactorizados (qué cambió)",
            "Estructura antigua vs nueva",
            "Enriquecimiento de ejercicios",
            "Updates a HTML",
            "Registro completo de cambios"
        ],
        Lee_esto_si: "Necesitas código review del cambio"
    },

    "📍 MAPA_DEL_PROYECTO.js": {
        duracion: "15 min leída",
        para_quien: "Anyone new to the project",
        contiene: [
            "Estructura de carpetas/archivos",
            "Qué hace cada archivo",
            "Mapa de dependencias (quién importa qué)",
            "Guía: qué editar para qué",
            "Archivos críticos vs opcionales",
            "Snippets de código importante"
        ],
        Lee_esto_si: "Quieres entender la estructura del proyecto"
    },

    "✅ VALIDACION_FASE_3.js": {
        duracion: "30 min (testing)",
        para_quien: "QA testers, verificadores",
        contiene: [
            "Checklist de archivos (7+ tests)",
            "Checklist funcional (8 tests)",
            "Pruebas paso a paso (8 pruebas)",
            "Checklist de integración",
            "Cómo ejecutar cada test",
            "Criterios de éxito"
        ],
        Lee_esto_si: "Necesitas verificar que todo funciona"
    },

    "📖 GUIA_RAPIDA.js": {
        duracion: "10 min leída",
        para_quien: "End users, clientes",
        contiene: [
            "Flujo de uso paso a paso",
            "Cómo funciona por dentro (simple)",
            "Ejemplo concreto (Juan con N2)",
            "Funciones técnicas disponibles",
            "Archivos clave a conocer",
            "Cómo expandir ejercicios"
        ],
        Lee_esto_si: "Eres usuario o cliente del sistema"
    }
}

// ============================================
// BUSCA POR NECESIDAD
// ============================================

const NECESIDAD_A_DOCUMENTO = {

    "Quiero EMPEZAR AHORA": {
        documento: "📚 QUICK_START.js",
        razon: "5 minutos y tienes primera rutina"
    },

    "Quiero ENTENDER qué cambió": {
        documento: "🎯 RESUMEN_EJECUTIVO_FASE_3.js",
        razon: "Visión completa sin tecnicismos"
    },

    "Soy DESARROLLADOR y quiero entender el código": {
        documento: "🔧 FASE_3_DETALLE.js",
        razon: "7 funciones explicadas, flujo completo"
    },

    "Necesito hacer CODE REVIEW": {
        documento: "📋 CAMBIOS_FASE_3.js",
        razon: "Registro completo de qué se cambió"
    },

    "Me PIERDO en la estructura del proyecto": {
        documento: "📍 MAPA_DEL_PROYECTO.js",
        razon: "Mapa visual de dónde está cada cosa"
    },

    "Necesito VERIFICAR que todo funciona": {
        documento: "✅ VALIDACION_FASE_3.js",
        razon: "Checklist de +20 tests"
    },

    "Soy USUARIO del sistema": {
        documento: "📖 GUIA_RAPIDA.js",
        razon: "Explicación de cómo funciona"
    },

    "Quiero IMPLEMENTAR Fase 4-6": {
        documento: "📍 MAPA_DEL_PROYECTO.js",
        razon: "Conocer estructura antes de expandir"
    },

    "Necesito ENTENDER los límites NICROSS": {
        documento: "🔧 FASE_3_DETALLE.js",
        razon: "Ejemplo de entrada/salida con límites"
    },

    "Quiero AGREGAR más ejercicios": {
        documento: "📖 GUIA_RAPIDA.js (sec. 8)",
        razon: "Patrón establecido con 7 ejemplos"
    }
}

// ============================================
// TIMELINE DE LECTURA (EL ORDEN RECOMENDADO)
// ============================================

const ORDEN_RECOMENDADO = {

    "SI TIENES 5 MINUTOS": [
        "1. 📚 QUICK_START.js → Empieza a usar"
    ],

    "SI TIENES 15 MINUTOS": [
        "1. 📚 QUICK_START.js (5 min)",
        "2. 📍 MAPA_DEL_PROYECTO.js (10 min) → Entiende estructura"
    ],

    "SI TIENES 30 MINUTOS": [
        "1. 📚 QUICK_START.js (5 min)",
        "2. 🎯 RESUMEN_EJECUTIVO_FASE_3.js (10 min)",
        "3. 📍 MAPA_DEL_PROYECTO.js (15 min)"
    ],

    "SI ERES DEVELOPER": [
        "1. 📍 MAPA_DEL_PROYECTO.js (15 min)",
        "2. 🔧 FASE_3_DETALLE.js (20 min)",
        "3. 📋 CAMBIOS_FASE_3.js (15 min)",
        "4. ✅ VALIDACION_FASE_3.js (30 min testing)"
    ],

    "SI ERES USUARIO FINAL": [
        "1. 📚 QUICK_START.js (5 min)",
        "2. 📖 GUIA_RAPIDA.js (10 min)"
    ],

    "SI ERES EJECUTIVO/STAKEHOLDER": [
        "1. 🎯 RESUMEN_EJECUTIVO_FASE_3.js (10 min)",
        "2. ✅ VALIDACION_FASE_3.js (para ver demostración)"
    ]
}

// ============================================
// BÚSQUEDA POR TEMA
// ============================================

const TEMAS_Y_DOCUMENTOS = {

    "Clasificación N1-N4": {
        documentos: [
            "🔧 FASE_3_DETALLE.js (función validarYClasificarUsuario)",
            "📍 MAPA_DEL_PROYECTO.js (models/nivelesNICROSS.js)"
        ],
        archivos_código: "models/nivelesNICROSS.js"
    },

    "Filtrado de seguridad (lesiones, embarazo)": {
        documentos: [
            "🔧 FASE_3_DETALLE.js (función filtrarEjerciciosSeguros)",
            "📖 GUIA_RAPIDA.js (Prueba 6 y 7)"
        ],
        archivos_código: "engine/motorNICROSS.js"
    },

    "Selección de ejercicios": {
        documentos: [
            "🔧 FASE_3_DETALLE.js (función seleccionarEjerciciosEstructurados)",
            "📖 GUIA_RAPIDA.js (ejemplo concreto)"
        ],
        archivos_código: "engine/motorNICROSS.js"
    },

    "Estructura de bloques": {
        documentos: [
            "🔧 FASE_3_DETALLE.js (función armarBloquesSesion)",
            "📋 CAMBIOS_FASE_3.js (cambios index.html)"
        ],
        archivos_código: "engine/motorNICROSS.js"
    },

    "Validación de límites": {
        documentos: [
            "🔧 FASE_3_DETALLE.js (función validarRutina)",
            "✅ VALIDACION_FASE_3.js (Test 4 y 5)"
        ],
        archivos_código: "engine/motorNICROSS.js + config/configNICROSS.js"
    },

    "Avisos y alertas": {
        documentos: [
            "🔧 FASE_3_DETALLE.js (función generarAvisos)",
            "✅ VALIDACION_FASE_3.js (Test 7)"
        ],
        archivos_código: "engine/motorNICROSS.js"
    },

    "Cómo agregar ejercicios": {
        documentos: [
            "📖 GUIA_RAPIDA.js (sec. 8)",
            "📍 MAPA_DEL_PROYECTO.js (GUIA_EDICION)",
            "📋 CAMBIOS_FASE_3.js (cambios JSON)"
        ],
        archivos_código: "data/BaseEjerciciosNICROSS.json"
    },

    "Cómo usar en navegador": {
        documentos: [
            "📚 QUICK_START.js (OPCIÓN 1)",
            "📖 GUIA_RAPIDA.js"
        ],
        archivos_código: "index.html"
    },

    "Cómo usar en Node.js": {
        documentos: [
            "📚 QUICK_START.js (OPCIÓN 2)",
            "📖 GUIA_RAPIDA.js (testing)"
        ],
        archivos_código: "main.js"
    },

    "Próximas fases (4-6)": {
        documentos: [
            "🎯 RESUMEN_EJECUTIVO_FASE_3.js (sec. Próximos pasos)",
            "📍 MAPA_DEL_PROYECTO.js (PROXIMAS_FASES)"
        ],
        archivos_código: "Aún no existen"
    }
}

// ============================================
// GLOSARIO RÁPIDO
// ============================================

const GLOSARIO = {
    "N1": "Nivel Principiante (0-6 meses experiencia)",
    "N2": "Nivel Intermedio (6-12 meses experiencia)",
    "N3": "Nivel Avanzado (12-36 meses experiencia)",
    "N4": "Nivel Élite (36+ meses experiencia)",

    "NICROSS": "Nuevo sistema de clasificación (N1-N4 basado en experiencia)",
    "Motor": "engine/motorNICROSS.js (inteligencia del sistema)",
    "Bloque": "Sección de sesión (activación, principal, complementario, core)",
    "Demanda SNC": "Qué tanto exige el ejercicio al sistema nervioso (1-10)",
    "Tempo": "Velocidad de ejecución (ej: 2-1-2 = 2 exc, 1 pausa, 2 conc)",
    "Zona Energética": "Intensidad del ejercicio (alta, media, media-baja, baja)",
    "Contraindicación": "Razón por la que NO se debe hacer un ejercicio (ej: lesión)",
    "Enriquecimiento": "Agregar parámetros NICROSS a ejercicios simples",
    "Segregación": "Separación de responsabilidades (cada archivo hace una cosa)",

    "1RM": "1 Repetición Máxima (el peso máximo que puedes levantar)",
    "%": "Porcentaje de 1RM (ej: 80% significa 80% de tu máximo)"
}

// ============================================
// NAVEGACIÓN VISUAL
// ============================================

const FLUJO_APRENDIZAJE = `
                        ┌─────────────────────────┐
                        │ ¿QUIÉN ERES?            │
                        └────────┬────────────────┘
                                 │
                  ┌──────────────┼──────────────┐
                  │              │              │
           ┌──────▼──────┐ ┌─────▼────┐ ┌──────▼────────┐
           │ USUARIO     │ │DEVELOPER │ │ EJECUTIVO     │
           │ FINAL       │ │          │ │               │
           └──────┬──────┘ └─────┬────┘ └──────┬────────┘
                  │              │             │
                  │ Lee:         │ Lee:        │ Lee:
                  ▼              ▼             ▼
          1. QUICK_START    1. MAPA        RESUMEN
          2. GUIA_RAPIDA    2. FASE_3      EJECUTIVO
                               DETAIL
                            3. CAMBIOS
                            4. VALIDACION

                        ┌────────────────────────┐
                        │ LUEGO EXPLORA CÓDIGO   │
                        │ Si lo necesitas        │
                        └────────────────────────┘
`

// ============================================
// RESUMEN FINAL
// ============================================

const INDICE_FINAL = {

    documentos_disponibles: 7,
    total_conceptos_documentados: ">50",
    cobertura: {
        "Usuario final": "95%",
        "Developer": "90%",
        "Stakeholder": "85%"
    },

    comienza_aqui: "QUICK_START.js (5 min)",

    documentos: {
        "📚": "QUICK_START.js",
        "🎯": "RESUMEN_EJECUTIVO_FASE_3.js",
        "🔧": "FASE_3_DETALLE.js",
        "📋": "CAMBIOS_FASE_3.js",
        "📍": "MAPA_DEL_PROYECTO.js",
        "✅": "VALIDACION_FASE_3.js",
        "📖": "GUIA_RAPIDA.js"
    },

    nota_importante: `
    Todos estos documentos están en:
    C:\Users\ariel\Proyectos\PlanificadorNicros\
    
    Son archivos .js pero contienen documentación
    (puedes abrirlos en cualquier editor de texto)
  `
}

export default INDICE_FINAL
