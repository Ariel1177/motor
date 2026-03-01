# 🔍 DIAGNÓSTICO DE INGENIERÍA - MOTOR NICROSS

## FECHA: 2026-03-01
## STATUS: ANÁLISIS CRÍTICO PRE-REFACTORIZACIÓN

---

## 📊 ESTADO ACTUAL DEL SISTEMA

### 1. ✅ FORTALEZAS IDENTIFICADAS

- **Filosofía NICROSS preservada**: La estructura mesociclo de 5-6 semanas está bien implementada
- **Mapeo de objetivos**: El sistema mapea "resistencia" → "hipertrofia" correctamente
- **Estructura de bloques**: Los bloques (principal, complementario, final) están claros
- **Patrones musculares**: Los 5 patrones (PULL, PUSH, LEGS, BACK, METABOLICO) están definidos
- **Deload integrado**: La semana 4 es deload obligatoria
- **Validación de usuario**: Existe clasificación por experiencia (N1-N4)

---

## ❌ PROBLEMAS CRÍTICOS IDENTIFICADOS

### PROBLEMA 1: FALTA DE NORMALIZACIÓN DE NOMBRES
**Severidad: ALTA**

Ejemplos de inconsistencias:
```javascript
// ❌ ACTUAL (español, inconsistente)
"Peso muerto convencional"
"Hip thrust con pausa arriba"
"Subida lateral con barra"

// ✅ DEBE SER (normalizado)
"deadlift_conventional"
"hip_thrust_pause"
"lateral_raise_barbell"
```

**Impacto**: 
- Difícil de mantener
- No extensible a otros idiomas
- No se puede reutilizar en APIs
- Inconsistente en la base de datos

---

### PROBLEMA 2: ARQUITECTURA NO MODULAR
**Severidad: ALTA**

El código actual mezcla responsabilidades:
- mesociclosNICROSS.js: 695 líneas, TODO ahí (periodización, días, ejercicios, cargas)
- motorNICROSS.js: 437 líneas, 1 sesión

**Debe estar separado en capas**:
```
❌ ACTUAL: monolítico
generarMesocicloNICROSS() → TODO funciona adentro de 695 líneas

✅ DEBE SER: modular
periodization/ → calcula fases
loadCalculator/ → calcula cargas
exerciseSelector/ → selecciona ejercicios
dayGenerator/ → genera días
```

---

### PROBLEMA 3: NO HAY CÁLCULO REAL DE CARGAS
**Severidad: CRÍTICA**

**ACTUAL** (hardcoded):
```javascript
const baseWeight = {
    2: { muerto: 80, hip: 75, curl: 20 },
    3: { muerto: 85, hip: 80, curl: 22.5 },
    4: { muerto: 70, hip: 65, curl: 15 }
}
```

**PROBLEMA**: 
- No toma en cuenta el peso/fuerza del usuario
- Usa pesos iguales para todos (principiante y avanzado igual)
- No usa 1RM estimado
- No usa porcentaje de intensidad

**DEBE SER**:
```javascript
function calculateLoad(exercise, userProfile, intensityPercent) {
  const oneRM = estimate1RM(exercise, userProfile)
  const load = oneRM * (intensityPercent / 100)
  return roundToNearestPlate(load)
}
```

---

### PROBLEMA 4: FALTA CONTROL DE VOLUMEN
**Severidad: ALTA**

**NO HAY VALIDACIÓN** de:
- Series por grupo muscular por semana
- Volumen total por día
- Progresión de volumen entre semanas
- Límites según nivel (N1: 8-12 series, N3: 10-16, N4: 12-20)

---

### PROBLEMA 5: PROGRESIÓN ES INCONSISTENTE
**Severidad: ALTA**

**Ejemplos observados**:
```javascript
// Semana 2 → Semana 3: Salto Random
Peso muerto: 80kg → 85kg (+5kg)
Hip thrust: 75kg → 80kg (+5kg)
Pero estos incrementos NO siguen % consistente

// No respeta: 75% → 78% → 82% → 65% (deload) → 82% → 80%
```

---

### PROBLEMA 6: RPE MAL APLICADO
**Severidad: MEDIA**

```javascript
// ACTUAL: Solo etiquetas
"RPE 7-8/10" (texto)
"RPE 8-9/10" (texto)

// DEBE SER: Código
const RPE = {
    accumulation: 6-8,
    highAccumulation: 8-9,
    intensification: 8-9,
    deload: 5-6,
    consolidation: 7-8
}

// Usado para calcular series/reps:
MaxReps = EstimatedMax / (1 - RPE/10)
```

---

### PROBLEMA 7: FALTA RESPETO A FRECUENCIA
**Severidad: MEDIA**

**Verificación**:
```javascript
// ¿El código respeta frecuencia = 3?
// ¿El código respeta frecuencia = 4?
// ¿El código respeta frecuencia = 5?

// Status: NO COMPLETAMENTE
// A veces genera más/menos días que lo solicitado
```

---

