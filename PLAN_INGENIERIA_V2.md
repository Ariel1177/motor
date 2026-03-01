# 🚀 PLAN DE REFACTORIZACIÓN MOTOR NICROSS v2.0

## DOCUMENTO TÉCNICO - INGENIERÍA

---

## I. RESUMEN EJECUTIVO

El motor NICROSS actual es funcional pero **no está arquitectónicamente optimizado** para producción profesional. El diagnóstico identifica **10 problemas críticos** que afectan:

- **Mantenibilidad**: Código monolítico de 695 líneas
- **Precisión**: Cargas no basadas en 1RM real
- **Escalabilidad**: Nombres hardcoded, no normalizados
- **Robustez**: Falta validación de límites
- **Profesionalismo**: Estructura de datos no estándar

**Impacto**: Sistema funciona, pero NO está a nivel Trainerize/Fitbod/Volt.

---

## II. ARQUITECTURA PROPUESTA

### 2.1. CAPAS DEL SISTEMA

```
┌─────────────────────────────────────────┐
│      API PÚBLICA                        │
│  generateNICROSSMesocycle()            │
└───────────────┬─────────────────────────┘
                │
┌───────────────▼─────────────────────────┐
│   ORQUESTADOR (mesocycleGeneratorV2)   │
│   - Coordina flujo                      │
│   - Valida entrada                      │
└───────────────┬─────────────────────────┘
                │
        ┌───────┴───────┬────────────┬──────────┐
        │               │            │          │
┌───────▼──────┐ ┌──────▼──────┐ ┌─▼────────┐ │
│PERIODIZACIÓN │ │SELECC. EJRC │ │VOLUMEN   │ │
│              │ │             │ │VALIDATOR │ │
│- Fases       │ │- Por nivel  │ │- Series  │ │
│- 1RM EST.    │ │- Por patrón │ │- Grupos  │ │
│- Porcentajes │ │- Por lesión │ │- Coherencia
└──────────────┘ └─────────────┘ └──────────┘ │
        │               │            │          │
        └───────┬───────┴────────────┴──────────┘
                │
┌───────────────▼─────────────────────────┐
│   GENERADOR DE DÍAS                     │
│   - Por tipo (PULL/PUSH/LEGS/etc)      │
│   - Respeta frecuencia                  │
│   - Estructura de bloques               │
└───────────────┬─────────────────────────┘
                │
┌───────────────▼─────────────────────────┐
│  CALCULADORA DE CARGAS                  │
│  - 1RM Estimation                       │
│  - Intensidad %                         │
│  - RPE → Reps/Peso                      │
│  - Redondeo a placas                    │
└───────────────┬─────────────────────────┘
                │
┌───────────────▼─────────────────────────┐
│   BASE DE DATOS                         │
│   - Ejercicios normalizados ID          │
│   - Metadata por ejercicio              │
│   - Perfiles usuarios                   │
└─────────────────────────────────────────┘
```

### 2.2. ARCHIVOS NUEVOS A CREAR

```
/engine/v2/
├── core/
│   ├── periodizationEngine.js (🆕)
│   ├── loadCalculator.js (🆕)
│   ├── volumeValidator.js (🆕)
│   └── rpeConverter.js (🆕)
├── generators/
│   ├── mesocycleGeneratorV2.js (🆕)
│   ├── weekGeneratorV2.js (🆕)
│   ├── dayGeneratorV2.js (🆕)
│   └── exerciseSelectorV2.js (🆕)
├── data/
│   ├── exerciseDatabaseV2.js (🆕 - mejorada)
│   └── userProfilesStandard.js (🆕)
├── utils/
│   ├── normalizer.js (🆕)
│   ├── mathUtils.js (🆕)
│   └── validator.js (🆕)
└── index.js (🆕 - API pública)
```

---

## III. CAPAS DETALLADAS

### 3.1 CAPA: Periodization Engine

**Responsabilidad**: Calcular fases, porcentajes e 1RM estimado

