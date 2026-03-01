/**
 * FASE 5 IMPLEMENTADA - MESOCICLOS CON PROGRESIÓN REAL
 * 
 * Análisis de tu rutina real (5 semanas)
 * Implementación del sistema de mesociclos en NICROSS
 */

// ============================================
// ¿QUÉ ES LO QUE SE IMPLEMENTÓ?
// ============================================

/**
 * Tu entrenador te proporciona:
 * 
 * SEMANA 2: Acumulación I (inicio)
 * └─ 5 días de entrenamiento
 * └─ Patrón de bloques: Bloque 1 (principal) | Bloque 2 (complementarios) | Bloque Final
 * └─ Pesos específicos por serie
 * └─ Ejemplo: Peso muerto 4×8 con progresión (75/80/85/85 kg)
 * 
 * SEMANA 3: Acumulación II (máximo volumen)
 * └─ Más ejercicios que semana 2
 * └─ Pesos crecientes
 * └─ Variaciones introducidas (unilateral, pausa, etc)
 * └─ Ejemplo: Hip thrust con pausa larga + subida lateral alta
 * 
 * SEMANA 4: Deload (recuperación)
 * └─ Semana de descanso relativo
 * └─ Pesos bajos (~85% de semana 3)
 * └─ Menos volumen, menos complejidad
 * └─ Permite recuperación del SNC
 * 
 * SEMANA 5: Intensificación (peak)
 * └─ Pesos máximos
 * └─ Volumen controlado
 * └─ Densidad de entrenamiento alta
 * └─ Máxima demanda
 * 
 * SEMANA 6: Finalización (consolidación)
 * └─ Último push
 * └─ Vuelve a bajar un poco para deload final
 */

// ============================================
// ESTRUCTURA DEL MESOCICLO NICROSS
// ============================================

/**
 * export function generarMesocicloNICROSS(usuario, baseEjercicios, duracionSemanas = 5)
 * 
 * Parámetros:
 * - usuario: Perfil del entrenado (nivel, objetivo, lesiones, etc)
 * - baseEjercicios: Base de datos de ejercicios
 * - duracionSemanas: 5 o 6 semanas
 * 
 * Retorna:
 * {
 *   usuario: { nombre, nivel, objetivo },
 *   configuracion: { duracionSemanas, inicioSemana, finSemana, filosofia },
 *   semanas: [
 *     {
 *       numero: 2,
 *       titulo: "SEMANA 2 - Acumulación I",
 *       enfoque: "hipertrofia",
 *       intensidadPromedio: 75,
 *       volumen: "alto",
 *       moduloRPE: "7-8/10",
 *       descripcion: "...",
 *       dias: [
 *         {
 *           numero: 1,
 *           titulo: "DÍA 1 - PULL",
 *           patron: "pull",
 *           bloques: [
 *             {
 *               numero: 1,
 *               tipo: "principal",
 *               titulo: "BLOQUE 1 - Fuerza Principal",
 *               ejercicios: [
 *                 {
 *                   nombre: "Peso muerto",
 *                   series: [
 *                     { serie: 1, reps: 8, peso: 75 },
 *                     { serie: 2, reps: 8, peso: 80 },
 *                     { serie: 3, reps: 8, peso: 85 },
 *                     { serie: 4, reps: 8, peso: 85 }
 *                   ]
 *                 }
 *               ]
 *             },
 *             ... más bloques
 *           ]
 *         },
 *         ... más días
 *       ]
 *     },
 *     ... más semanas
 *   ]
 * }
 */

// ============================================
// CARACTERÍSTICAS IMPLEMENTADAS
// ============================================

