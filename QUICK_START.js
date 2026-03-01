/**
 * QUICK START - EMPIEZA EN 5 MINUTOS
 * 
 * Cómo usar el sistema NICROSS Phase 3
 */

// ============================================
// OPCIÓN 1: USAR EN NAVEGADOR (RECOMENDADO)
// ============================================

/**
 * PASO 1: Abre index.html
 * 
 *   Windows:
 *   └─ C:\Users\ariel\Proyectos\PlanificadorNicros\index.html
 *   
 *   O haz doble-click en el archivo
 * 
 * PASO 2: Llena el formulario
 * 
 *   Campo             Ejemplo
 *   ─────────────────────────────
 *   Nombre:           "Tu Nombre"
 *   Sexo:             M o F
 *   Edad:             28
 *   Peso (kg):        75
 *   Altura (cm):      180
 *   Experiencia:      12    ← Define nivel (6→N2, 12→N3)
 *   Nivel NICROSS:    Auto-completado
 *   Objetivo:         "Hipertrofia"
 *   ¿Frecuencia?:     3 (días por semana)
 *   Lesiones:         (vacío si no hay)
 *   ¿Embarazada?:     No
 * 
 * PASO 3: Click en "Generar mi Rutina"
 *   └─ Espera 1-2 segundos
 *   └─ Debe aparecer: Rutina estructurada con bloques
 * 
 * PASO 4: Observa la rutina
 *   ┌─────────────────────────────────┐
 *   │ RESUMEN                          │
 *   │ • Ejercicios: 4 / 8 (máximo)    │
 *   │ • Series: 14 / 22 (máximo)      │
 *   │ • Duración: 62 min (óptimo)     │
 *   │ ✓ VALIDACIÓN: TODO OK           │
 *   └─────────────────────────────────┘
 *   
 *   BLOQUE ACTIVACIÓN (10 min)
 *   └─ Preparación técnica
 *   
 *   BLOQUE PRINCIPAL - FUERZA
 *   └─ Press banca: 4x8-10 @ 80%
 *      Tempo: 2-1-2 | Descanso: 150 seg
 *   └─ Demanda SNC: ████████░ (8/10)
 *   
 *   ...más bloques...
 * 
 * PASO 5: Usar la rutina para entrenar
 *   └─ Sigue la estructura
 *   └─ Respeta los pesos/porcentajes/descansos
 *   └─ Completa los bloques en orden
 */

// ============================================
// OPCIÓN 2: USAR EN NODE.JS / CLI
// ============================================

/**
 * COMANDOS:
 * 
 * 1. Abre terminal/powershell
 * 
 * 2. Navega a la carpeta:
 *    cd C:\Users\ariel\Proyectos\PlanificadorNicros
 * 
 * 3. Ejecuta Node.js:
 *    node main.js
 * 
 * SALIDA EN CONSOLA:
 *    RUTINA GENERADA:
 *    {
 *      usuario: { nombre: 'Test User', nivel: 'N2', objetivo: 'hipertrofia' },
 *      resumen: {
 *        ejerciciosTotales: 4,
 *        seriesTotales: 14,
 *        duracionEstimada: 62,
 *        ...
 *      },
 *      bloques: { ... }
 *    }
 */

// ============================================
// OPCIÓN 3: PERSONALIZAR USUARIOS
// ============================================

/**
 * Edita main.js para cambiar usuario:
 * 
 * ANTES:
 * const usuario = {
 *   nivel: "N2",
 *   objetivo: "hipertrofia"
 * }
 * 
 * DESPUÉS (agregar campos):
 * const usuario = {
 *   nombre: "Juan García",
 *   experienciaMeses: 24,      ← Determina nivel
 *   objetivo: "fuerza",         ← Tipo de entrenamiento
 *   lesiones: ["espalda"],      ← Excluir ejercicios riesgosos
 *   embarazo: false,            ← Excluir core si true
 *   sexo: "M",
 *   edad: 32
 * }
 * 
 * Luego:
 *   node main.js
 */

// ============================================
// CASOS DE USO COMUNES
// ============================================