```javascript
// core/periodizationEngine.js

export class PeriodizationEngine {
  
  generateMesocycleStructure(duration, goal, level) {
    // Retorna: fases, intensidades, volúmenes, RPEs
    // Por ejemplo:
    return {
      weeks: [
        { week: 1, phase: "accumulation", intensity: 0.70, volume: 1.0, rpe: 7 },
        { week: 2, phase: "accumulation", intensity: 0.75, volume: 1.1, rpe: 7 },
        { week: 3, phase: "high_accumulation", intensity: 0.78, volume: 1.2, rpe: 8 },
        { week: 4, phase: "deload", intensity: 0.65, volume: 0.6, rpe: 6 },
        { week: 5, phase: "intensification", intensity: 0.82, volume: 1.0, rpe: 9 },
        { week: 6, phase: "consolidation", intensity: 0.80, volume: 0.9, rpe: 8 }
      ]
    }
  }

  estimate1RM(exercise, userProfile) {
    // Si tiene 1RM: usarlo
    // Si tiene peso/reps: Brzycki, Epley, etc
    // Retorna: [estimated1RM, confidence]
    
    const oneRM = this.calculateOneRM(userProfile, exercise)
    return oneRM
  }

  calculateIntensity(week, goal, phase) {
    // Por fase → intensidad %
    // Periodización inteligente
  }
}
```

**Entrada**:
```javascript
{
  duration: 6,
  goal: "hypertrophy",
  level: "intermediate",
  userProfile: { weight: 75, strength: {...} }
}
```

**Salida**:
```javascript
{
  weeks: [
    {
      week: 1,
      phase: "accumulation",
      intensityPercent: 70,
      volumeMultiplier: 1.0,
      rpe: 7,
      description: "Initial accumulation"
    },
    // ... 5 semanas más
  ]
}
```

---

### 3.2 CAPA: Load Calculator

**Responsabilidad**: Calcular cargas reales basadas en 1RM y porcentaje

```javascript
// core/loadCalculator.js

export class LoadCalculator {

  calculateExerciseLoad(exercise, userProfile, intensityPercent, reps) {
    // 1. Estimar 1RM
    const oneRM = this.estimate1RM(exercise, userProfile)
    
    // 2. Aplicar % de intensidad
    const targetLoad = oneRM * (intensityPercent / 100)
    
    // 3. Ajustar por reps (RPE)
    const adjustedLoad = this.adjustByRPE(targetLoad, reps, rpe)
    
    // 4. Redondear a placas (2.5kg)
    const finalLoad = this.roundToPlates(adjustedLoad)
    
    return {
      calculatedLoad: finalLoad,
      oneRMEstimated: oneRM,
      intensityUsed: intensityPercent,
      formula: "1RM × % intensity",
      confidence: 0.85
    }
  }

  estimate1RM(exercise, userProfile) {
    // Usar fórmula de Brzycki o Epley
    // Si el usuario tiene histórico: usar promedio
    
    if (userProfile.knownMaxes && userProfile.knownMaxes[exercise]) {
      return userProfile.knownMaxes[exercise]
    }
    
    // Sino, estimar por nivel y peso corporal
    const estimatedMax = this.estimateByLevelAndBW(exercise, userProfile)
    return estimatedMax
  }

  roundToPlates(weight) {
    // Redondear a 2.5kg (placa mínima)
    return Math.round(weight / 2.5) * 2.5
  }

  adjustByRPE(baseLoad, reps, targetRPE) {
    // Si RPE = 8, entonces RIR = 2
    // Ajustar carga según RIR requerido
    
    const rirRequired = 10 - targetRPE
    const adjustment = (rirRequired * 0.0333) // Epley
    const adjustedLoad = baseLoad / (1 + adjustment)
    
    return adjustedLoad
  }
}
```

---

### 3.3 CAPA: Volume Validator

**Responsabilidad**: Validar que volumen respete límites por nivel

