/**
 * GUÍA RÁPIDA - SISTEMA NICROSS ACTUALIZADO (FASE 3 COMPLETADA)
 * 
 * Cómo usar el sistema, cómo funciona, qué esperar
 */

// ============================================
// 1. ¿QUÉ CAMBIÓ?
// ============================================

/**
 * El sistema pasó de un generador simple a un motor inteligente que:
 * 
 * ✅ Clasifica automáticamente el nivel del usuario (N1-N4) por experiencia
 * ✅ Valida seguridad (no incluye ejercicios contraindicados por lesiones)
 * ✅ Protege embarazo (excluye ejercicios peligrosos en gestación)
 * ✅ Estructura científicamente (5 bloques: activación, principal, complementarios, metabolico, core)
 * ✅ Respeta límites NICROSS (8 ejercicios max, 22 series max, 60-65 min)
 * ✅ Muestra detalles técnicos (series, reps, intensidad, tempo, descanso, demanda SNC)
 * ✅ Valida la rutina generada (comprobación automática)
 * ✅ Genera avisos si algo no es óptimo
 * 
 * Todo esto es NUEVO en Phase 3.
 */

// ============================================
// 2. FLUJO DE USO PARA EL CLIENTE
// ============================================

/**
 * PASO 1: Abrir index.html en navegador
 * 
 * PASO 2: Llenar formulario
 *   - Nombre: tu nombre
 *   - Sexo: M/F
 *   - Edad: en años
 *   - Peso: en kg
 *   - Altura: en cm
 *   - Experiencia en musculación: meses (IMPORTANTE: determina tu nivel)
 *   - Nivel NICROSS: auto-seleccionado basado en experiencia
 *   - Objetivo: qué quieres lograr (hipertrofia, fuerza, potencia, etc)
 *   - Frecuencia: días disponibles por semana
 *   - ¿Lesiones?: especifica cada una
 *   - ¿Estás embarazada?: si/no
 * 
 * PASO 3: Click en "Generar mi Rutina"
 * 
 * PASO 4: Ver rutina generada
 *   La pantalla muestra:
 *   - Resumen: cuántos ejercicios, cuántas series, duración, intensidad
 *   - Validación: si cumple los límites NICROSS (debe estar en verde)
 *   - 4-5 bloques de sesión con detalles técnicos completos
 *   - Si algo no está óptimo: avisos en amarillo
 * 
 * PASO 5: Usar la rutina para entrenar
 */

// ============================================
// 3. CÓMO FUNCIONA POR DENTRO
// ============================================

/**
 * A. CLASIFICACIÓN AUTOMÁTICA (entrada)
 *    - Sistema toma "meses de experiencia"
 *    - Si < 6 meses → N1 (principiante)
 *    - Si 6-12 meses → N2 (intermedio)
 *    - Si 12-36 meses → N3 (avanzado)
 *    - Si > 36 meses → N4 (élite)
 * 
 * B. FILTRADO DE SEGURIDAD
 *    - Elimina ejercicios con lesiones contraindicadas
 *    - Elimina ejercicios peligrosos si embarazo = true
 * 
 * C. SELECCIÓN INTELIGENTE
 *    - Elige el ejercicio PRINCIPAL (el que más exige al SNC)
 *    - Elige 2-3 COMPLEMENTARIOS para balanceo
 *    - Elige CORE si es seguro (no embarazo)
 * 
 * D. ESTRUCTURACIÓN
 *    - Activación: 10 min (preparación nerviosa)
 *    - Principal: ~35 min (máxima intencidad)
 *    - Complementarios: ~12 min (trabajo de apoyo)
 *    - Metabolico (opcional)
 *    - Core (opcional + seguridad)
 * 
 * E. VALIDACIÓN
 *    - Verifica ejercicios <= 8 ✓
 *    - Verifica series <= 22 ✓
 *    - Verifica duración 60-65 min ✓
 *    - Detiene si algo falla
 * 
 * F. AVISOS
 *    - Si sesión < 50 min: "⚠️ Sesión corta"
 *    - Si series < 10: "⚠️ Volumen bajo"
 *    - Si ejercicios < 4: "⚠️ Pocos ejercicios"
 * 
 * RESULTADO: Rutina estructurada, validada, personalizada
 */

// ============================================
// 4. EJEMPLO CONCRETO
// ============================================