### PROBLEMA 8: ESTRUCTURA DE DATOS INCONSISTENTE
**Severidad: ALTA**

**Salida actual**:
```json
{
  "usuario": {},
  "mesociclo": {
    "semanas": [{
      "numero": 2,
      "dias": [{
        "bloques": [{
          "ejercicios": [{
            "nombre": "Peso muerto",
            "series": [{ "serie": 1, "reps": 8, "peso": 80 }]
          }]
        }]
      }]
    }]
  }
}
```

**Problemas**:
- Nombre en español ("Peso muerto")
- No tiene `intensity_percent`
- No tiene `rpe`
- No tiene `1rm_estimated`
- No tiene equivalente en inglés/ID normalizado

---

### PROBLEMA 9: NO HAY VALIDACIÓN DE LÍMITES
**Severidad: MEDIA**

No hay validaciones de:
- ¿se exceden 22 series por sesión?
- ¿se exceden 8 ejercicios por sesión?
- ¿se exceden 65 minutos por sesión?
- ¿volumen coherente entre semanas?

---

### PROBLEMA 10: LA BASE DE DATOS DE EJERCICIOS ES INMADURA
**Severidad: ALTA**

Problemas:
- Solo 7 ejercicios enriquecidos de ~200
- Los campos son inconsistentes
- Nombres en español
- No tiene metadata para cálculos
- Falta estructura para variantes

**Necesita**:
```javascript
{
  "deadlift": {
    "id": "deadlift_conventional",
    "nameEN": "Deadlift",
    "nameES": "Peso muerto",
    "type": "compound",
    "primaryMuscles": ["glutes", "hamstrings", "back"],
    "secondaryMuscles": ["core"],
    "equipment": "barbell",
    "difficulty": "intermediate",
    "variants": ["conventional", "sumo", "trap_bar"],
    "estimatedStrength": {
      "newbie": 1.0,    // 1x BW
      "intermediate": 1.75,  // 1.75x BW
      "advanced": 2.5        // 2.5x BW
    }
  }
}
```

---

## 📈 MATRIZ DE PRIORIDADES

| Problema | Severidad | Impacto Funcional | Impacto Arquitectura | Priority |
|----------|-----------|------------------|----------------------|----------|
| Normalización de nombres | ALTA | No afecta | SI | 1 |
| Cálculo de cargas real | CRÍTICA | SI | SI | 1 |
| Modularización | ALTA | SI | SI | 1 |
| Control de volumen | ALTA | SI | SI | 2 |
| Progresión inconsistente | ALTA | SI | SI | 2 |
| RPE aplicado | MEDIA | SI | NO | 3 |
| Respeto a frecuencia | MEDIA | SI | NO | 3 |
| Estructura de datos | ALTA | SI | SI | 2 |
| Validación de límites | MEDIA | SI | NO | 3 |
| DB de ejercicios | ALTA | SI | SI | 1 |

---

## 🎯 PLAN DE MEJORA

### FASE 1: ESTRUCTURA BASE (Priority 1)
- [ ] Crear sistema de ID normalizados para ejercicios
- [ ] Implementar calculadora de cargas real (1RM, porcentajes)
- [ ] Refactorizar en capas modulares
- [ ] Crear estructura de datos profesional

### FASE 2: LÓGICA INTELIGENTE (Priority 2)
- [ ] Implementar validación de volumen
- [ ] Corregir progresión
- [ ] Implementar estructura profesional JSON
- [ ] Mejorar base de datos de ejercicios

### FASE 3: REFINAMIENTO (Priority 3)
- [ ] Aplicar RPE correctamente en código
- [ ] Validar límites innegociables
- [ ] Respetar frecuencia estrictamente
- [ ] Testing y validación

---

## 💻 RECOMENDACIÓN ARQUITECTÓNICA

Crear estructura:
```
/engine/v2/
  /core/
    periodization.js (fases, 1RM, %)
    loadCalculator.js (cargas reales)
    volumeValidator.js (validación volumen)
  /generators/
    mesocycleGenerator.js (orquestador)
    weekGenerator.js (genera semanas)
    dayGenerator.js (genera días)
    exerciseSelector.js (selecciona ejercicios)
  /data/
    exerciseDatabase.js (DB normalizada)
    userProfiles.js (perfiles estándar)
  /utils/
    normalizer.js (en/es)
    math.js (1RM, %)
    validator.js (límites)
  index.js (API pública)
```

---

## ✅ RESULTADO ESPERADO

Sistema que:
- ✅ Genera programas nivel Trainerize
- ✅ Usa 1RM reales, no hardcoding
- ✅ Respeta volumen por grupo muscular
- ✅ Progresión matemáticamente correcta
- ✅ RPE integrado en cálculos
- ✅ Datos normalizados
- ✅ Modular y mantenible
- ✅ Escalable a múltiples idiomas
- ✅ Integrable con APIs externas
- ✅ Testing posible

---

## 📝 SIGUIENTE PASO

Confirmar que mejore según este plan sin cambiar filosofía NICROSS.