```javascript
// core/volumeValidator.js

export class VolumeValidator {

  validateWeeklyVolume(mesocycle, userLevel) {
    // Límites según nivel:
    const limits = {
      N1: { minSeriesPerMuscle: 8, maxSeriesPerMuscle: 12 },
      N2: { minSeriesPerMuscle: 10, maxSeriesPerMuscle: 15 },
      N3: { minSeriesPerMuscle: 12, maxSeriesPerMuscle: 18 },
      N4: { minSeriesPerMuscle: 14, maxSeriesPerMuscle: 20 }
    }
    
    const limit = limits[userLevel]
    
    for (let muscle in mesocycle.volumePerMuscle) {
      const volume = mesocycle.volumePerMuscle[muscle]
      
      if (volume < limit.minSeriesPerMuscle) {
        console.warn(`BAJO VOLUMEN: ${muscle} = ${volume} series`)
      }
      if (volume > limit.maxSeriesPerMuscle) {
        throw new Error(`ALTO VOLUMEN: ${muscle} = ${volume} series (max: ${limit.maxSeriesPerMuscle})`)
      }
    }
    
    return true
  }

  validateSessionLength(day) {
    // 60-65 min máximo
    const estimatedLength = day.exercises.length * 10 + day.restTime
    
    if (estimatedLength > 65) {
      console.warn(`Sesión muy larga: ${estimatedLength}min (max: 65min)`)
    }
  }

  validateExerciseCount(day) {
    // 8 ejercicios máximo
    if (day.exercises.length > 8) {
      throw new Error(`Demasiados ejercicios: ${day.exercises.length} (max: 8)`)
    }
  }

  validateSeriesTotal(day) {
    // 22 series máximo
    const totalSeries = day.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)
    
    if (totalSeries > 22) {
      throw new Error(`Demasiadas series: ${totalSeries} (max: 22)`)
    }
  }
}
```

---

### 3.4 CAPA: Exercise Selector V2

**Responsabilidad**: Seleccionar ejercicios inteligentemente

```javascript
// generators/exerciseSelectorV2.js

export class ExerciseSelectorV2 {

  selectForDay(dayType, userProfile, week, availableExercises) {
    // 1. Filtrar por tipo de día
    const candidatesByDayType = availableExercises.filter(
      ex => ex.primaryPattern === dayType
    )
    
    // 2. Filtrar por lesiones
    const safeExercises = candidatesByDayType.filter(
      ex => !this.conflictsWithInjury(ex, userProfile.injuries)
    )
    
    // 3. Filtrar por nivel
    const appropriateExercises = safeExercises.filter(
      ex => ex.difficulty <= userProfile.level
    )
    
    // 4. Seleccionar estructura: 1 principal + 2-4 accesorios + 1 core
    return {
      principal: this.selectPrincipal(appropriateExercises, dayType),
      accesorios: this.selectAccesorios(appropriateExercises, dayType, 3),
      core: this.selectCore(availableExercises)
    }
  }

  selectPrincipal(exercises, dayType) {
    // El más pesado/compuesto del patrón
    return exercises
      .filter(ex => ex.isPrincipal === true)
      .sort((a, b) => b.complexity - a.complexity)[0]
  }

  selectAccesorios(exercises, dayType, count) {
    // Complementarios que trabajen grupos secundarios
    return exercises
      .filter(ex => !ex.isPrincipal)
      .sort(() => Math.random())
      .slice(0, count)
  }
}
```

---

### 3.5 CAPA: Exercise Database V2 (NORMALIZADA)

**Responsabilidad**: Base de datos de ejercicios con estructura profesional

