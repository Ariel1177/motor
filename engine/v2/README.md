# 🎯 NICROSS V2 ENGINE

Professional-grade training mesocycle generator based on periodization science.

## 📋 Architecture Overview

```
Layer 1: INPUT (User Form)
    ↓
Layer 2: PERIODIZATION (PeriodizationEngine)
    ↓
Layer 3: SELECTION & CALCULATION
    ├─ ExerciseSelectorV2 (intelligent exercise picking)
    ├─ LoadCalculator (1RM-based weight computation)
    ├─ VolumeValidator (series count limits)
    └─ RPEConverter (RPE → practical reps/load)
    ↓
Layer 4: ASSEMBLY
    ├─ DayGeneratorV2 (individual workout days)
    ├─ WeekGeneratorV2 (respects frequency)
    ↓
Layer 5: ORCHESTRATION
    └─ MesocycleGeneratorV2 (final mesociclo)
    ↓
OUTPUT (Professional JSON)
```

## 🗂️ File Structure

```
engine/v2/
├── core/                    # Decision engines
│   ├── periodizationEngine.js    (5-phase scheme generation)
│   ├── loadCalculator.js         (1RM + weight calculation)
│   ├── volumeValidator.js        (series count validation)
│   └── rpeConverter.js           (RPE → RIR → load)
│
├── data/
│   └── exerciseDatabaseV2.js     (50+ normalized exercises)
│
├── utils/
│   └── mathUtils.js              (all formulas: 1RM, intensity, etc)
│
├── generators/
│   ├── exerciseSelectorV2.js     (pattern-based selection)
│   ├── dayGeneratorV2.js         (assemble workout days)
│   ├── weekGeneratorV2.js        (respects frequency)
│   └── mesocycleGeneratorV2.js   (main orchestrator)
│
├── tests.js                 # Unit + integration tests
├── index.js                 # Main export facade
└── README.md               # This file
```

## 🚀 Quick Start

### Option 1: Simple Usage (Recommended)

```javascript
import PlanificadorV2 from './engine/v2/index.js'

const userFormData = {
    name: 'Juan Pérez',
    age: 28,
    weight: 82,
    sex: 'M',
    level: 'N2',
    objective: 'hypertrophy',
    frequency: 4,
    weeks: 6,
    equipment: ['barbell', 'dumbbell', 'machine'],
    injuries: []
}

const mesocycle = PlanificadorV2.generateMesociclo(userFormData)

// Access results
console.log(mesocycle.weeks)                // Array of week objects
console.log(mesocycle.statistics)           // Aggregate stats
console.log(mesocycle.validation)           // Validation results

// Export
const json = PlanificadorV2.exportToJSON(mesocycle)
```

### Option 2: Advanced (Direct Engine Usage)

```javascript
import { MesocycleGeneratorV2 } from './engine/v2/index.js'

const generator = new MesocycleGeneratorV2()
const mesocycle = generator.generateMesocycle(userFormData)

// Access individual engines if needed
console.log(generator.periodization)  // PeriodizationEngine instance
console.log(generator.loadCalc)       // LoadCalculator instance
console.log(generator.selector)       // ExerciseSelectorV2 instance
```

## 📊 Output Structure

### Mesocycle Object
```javascript
{
  id: "mesocycle_1701234567_abc123",
  meta: {
    createdAt: "2024-01-15T10:30:00Z",
    version: "2.0",
    system: "NICROSS V2"
  },
  user: {
    name: "Juan Pérez",
    level: "N2",
    goal: "hypertrophy",
    age: 28,
    weight: 82
  },
  weeks: [
    {
      number: 1,
      phase: "accumulation",
      intensityPercent: 0.70,
      rpe: 7,
      frequency: { planned: 4, actual: 4 },
      days: [
        {
          number: 1,
          type: "LEGS",
          principalBlock: { exercise: {...}, sets: [...] },
          accesorioBlocks: [...],
          coreBlock: {...},
          metadata: { totalExercises: 5, totalSeries: 16 }
        },
        // ... more days
      ],
      statistics: { totalExercises: 20, totalSeries: 64 }
    },
    // ... more weeks
  ],
  statistics: {
    totalWeeks: 6,
    totalDays: 24,
    totalExercises: 120,
    totalSeries: 386,
    totalVolume: 45230,
    averageSessionDuration: 52
  },
  validation: {
    valid: true,
    errors: [],
    warnings: [],
    checks: { periodization: {...}, frequency: {...} }
  }
}
```