const CARACTERISTICAS = {

    "Progresión lineal": `
    Semana 2 → Semana 3 → Semana 4 (deload) → Semana 5 → Semana 6
    
    Cada semana tiene pesos específicos diferentes.
    El usuario ve exactamente qué peso levantar en cada serie.
  `,

    "Pesos específicos por serie": `
    ANTES: "4×8" (no sabía si 80kg todas o progresiva)
    AHORA: Serie 1: 75kg | Serie 2: 80kg | Serie 3: 85kg | Serie 4: 85kg
    
    Cada serie tiene su peso exacto.
    Permite progresión controlada.
  `,

    "Variaciones técnicas": `
    Mismos ejercicios, técnicas diferentes cada semana:
    - Semana 2: "convencional"
    - Semana 3: "agarré mixto"
    - Semana 4: "deload" (vuelve a convencional)
    - Semana 5: "convencional"
    
    El motor sabe qué variación usar cada semana.
  `,

    "Patrones musculares fijos": `
    Día 1: PULL (espalda/posteriores)
    Día 2: PUSH (pecho/hombros)
    Día 3: Metabólico (AMRAP/EMOM)
    Día 4: BACK (espalda/brazos)
    Día 5: LEGS (piernas)
    
    Estructura consistente.
    Permite aprendizaje motor.
  `,

    "Bloques por día": `
    Cada día tiene:
    
    BLOQUE 1: PRINCIPAL (1 ejercicio, máxima demanda SNC)
    └─ Fuerza pura, 4-6 series, bajas repeticiones, pesos altos
    
    BLOQUE 2: COMPLEMENTARIOS (2-3 ejercicios, apoyo)
    └─ Volumen, 3 series, moderadas repeticiones, pesos medios
    
    BLOQUE FINAL: CORE/ZONA MEDIA
    └─ Estabilidad, 2-3 series, o work aeróbico
    
    (Día metabólico: Solo AMRAP/EMOM/EMOM)
  `,

    "AMRAP/EMOM dinámicos": `
    SEMANA 2 AMRAP 24': 15'' ondas + 10 push + 20 twist + ...
    SEMANA 3 AMRAP 24': 12 slam + 10 cluster + 4 soga + ...
    
    Diferentes cada semana.
    Variedad metabólica.
  `,

    "Deload administrado": `
    Semana 4 = Deload automático
    
    - Intensidad baja (65%)
    - Volumen bajo
    - Pesos reducidos
    - Mismo patrón (mantiene aprendizaje motor)
    
    Necesario después de 3 semanas de sobrecarga.
  `,

    "Intensidad variable": `
    Semana 2: 75% (intro)
    Semana 3: 78% (build)
    Semana 4: 65% (deload)
    Semana 5: 82% (peak)
    Semana 6: 80% (final)
    
    Auto-ajustado según semana.
  `
}

// ============================================
// 5 FUNCIONES QUE GENERAN EL MESOCICLO
// ============================================

/**
 * 1. generarMesocicloNICROSS(usuario, baseEjercicios)
 *    └─ Orquesta todo
 *    └─ Genera 5-6 semanas
 * 
 * 2. caracterizarSemana(numeroSemana)
 *    └─ Define qué tipo de semana es
 *    └─ Calcula intensidad, volumen, RPE
 * 
 * 3. generarDiaPull/Push/Metabolico/Back/Legs()
 *    └─ Genera cada día específico
 *    └─ 5 tipos de días especializados
 *    └─ Usa baseWeight según semana
 * 
 * 4. PESOS AUTOMÁTICOS:
 *    └─ Cada función tiene tabla de pesos por semana
 *    └─ Semana 2, 3, 4, 5, 6 con valores específicos
 *    └─ Deload automático aplica -15% aprox
 * 
 * 5. VARIACIONES TÉCNICAS:
 *    └─ "convencional", "unilateral", "pausa", etc.
 *    └─ Se asignan según semana
 */

// ============================================
// CÓMO USAR EN INTERFAZ
// ============================================

/**
 * USUARIO FINAL:
 * 
 * 1. Abre index.html
 * 2. Llena datos del cliente
 * 3. Selecciona "Mesociclo completo (5 semanas con progresión)" ← NUEVO
 * 4. Click "Generar Rutina"
 * 5. VE 5 SEMANAS completas con:
 *    - Tabs para navegar por semanas
 *    - Cada día con bloques claros
 *    - Pesos exactos por serie
 *    - Variaciones técnicas
 * 
 * ENTRENADOR VERA:
 * - Semana 2: "Semana de intro, establece base"
 * - Semana 3: "Máximo volumen, debes poder completar todo"
 * - Semana 4: "Descanso, baja pesos al 65%"
 * - Semana 5: "Peak, máximos pesos"
 * - Semana 6: "Última semana, consolidación"
 */