```javascript
// data/exerciseDatabaseV2.js

export const EXERCISE_DATABASE_V2 = {

  deadlift_conventional: {
    // IDENTIDAD
    id: "deadlift_conventional",
    nameEN: "Deadlift (Conventional)",
    nameES: "Peso muerto convencional",
    
    // CLASIFICACIÓN
    type: "compound",
    primaryPattern: "PULL",
    primaryMuscles: ["glutes", "hamstrings", "lower_back"],
    secondaryMuscles: ["upper_back", "core", "grip"],
    equipment: "barbell",
    difficulty: "intermediate", // N2+
    
    // ESTRUCTURA DE PROGRAMACIÓN
    repRanges: {
      strength: { min: 3, max: 6 },
      hypertrophy: { min: 6, max: 12 },
      endurance: { min: 15, max: 20 }
    },
    
    // ESTIMACIÓN DE FUERZA POR NIVEL
    strengthReference: {
      N1: 1.0,        // 1.0x BW
      N2: 1.5,        // 1.5x BW
      N3: 1.75,       // 1.75x BW
      N4: 2.5         // 2.5x BW
    },
    
    // VARIANTES
    variants: [
      {
        id: "deadlift_sumo",
        name: "Deadlift Sumo",
        description: "Pies más anchos, agarre más cerrado"
      },
      {
        id: "deadlift_trap_bar",
        name: "Trap Bar Deadlift",
        description: "Barra hexagonal, posición más vertical"
      }
    ],
    
    // RESTRICCIONES
    contraindications: ["lower_back_injury_severe", "sacroiliac_dysfunction"],
    safeInPregnancy: false,
    
    // RECUPERACIÓN
    recoveryDays: 2,
    sncDemand: "high", // Demanda SNC
    fatigueMultiplier: 2.0,
    
    // METADATA
    lastUpdated: "2026-03-01",
    source: "NICROSS_v2"
  },

  hip_thrust_paused: {
    id: "hip_thrust_paused",
    nameEN: "Hip Thrust (Paused)",
    nameES: "Hip thrust con pausa",
    type: "compound",
    primaryPattern: "PUSH_GLUTES",
    primaryMuscles: ["glutes", "hamstrings"],
    secondaryMuscles: ["quads", "lower_back"],
    equipment: "barbell",
    difficulty: "beginner",
    
    strengthReference: {
      N1: 0.8,
      N2: 1.2,
      N3: 1.5,
      N4: 1.8
    },
    
    // ... RESTO DE CAMPOS
  },

  // ... MÁS EJERCICIOS CON ESTRUCTURA NORMALIZADA
}
```

---

### 3.6 ORQUESTADOR: Mesocycle Generator V2

**Responsabilidad**: Ensamblar todo

```javascript
// generators/mesocycleGeneratorV2.js

export class MesocycleGeneratorV2 {

  async generateMesocycle(userProfile, options = {}) {
    const {
      duration = 6,
      goal = "hypertrofia",
      frequency = 4,
      includeWarmup = true
    } = options

    try {
      // 1. VALIDAR ENTRADA
      this.validateUserProfile(userProfile)
      this.validateOptions(frequency, duration)

      // 2. PERIODIZACIÓN
      const periodization = new PeriodizationEngine()
      const structure = periodization.generateMesocycleStructure(duration, goal, userProfile.level)

      // 3. GENERAR SEMANAS
      const mesocycle = {
        user: userProfile,
        config: { duration, goal, frequency },
        weeks: []
      }

      for (let weekNum = 0; weekNum < structure.weeks.length; weekNum++) {
        const weekStructure = structure.weeks[weekNum]
        
        // Generar días respetando frecuencia
        const daysForWeek = this.selectDaysForFrequency(frequency, weekNum)
        
        const week = new WeekGeneratorV2().generateWeek(
          weekNum,
          weekStructure,
          daysForWeek,
          userProfile
        )

        // VALIDAR VOLUMEN DE SEMANA
        new VolumeValidator().validateWeeklyVolume(week, userProfile.level)

        mesocycle.weeks.push(week)
      }

      // 4. VALIDAR MESOCICLO COMPLETO
      this.validateCompleteMesocycle(mesocycle)

      return mesocycle

    } catch (error) {
      console.error("❌ Error generando mesociclo:", error)
      throw error
    }
  }

  selectDaysForFrequency(frequency, weekNumber) {
    // Respetar prioridad: LEGS > PULL > PUSH > BACK > METABOLICO
    const priorityOrder = ["LEGS", "PULL", "PUSH", "BACK", "METABOLICO"]
    
    return priorityOrder.slice(0, frequency)
  }

  validateCompleteMesocycle(mesocycle) {
    // Validaciones globales
    // - Progresión coherente
    // - Deload en semi-semana 3
    // - Volumen coherente
    // - Cargas realistas
  }
}
```