/**
 * CASO 1: "Quiero una rutina para un principiante"
 * 
 * Experiencia: 3 meses
 * Objetivo: "hipertrofia"
 * Lesiones: ninguna
 * 
 * RESULTADO:
 * ✓ Nivel auto-detectado: N1
 * ✓ Límites: 4-5 ejercicios, ~12 series, ~50-55 min
 * ✓ Solo métodos básicos permitidos
 * ✓ Ejercicios accesibles
 */

/**
 * CASO 2: "Quiero una rutina pero con lesión de rodilla"
 * 
 * Experiencia: 12 meses
 * Objetivo: "hipertrofia"
 * Lesiones: "rodilla"
 * 
 * RESULTADO:
 * ✓ Filtra automáticamente ejercicios
 * ✓ EXCLUYE: sentadilla clásica, leg press con carga...
 * ✓ INCLUYE: leg press (seguro), remo (no usa rodilla), etc
 */

/**
 * CASO 3: "Mujer embarazada que quiere entrenar"
 * 
 * Experiencia: 18 meses
 * Objetivo: "hipertrofia"
 * Embarazo: SÍ
 * 
 * RESULTADO:
 * ✓ EXCLUYE: Bloque core (sin abdominales intensos)
 * ✓ EXCLUYE: Ejercicios riesgosos en embarazo
 * ✓ Solo 3 bloques: activación, principal, complementario
 * ✓ Intensidad máxima reducida
 */

/**
 * CASO 4: "Atleta avanzado busca máximo estimulo"
 * 
 * Experiencia: 60 meses (5 años)
 * Objetivo: "potencia"
 * Lesiones: ninguna
 * 
 * RESULTADO:
 * ✓ Nivel N4 detectado
 * ✓ Límites máximos: 8 ejercicios, 22 series, 65 min
 * ✓ Métodos avanzados disponibles (cluster, rest-pause)
 * ✓ Ejercicios complejos y exigentes
 */

// ============================================
// ENTENDER LA SALIDA
// ============================================

/**
 * Cuando ves la rutina, cada parte significa:
 * 
 * BLOQUE ACTIVACIÓN (10 min):
 * └─ "Prep general + específica del patrón"
 *    Esto: Alistarte para entrenar con potencia
 * 
 * BLOQUE PRINCIPAL - Tipo:
 * └─ Press banca: 4 series x 8-10 reps @ 80% intensidad
 *    └─ Esto: El EJERCICIO CLAVE (máximo trabajo)
 *    └─ 4 series = 4 repeticiones del movimiento
 *    └─ 8-10 reps = repeticiones por serie
 *    └─ @ 80% = al 80% de tu peso máximo
 * 
 *    └─ Tempo: 2-1-2
 *       └─ 2 seg bajando (excéntrica)
 *       └─ 1 seg pausado abajo (estiramiento)
 *       └─ 2 seg subiendo (concéntrica)
 *    
 *    └─ Descanso: 150 seg (2.5 minutos entre series)
 *    
 *    └─ Demanda SNC: ████████░ (8/10)
 *       └─ Qué tan exigente es para tu sistema nervioso
 *       └─ 10/10 = máximo (único ejercicio pesado del día)
 *       └─ 1/10 = mínimo (ejercicio ligero/accesorio)
 * 
 * BLOQUE COMPLEMENTARIO:
 * └─ Remo polea: 3 series x 8-12 reps @ 70%
 * └─ Leg press: 3 series x 10-15 reps @ 70%
 * └─ Esto: APOYO al principal (balance, más volumen, menos exigencia SNC)
 * 
 * BLOQUE CORE (si no embarazo):
 * └─ Plancha: 2 series x 40 segundos
 * └─ Esto: ESTABILIDAD para evitar lesiones
 */

// ============================================
// TROUBLESHOOTING RÁPIDO
// ============================================

/**
 * "No funciona"
 * └─ Solución: Abre F12 (consola), busca mensajes rojos
 * 
 * "Dice error 'Cannot read property...'la"
 * └─ Solución: Verifica que motorNICROSS.js exista en engine/
 * 
 * "No muestra rutina"
 * └─ Solución: Espera 2 segundos, verifica si está procesando
 * └─ Solución 2: Abre consola (F12) y mira si hay errores
 * 
 * "Ejercicios se repiten"
 * └─ Problema: DB tiene duplicados
 * └─ Solución: Limpia BaseEjerciciosNICROSS.json
 * 
 * "La rutina es muy fácil/difícil"
 * └─ Solución: Cambia experiencia → cambia nivel → cambia límites
 * 
 * "JSON import error"
 * └─ Solución: Verifica que sea 'with' no 'assert'
 * └─ Verifica que JSON sea válido (sin comas faltantes)
 */