// ============================================
// PESOS ESPECÍFICOS AUTOMÁTICOS
// ============================================

/**
 * EJEMPLO: PESO MUERTO A LO LARGO DE 5 SEMANAS
 * 
 * baseWeight = {
 *   2: { muerto: 80, hip: 75, curl: 20 },    ← Semana 2 intro
 *   3: { muerto: 85, hip: 80, curl: 22.5 },  ← Semana 3 build
 *   4: { muerto: 70, hip: 65, curl: 15 },    ← Semana 4 deload (-18%)
 *   5: { muerto: 90, hip: 85, curl: 25 },    ← Semana 5 peak
 *   6: { muerto: 85, hip: 80, curl: 25 }     ← Semana 6 final
 * }
 * 
 * Series progresivas DENTRO de cada semana:
 * 
 * Semana 2:
 *   Serie 1: 75kg (80-5 = intro)
 *   Serie 2: 80kg (base)
 *   Serie 3: 85kg (base+5)
 *   Serie 4: 85kg (máximo)
 * 
 * Semana 3 (todo más pesado):
 *   Serie 1: 80kg
 *   Serie 2: 85kg
 *   Serie 3: 90kg
 *   Serie 4: 90kg
 */

// ============================================
// PATRONES MUSCULARES FIJOS
// ============================================

/**
 * DÍA 1 - PULL
 * └─ Espalda pesada (peso muerto, hip thrust)
 * └─ Complementarios (remo, curl)
 * └─ Estable: siempre pull
 * 
 * DÍA 2 - PUSH
 * └─ Pecho/hombros (press, vuelo, landmine, fondos)
 * └─ Estable: siempre push
 * 
 * DÍA 3 - METABÓLICO
 * └─ AMRAP/EMOM con variaciones cada semana
 * └─ Cardio intenso
 * 
 * DÍA 4 - BACK
 * └─ Espalda + brazos (dominadas, remo unilateral, curls)
 * └─ Espalda nuevamente pero otro ángulo
 * 
 * DÍA 5 - LEGS
 * └─ Piernas (sentadilla, desplante, peso muerto uni, quad)
 * └─ Estable: pierna cada viernes
 */

// ============================================
// VARIACIONES TÉCNICAS AUTOMÁTICAS
// ============================================

/**
 * PESO MUERTO:
 * S2: convencional
 * S3: agarré mixto
 * S4: convencional (deload)
 * S5: convencional
 * S6: convencional
 * 
 * HIP THRUST:
 * S2: con pausa
 * S3: pesado + pausa larga
 * S4: normal (deload)
 * S5: normal
 * S6: normal
 * 
 * DOMINADAS:
 * S2: peso corporal
 * S3: peso corporal
 * S4: deload peso corp
 * S5: +5kg lastre
 * S6: +5kg lastre
 * 
 * EL MOTOR automaticamente:
 * 1. Lee el número de semana
 * 2. Selecciona la variación correcta
 * 3. Aplica pesos según semana
 * 4. Genera series progresivas
 */

// ============================================
// CICLO IDEAL SEGÚN TU COACH
// ============================================

/**
 * Tu coach estructura:
 * 
 * SEMANA 1 (no mostrada, descarga previa)
 * └─ Deload post-ciclo anterior
 * └─ Preparación
 * 
 * SEMANA 2 (INICIO MOSTRADO)
 * └─ "Vamos a empezar suave"
 * └─ Base: 80kg peso muerto
 * └─ RPE: 7-8/10
 * 
 * SEMANA 3 (BUILD)
 * └─ "Ahora aumentamos volumen"
 * └─ +5kg peso muerto (85kg base)
 * └─ Más ejercicios
 * └─ RPE: 8-9/10
 * 
 * SEMANA 4 (DELOAD)
 * └─ "Descanso activo"
 * └─ -18% pesos (~70kg masa muerta)
 * └─ CRÍTICO para recuperación
 * 
 * SEMANA 5 (PEAK)
 * └─ "Ya estamos listos"
 * └─ 90kg peso muerto (máximo)
 * └─ Máxima demanda
 * └─ RPE: 9/10
 * 
 * SEMANA 6 (CONSOLIDACIÓN)
 * └─ "Última semana fuerte"
 * └─ 85kg peso muerto (menos que peak)
 * └─ Preparar deload próximo
 * 
 * SEMANA 7+ (NUEVO CICLO)
 * └─ Nuevamente S1 deload
 * └─ O aumentar base de nuevo (+5kg)
 */