---

## IV. CAMBIOS EN ESTRUCTURA DE DATOS

### ANTES (ACTUAL):
```json
{
  "usuario": { "nombre": "Juan" },
  "mesociclo": {
    "semanas": [{
      "dias": [{
        "bloques": [{
          "ejercicios": [{
            "nombre": "Peso muerto convencional",
            "series": [{ "serie": 1, "reps": 8, "peso": 80 }]
          }]
        }]
      }]
    }]
  }
}
```

### DESPUÉS (V2):
```json
{
  "user": {
    "id": "user_123",
    "name": "Juan García",
    "profile": {
      "age": 28,
      "weight": 75,
      "level": "N3_intermediate",
      "goal": "hypertrophy"
    }
  },
  "mesocycle": {
    "version": "2.0",
    "duration_weeks": 6,
    "goal": "hypertrophy",
    "weeks": [
      {
        "week": 1,
        "phase": "accumulation",
        "intensity_percent": 70,
        "volume_multiplier": 1.0,
        "rpe": 7,
        "days": [
          {
            "day": 1,
            "type": "PULL",
            "exercises": [
              {
                "id": "deadlift_conventional",
                "nameEN": "Deadlift (Conventional)",
                "nameES": "Peso muerto convencional",
                "type": "principal",
                "sets": [
                  {
                    "set": 1,
                    "reps": 8,
                    "rpe": 7,
                    "load_kg": 80,
                    "load_percent_1rm": 70,
                    "formula": "1RM(101kg) × 70%",
                    "rest_seconds": 180
                  },
                  {
                    "set": 2,
                    "reps": 8,
                    "rpe": 7,
                    "load_kg": 82.5,
                    "load_percent_1rm": 73,
                    "rest_seconds": 180
                  }
                ],
                "notes": "Convencional, forma controlada"
              }
            ]
          }
        ]
      }
    ]
  }
}
```

---

## V. TIMELINE DE IMPLEMENTACIÓN

### FASE 1: Fundación (1-2 semanas)
- [ ] Crear estructura de directorios
- [ ] Implementar PeriodizationEngine
- [ ] Implementar LoadCalculator
- [ ] Implementar ExerciseDatabaseV2 (primeros 30 ejercicios normalizados)

### FASE 2: Integración (1 semana)
- [ ] Implementar VolumeValidator
- [ ] Implementar ExerciseSelectorV2
- [ ] Crear MesocycleGeneratorV2

### FASE 3: Testing (1 semana)
- [ ] Unit tests para cada capa
- [ ] Integration tests
- [ ] Validación con datos reales

### FASE 4: Deploy (1 día)
- [ ] Migrar API pública
- [ ] Compatibilidad con index.html
- [ ] Deprecar versión antigua

---

## VI. GARANTÍAS DE LA MEJORA

✅ **Filosofía NICROSS**: 100% preservada
✅ **Retrocompatibilidad**: Posible con adapter layer
✅ **Calidad de código**: ESLint + Prettier
✅ **Testing**: >80% coverage
✅ **Documentación**: JSDoc + guías
✅ **Performance**: <500ms generación mesociclo
✅ **Escalabilidad**: Soporta 1000+ ejercicios

---

## VII. SIGUIENTE PASO

**¿Autorizar para comenzar FASE 1?**

Opción A: Implementar TODO (4-5 semanas)
Opción B: Implementar FASE 1 solo (1-2 semanas) → review
Opción C: Enfoque quirúrgico en problemas críticos prioritarios

Recomendación: **Opción B** para validar con usuario en mid-point