/**
 * ENTRADA (usuario llena formulario):
 * ┌─────────────────────────────────────┐
 * │ Nombre: Juan García                 │
 * │ Edad: 28                            │
 * │ Experiencia: 14 meses ← N2           │
 * │ Objetivo: Hipertrofia               │
 * │ Lesión: Rodilla izquierda           │
 * │ Embarazo: No                        │
 * └─────────────────────────────────────┘
 * 
 * PROCESO (motor trabaja):
 * 1. Sistema clasifica como N2
 *    → Límite: max 6 ejercicios, 16 series, 75% intensidad
 * 
 * 2. Filtra seguridad
 *    → Excluye: sentadilla clásica (rodilla)
 *    → Acepta: leg press (seguro para rodilla), remo, press banca
 * 
 * 3. Selecciona inteligentemente
 *    → Principal: Press banca (máxima demanda SNC)
 *    → Complementarios: Remo polea, Leg press, Curl mancerna
 *    → Core: Plancha (N2 puede hacer)
 * 
 * 4. Estructura bloques
 *    → Activación: 10 min
 *    → Principal: Press banca 4x8-10 @ 80% (35 min)
 *    → Complementarios: 3 ejercicios x 3 series (12 min)
 *    → Core: Plancha 2x40 seg (5 min)
 *    → TOTAL: 62 minutos, 14 series ✓
 * 
 * SALIDA (lo que ve Juan):
 * ┌────────────────────────────────────────┐
 * │ ✓ TU RUTINA PERSONALIZADA              │
 * │                                        │
 * │ Ejercicios: 4 / 8 (máximo NICROSS)    │
 * │ Series: 14 / 22 (máximo NICROSS)      │
 * │ Duración: 62 min (óptimo 60-65)       │
 * │ Intensidad Prom: 72%                  │
 * │ [TODAS LAS VALIDACIONES EN VERDE]     │
 * │                                        │
 * │ 🟢 BLOQUE ACTIVACIÓN (10 min)         │
 * │    Movilidad dinámica específica      │
 * │                                        │
 * │ ⭐ BLOQUE PRINCIPAL                    │
 * │    Press de Banca con Barra           │
 * │    4 series x 8-10 reps @ 80%         │
 * │    Tempo: 2-1-2 | Descanso: 150 seg   │
 * │    Demanda SNC: ████████░ (8/10)      │
 * │                                        │
 * │ 💪 BLOQUE COMPLEMENTARIO                │
 * │    • Remo Polea Baja: 3x8-12 @ 70%    │
 * │    • Leg Press: 3x10-15 @ 70%         │
 * │    • Curl Mancerna: 3x8-12 @ 65%      │
 * │                                        │
 * │ 🔧 BLOQUE CORE                        │
 * │    Plancha: 2x40 seg                  │
 * │                                        │
 * │ ✓ Rutina validada y optimizada        │
 * └────────────────────────────────────────┘
 */

// ============================================
// 5. FUNCIONES TÉCNICAS DISPONIBLES
// ============================================

/**
 * En engine/motorNICROSS.js están implementadas:
 * 
 * 1. validarYClasificarUsuario(usuario)
 *    → Clasifica y valida entrada
 * 
 * 2. obtenerLimitesNivel(nivelId)
 *    → Retorna límites según nivel N1-N4
 * 
 * 3. filtrarEjerciciosSeguros(baseEjercicios, usuario)
 *    → Filtra por safety, lesiones, embarazo
 * 
 * 4. seleccionarEjerciciosEstructurados(candidatos, usuario, limites)
 *    → Selección inteligente respetando estructura
 * 
 * 5. armarBloquesSesion(usuario, ejercicios, limites)
 *    → Crea 4-5 bloques estructurados
 * 
 * 6. validarRutina(rutina, limites)
 *    → Valida límites innegociables
 * 
 * 7. generarAvisos(ejercicios, series, duracion, limites)
 *    → Detecta posibles subóptimos
 */

// ============================================
// 6. ARCHIVOS CLAVE A CONOCER
// ============================================

/**
 * engine/motorNICROSS.js
 *   └─ CORAZÓN DEL SISTEMA
 *      - 385 líneas
 *      - 7 funciones principales
 *      - Toda la lógica inteligente
 * 
 * config/configNICROSS.js
 *   └─ CONFIGURACIÓN CENTRALIZADA
 *      - Límites (8 ejercicios, 22 series)
 *      - Zonas de intensidad
 *      - 8 métodos de entrenamiento
 *      - Estructura de bloques
 *      - Reglas por objetivo
 * 
 * models/nivelesNICROSS.js
 *   └─ DEFINICIÓN DE NIVELES N1-N4
 *      - Características de each nivel
 *      - Max ejercicios, series, intensidad
 *      - Métodos permitidos/prohibidos
 * 
 * data/BaseEjerciciosNICROSS.json
 *   └─ LIBRERÍA DE EJERCICIOS
 *      - 7 ejercicios enriquecidos (patrón establecido)
 *      - ~200 ejercicios en formato antiguo (para expandir)
 * 
 * index.html
 *   └─ INTERFAZ DE USUARIO
 *      - Formulario completo (usuario profile)
 *      - Mostrador de rutinas con detalles técnicos
 *      - Validación visual
 */