// ============================================
// CAMBIOS EN index.html
// ============================================

/**
 * 1. Import agregado:
 *    import generarMesocicloNICROSS from "./engine/mesociclosNICROSS.js"
 * 
 * 2. Selector nuevo:
 *    <select id="tipoGeneracion">
 *      <option value="rutina">Rutina única (1 día)</option>
 *      <option value="mesociclo" selected>Mesociclo completo (5 semanas)</option>
 *    </select>
 * 
 * 3. Función generar() actualizada:
 *    if (tipoGeneracion === "mesociclo") {
 *      const mesociclo = generarMesocicloNICROSS(usuario, baseEjercicios, 5)
 *      mostrarMesociclo(mesociclo)
 *    } else {
 *      const rutina = generarRutinaNICROSS(usuario, baseEjercicios)
 *      mostrarRutina(rutina)
 *    }
 * 
 * 4. Nueva función mostrarMesociclo():
 *    - Tabs por semana (botones clickeables)
 *    - Cada semana muestra 5 días
 *    - Cada día muestra bloques
 *    - Cada bloque muestra ejercicios
 *    - Cada ejercicio muestra series con pesos exactos
 */

// ============================================
// DIFERENCIAS CON MOTOR ORIGINAL
// ============================================

/**
 * motorNICROSS.js:
 * └─ Genera 1 rutina para 1 día
 * └─ Respeta límites NICROSS
 * └─ Selección inteligente de ejercicios
 * └─ No tiene progresión temporal
 * 
 * mesociclosNICROSS.js:
 * └─ Genera 5-6 semanas completas
 * └─ Pesos específicos por serie
 * └─ Progresión planeada
 * └─ Deload automático
 * └─ Variaciones técnicas
 * └─ Patrones musculares fijos
 * 
 * COMBINACIÓN PERFECTA:
 * - motorNICROSS: Para generar rutina individual DENTRO de cada semana
 * - mesociclosNICROSS: API de más alto nivel que usa motorNICROSS
 */

// ============================================
// PRÓXIMOS PASOS (FASE 6)
// ============================================

/**
 * Ésta es FASE 5 completa. Próxima sería FASE 6 Fatiga:
 * 
 * ENGINE/fatigaNICROSS.js
 * 
 * Debería:
 * 1. Monitorear fatiga acumulada por semana
 * 2. Índice 0-10 de fatiga
 * 3. Alertas automáticas si > 8
 * 4. Sugerencias de deload más temprana
 * 5. Monitoreo SNC
 * 
 * Ejemplo:
 * - Semana 2-3: Fatiga sube = normal
 * - Semana 4: Fatiga baja (deload) = good
 * - Semana 5-6: Fatiga sube = normal
 * - Si semana 5 fatiga > 9: "Recomienda semana 7 deload automática"
 */

export const FASE_5_MESOCICLOS = {
    titulo: "FASE 5 - Mesociclos con Progresión Real",
    estado: "✅ COMPLETADO",

    archivosNuevos: [
        "engine/mesociclosNICROSS.js (500+ líneas)"
    ],

    archivosModificados: [
        "index.html (+función mostrarMesociclo, +selector tipoGeneracion, +import)"
    ],

    caracteristicas: [
        "✅ 5-6 semanas de progresión real",
        "✅ Pesos específicos por serie",
        "✅ Variaciones técnicas automáticas",
        "✅ Deload administrado (semana 4)",
        "✅ Patrones musculares fijos (Pull/Push/Metabolico/Back/Legs)",
        "✅ Bloques estructurados (Principal/Complementario/Final)",
        "✅ UI con tabs por semana",
        "✅ Integrado con motorNICROSS"
    ],

    comoBuscaste: "Como tu entrenador te da las rutinas",

    ahora: "El sistema genera mesociclos completos como las rutinas reales"
}

export default FASE_5_MESOCICLOS