### Day Object (Inside Week)
```javascript
{
  number: 1,
  type: "LEGS",
  phase: "accumulation",
  intensityPercent: 0.70,
  rpe: 7,
  principalBlock: {
    type: "principal",
    exercise: {
      id: "barbell_back_squat",
      nameEN: "Barbell Back Squat",
      primaryMuscles: ["quads", "glutes"]
    },
    sets: [
      {
        set: 1,
        reps: 8,
        loadKg: 70,
        percentOf1RM: 0.70,
        rpe: 7,
        rir: 3,
        restSeconds: 180,
        notes: "Warm-up final"
      },
      // ... more sets
    ],
    totalSeries: 4,
    totalVolume: 2800
  },
  accesorioBlocks: [
    // ... accessory exercises
  ],
  coreBlock: { /* core exercise */ },
  metadata: {
    totalExercises: 5,
    totalSeries: 16,
    estimatedDurationMin: 52
  }
}
```

## 🎯 Key Features

### ✅ Periodization
- **5 automatic phases**:
  1. Acumulación I (70% intensity, 7 RPE)
  2. Acumulación II (75% intensity, 8 RPE)  
  3. Intensificación (80% intensity, 8-9 RPE)
  4. **Deload MANDATORY** (60% intensity, 5-6 RPE)
  5. Consolidación (82% intensity, 8 RPE)

### ✅ Intelligent Exercise Selection
By day pattern (PULL, PUSH, LEGS, BACK, METABOLICO):
- Automatic **principal + accesorios + core** structure
- Level-appropriate exercise picks
- Injury contraindications checked
- Safe alternatives provided

### ✅ 1RM-Based Load Calculation
- Estoy multiple formulas (Epley, Brzycki, Lander)
- Intensity → Working weight conversion
- RPE → Load adjustment
- Realistic gym plate rounding (2.5kg increments)

### ✅ Volume Control
Level-specific series limits:
- **N1 (Principiante)**: 8-12 series/muscle
- **N2 (Inicial)**: 10-16 series
- **N3 (Intermedio)**: 12-20 series
- **N4 (Avanzado)**: 14-24 series

### ✅ Frequency Respect (CRITICAL)
- **3x/week**: LEGS, PUSH, PULL
- **4x/week**: LEGS, PUSH, PULL, METABOLICO
- **5x/week**: PUSH, PULL, LEGS, BACK, METABOLICO
- **6x/week**: LEGS×2, PUSH, PULL, BACK, METABOLICO

### ✅ NICROSS Limits (Hard Constraints)
- Max 8 exercises per day
- Max 22 series per day
- Max 65 minutes per session
- Automatic deload week 4

## 🧪 Testing

Run unit tests:

```javascript
import { runAllTests } from './engine/v2/tests.js'
await runAllTests()
```

Tests cover:
- ✅ Periodization correctness
- ✅ 1RM estimation accuracy
- ✅ Load calculations
- ✅ Volume validation
- ✅ RPE translations
- ✅ Exercise selection
- ✅ Day generation
- ✅ Week frequency respect
- ✅ End-to-end mesocycle

## 🔧 Configuration

### User Profile Fields
```javascript
{
  name: string,              // User name
  age: number,              // Age (for recovery estimation)
  weight: number,           // Body weight (kg)
  sex: 'M' | 'F',          // Sex (affects some calc)
  level: 'N1'|'N2'|'N3'|'N4', // Experience level
  objective: 'fuerza'|'hipertrofia'|'resistencia'|'definicion',
  frequency: 3|4|5|6,       // Training days per week
  weeks: 5|6,              // Mesocycle length
  equipment: array,         // Available equipment
  injuries: array          // Injury limitations
}
```

### Available Equipment
- 'barbell'
- 'dumbbell'
- 'machine'
- 'cable'
- 'resistance_band'
- 'bodyweight'

### Injury Contraindications
- 'shoulder' → avoids overhead exercises
- 'knee' → avoids heavy legs
- 'back' → avoids deadlifts, etc.

## 🐛 Troubleshooting

### "Invalid frequency specified"
Make sure frequency is 3, 4, 5, or 6.

### "No exercises available for pattern"
Check exercise database has exercises for selected pattern at user level.

### "Session exceeds 65 minutes"
Reduce weekly volume or increase frequency.

### "Too many series for level"
Volume validator will warn; reduce exercise count or series per exercise.

## 📈 Performance Notes

- **Small mesocycle** (N1, 3x/week, 5 weeks): ~50ms
- **Medium mesocycle** (N2-N3, 4-5x/week, 6 weeks): ~100-150ms
- **Large mesocycle** (N4, 6x/week, 6 weeks): ~200ms

## 🚀 Integration with UI

See [integration guide](../../INTEGRATION_V2.md)

## 📝 Changelog

### V2.0 (Current)
- Complete architecture refactor
- 5-layer modular design
- 1RM-based load calculation
- Intelligent exercise selection
- Frequency validation
- Volume control by level
- Professional JSON output
- Comprehensive testing

### V1.x (Legacy)
- Monolithic motorNICROSS.js
- Hardcoded loads
- Basic periodization
- Limited exercise database

## 📞 Support

Issues or questions? Check:
1. tests.js for usage examples
2. Individual engine documentation
3. Exercise database for available exercises

---

**NICROSS V2 | Professional Training Periodization Engine**