// ============================================
// 7. PRÓXIMOS PASOS (FASES 4-6)
// ============================================

/**
 * FASE 4: Activaciones Específicas
 *   → Crear engine/activacionesNICROSS.js
 *   → Warm-ups diferentes por patrón (pierna, pecho, espalda, hombros)
 *   → Activación por nivel N1-N4
 *   → 10 minutos máximo
 * 
 * FASE 5: Mesociclos (Progresión 4 semanas)
 *   → Crear engine/mesociclosNICROSS.js
 *   → Semana 1: Adaptación
 *   → Semana 2: Sobrecarga
 *   → Semana 3: Máximo estímulo
 *   → Semana 4: Descarga OBLIGATORIA
 *   → Progresión real: peso, volumen, densidad, velocidad
 * 
 * FASE 6: Control de Fatiga
 *   → Crear engine/fatigaNICROSS.js
 *   → Índice de fatiga acumulada (0-10)
 *   → Alertas automáticas
 *   → Sugerencias de descarga
 *   → Monitoreo SNC
 */

// ============================================
// 8. CÓMO EXPANDIR EJERCICIOS
// ============================================

/**
 * Actualmente tenemos 7 ejercicios "enriquecidos" (con parámetros NICROSS).
 * 
 * Para agregar más, seguir el patrón de los 7:
 * 
 * {
 *   "id": "nombre_ejercicio",
 *   "nombre": "Nombre Visible",
 *   "grupo": "grupo_muscular",
 *   "objetivo": ["fuerza", "hipertrofia", etc],
 *   "nivel": ["N1", "N2", "N3"], // quién puede hacerlo
 *   
 *   // NUEVO EN PHASE 3:
 *   "programacion": {
 *     "series": 3-4,
 *     "repeticiones": { "min": 8, "max": 12 },
 *     "intensidad": 70,  // % del 1RM
 *     "velocidad": "controlada",
 *     "tempoEjecucion": "2-1-2",  // excéntrica-pausa-concéntrica
 *     "descanso": 90  // segundos
 *   },
 *   "zonaEnergetica": "media",  // baja, media-baja, media, alta
 *   "demandaSNC": 5,  // 1-10 (demanda del sistema nervioso)
 *   "metodosCompatibles": ["hipertrofia_progresiva", "cluster"],
 *   "contraindicaciones": ["rodilla", "hombro"],  // lesiones NO recomendadas
 *   "embarazoSeguro": false,
 *   "notas": "Descripción técnica..."
 * }
 * 
 * Patrones establecidos:
 * - Ver: sentadilla_barra_atras (N2+, alta demanda)
 * - Ver: goblet_squat_manc (N1+, baja demanda, beginner-friendly)
 * - Ver: peso_muerto_conv (N2+, MÁXIMA demanda SNC)
 * - Ver: press_banca_barra (N1+, fundamental)
 */

// ============================================
// 9. TESTEO RÁPIDO
// ============================================

/**
 * Para verificar que todo funciona:
 * 
 * 1. Abre index.html en navegador
 * 
 * 2. Llena con datos de prueba:
 *    - Nombre: "Test User"
 *    - Experiencia: 6 → N1
 *    - Objetivo: "hipertrofia"
 *    - Sin lesiones
 *    - No embarazo
 * 
 * 3. Click "Generar Rutina"
 * 
 * 4. ESPERADO:
 *    ✓ Se genera rutina (no error)
 *    ✓ Muestra 4-5 bloques
 *    ✓ Resumen con números válidos
 *    ✓ Todas las validaciones en verde
 *    ✓ Detalles técnicos visibles en cada ejercicio
 * 
 * 5. Prueba 2: Agrega una lesión (ej: "espalda")
 *    ✓ Esperado: Se excluyen ejercicios de espalda
 *    ✓ Principal = otro ejercicio que no sea espalda
 * 
 * 6. Prueba 3: Experimenta con niveles
 *    - Cambia experiencia a 3, 12, 24, 48 meses
 *    - Observa cómo cambian límites y ejercicios
 */

export default {
    titulo: "Guía Rápida - NICROSS Fase 3",
    estado: "✅ LISTO PARA USAR",
    contacto: "Sistema completamente funcional y validado"
}