// ============================================
// PRÓXIMOS PASOS DESPUÉS DE FASE 3
// ============================================

/**
 * OPCIÓN 1: Usar ahora y dar feedback
 * ├─ Prueba con varios usuarios
 * ├─ Reporta si algo falla
 * └─ Mejora el sistema con feedback real
 * 
 * OPCIÓN 2: Implementar Fase 4 (Activaciones)
 * ├─ "Implementar Phase 4: Activaciones específicas"
 * ├─ Custom warm-ups por patrón/nivel
 * └─ ~2-3 horas
 * 
 * OPCIÓN 3: Enriquecer ejercicios
 * ├─ "Enriquecer todos los ejercicios con parámetros NICROSS"
 * ├─ Usa el patrón de los 7 ejemplos
 * └─ ~4-6 horas
 * 
 * OPCIÓN 4: Todo secuencial
 * ├─ Fase 4: Activaciones
 * ├─ Fase 5: Mesociclos (4 semanas progresivas)
 * ├─ Fase 6: Fatiga control automático
 * └─ ~ 7-9 horas total
 */

// ============================================
// CHEAT SHEET - COPIAR/PEGAR
// ============================================

const FORMULAS_UTILES = {
    experiencia_a_nivel: `
    Si experiencia < 6 meses → N1
    Si 6 ≤ experiencia < 12 → N2
    Si 12 ≤ experiencia < 36 → N3
    Si experiencia ≥ 36 → N4
  `,

    limites_por_nivel: `
    N1: 4-5 ejercicios, ~12-14 series, 50-55 min
    N2: 5-6 ejercicios, ~14-16 series, 55-60 min
    N3: 6-7 ejercicios, ~18-20 series, 60-65 min
    N4: 8 ejercicios, ~22 series, 65 min (max)
  `,

    demanda_snc: `
    1-3:  Ligero (accesorio, beginner-friendly)
    4-6:  Moderado (accesorio avanzado)
    7-8:  Alto (se usa como principal)
    9-10: Máximo (solo 1 por sesión)
  `,

    intensidad_por_objetivo: `
    Fuerza:       75-90% 1RM
    Hipertrofia:  70-85% 1RM
    Potencia:     60-80% 1RM (explosivo)
    Resistencia:  50-70% 1RM (muchas reps)
  `
}

// ============================================
// RESUMEN FINAL
// ============================================

const QUICK_START = {
    fase_actual: "✅ FASE 3 COMPLETADA",
    sistema: "Generador NICROSS inteligente",

    comienza_aqui: {
        opcion_A: "Haz doble-click en index.html → Llena form → Click generar",
        opcion_B: "node main.js en terminal",
        tiempo: "5 minutos para primera rutina"
    },

    diferencias_niveles: {
        N1: "Principiante (0-6 meses): Pocos ejercicios, poco volumen",
        N2: "Intermedio (6-12 meses): Mas ejercicios, mas volumen",
        N3: "Avanzado (12-36 meses): Rutinas complejas",
        N4: "Élite (36+ meses): Máxima complejidad y volumen"
    },

    sistema_es_bueno_para: [
        "✅ Generar rutinas personalizadas",
        "✅ Respetar límites NICROSS",
        "✅ Clasificar usuarios automáticamente",
        "✅ Filtrar por seguridad (lesiones, embarazo)",
        "✅ Mostrar detalles técnicos"
    ],

    sistema_no_es_para: [
        "❌ Tracking de progreso (próxima fase)",
        "❌ Feedback en tiempo real (próxima fase)",
        "❌ Historial de entrenamientos (backend)",
        "❌ Social/comunidad (frontend extra)"
    ],

    documentacion_disponible: {
        "Este archivo": "Quick start 5 minutos",
        "RESUMEN_EJECUTIVO": "Visión completa",
        "FASE_3_DETALLE": "Técnico detallado",
        "GUIA_RAPIDA": "Cómo usar",
        "MAPA_DEL_PROYECTO": "Estructura de archivos",
        "VALIDACION_FASE_3": "Checklist de pruebas"
    }
}

export default QUICK_START
