# 🏋️ PlanificadorNICROS - Sistema de Generación Inteligente

## Status: ✅ FASE 3 COMPLETADO Y FUNCIONAL

Sistema inteligente de generación de rutinas de entrenamiento basado en la filosofía NICROSS (4 niveles clasificados por experiencia).

---

## 🚀 EMPIEZA EN 5 MINUTOS

### Opción 1: Navegador (Recomendado)
1. Abre **index.html** en tu navegador
2. Llena el formulario con tus datos
3. Click en "Generar mi Rutina"
4. **¡Listo!** Tu rutina personalizada está lista

### Opción 2: Node.js / Terminal
```bash
cd C:\Users\ariel\Proyectos\PlanificadorNicros
node main.js
```

---

## 📚 DOCUMENTACIÓN DISPONIBLE

| Documento | Duración | Para |
|-----------|----------|------|
| 📚 **QUICK_START.js** | 5 min | Empezar ahora |
| 🎯 **RESUMEN_EJECUTIVO** | 10 min | Entender qué cambió |
| 🔧 **FASE_3_DETALLE.js** | 20 min | Developers (técnico) |
| 📋 **CAMBIOS_FASE_3.js** | 15 min | Code review |
| 📍 **MAPA_DEL_PROYECTO.js** | 15 min | Estructura del proyecto |
| ✅ **VALIDACION_FASE_3.js** | 30 min | Verificar que todo funciona |
| 📖 **GUIA_RAPIDA.js** | 10 min | Usuarios finales |

👉 **Lee primero: INDICE_DOCUMENTACION.js** (te guía según tu necesidad)

---

## ¿QUÉ HACE EL SISTEMA?

✅ **Clasifica automáticamente** tu nivel (N1-N4) basado en experiencia  
✅ **Filtra ejercicios** por seguridad (lesiones, embarazo)  
✅ **Selecciona inteligentemente** el mejor ejercicio principal  
✅ **Estructura científicamente** tu sesión (activacion → principal → complementario → core)  
✅ **Respeta límites NICROSS** (8 ejercicios, 22 series, 60-65 min)  
✅ **Muestra detalles técnicos** (series, reps, intensidad, tempo, descanso)  
✅ **Genera avisos** si algo no es óptimo  

---

## 📊 EJEMPLO DE SALIDA

```
RESUMEN
├─ Ejercicios: 4 / 8 (máximo)
├─ Series: 14 / 22 (máximo)
├─ Duración: 62 min (óptimo 60-65)
└─ ✓ VALIDACIÓN: TODO CONFORME

BLOQUE ACTIVACIÓN (10 min)
└─ Preparación técnica

BLOQUE PRINCIPAL - FUERZA
├─ Press de Banca: 4x8-10 @ 80%
├─ Tempo: 2-1-2 | Descanso: 150 seg
└─ Demanda SNC: ████████░ (8/10)

BLOQUE COMPLEMENTARIO (12 min)
├─ Remo Polea: 3x8-12 @ 70%
└─ Leg Press: 3x10-15 @ 70%

BLOQUE CORE (8 min)
└─ Plancha: 2x40 seg
```

---

## 🏗️ ARQUITECTURA

```
index.html (UI)
    ↓
engine/generarRutinasNICROSS.js (wrapper)
    ↓
engine/motorNICROSS.js (🔥 CORAZÓN - 385 líneas)
    ↓
[models/nivelesNICROSS.js] + [config/configNICROSS.js]
    ↓
data/BaseEjerciciosNICROSS.json (ejercicios)
```

**Archivos críticos:**
- `engine/motorNICROSS.js` - Motor inteligente (7 funciones)
- `models/nivelesNICROSS.js` - Definición de niveles N1-N4
- `config/configNICROSS.js` - Reglas y límites NICROSS
- `data/BaseEjerciciosNICROSS.json` - Base de ejercicios (7 enriquecidos)
- `index.html` - Interfaz de usuario

---

## 🎯 NIVELES NICROSS

| Nivel | Experiencia | Límites | Métodos |
|-------|-------------|---------|---------|
| **N1** | 0-6 meses | 4-5 ej, ~12 series, 50-55 min | Básicos |
| **N2** | 6-12 meses | 5-6 ej, ~14-16 series, 55-60 min | Progresivos |
| **N3** | 12-36 meses | 6-7 ej, ~18-20 series, 60-65 min | Avanzados |
| **N4** | 36+ meses | 8 ej, 22 series, 65 min | Máximos |

---

## 🔧 TÉCNICO

**Tecnología:** Vanilla JavaScript ES6 (sin frameworks)  
**Compatibilidad:** Navegadores modernos (2020+)  
**Integración:** Node.js compatible  
**Extensibilidad:** Modular, fácil de expandir  

---

## 📋 LO QUE CAMBIÓ EN FASE 3

✅ Motor inteligente implementado (7 funciones)  
✅ Clasificación automática N1-N4  
✅ Filtrado de seguridad (lesiones, embarazo)  
✅ 7 ejercicios enriquecidos con parámetros NICROSS  
✅ UI completamente rediseñado y profesional  
✅ Validación de límites innegociables  
✅ Detalles técnicos en cada ejercicio  

**Código nuevo:** ~1000+ líneas  
**Archivos creados:** 4 nuevos  
**Archivos refactorizados:** 3 modificados  

---

## ⚙️ PROXIMAS FASES

| Fase | Descripción | Duración |
|------|-------------|----------|
| **4** | Activaciones específicas por patrón/nivel | 2-3 h |
| **5** | Mesociclos (progresión 4 semanas) | 3-4 h |
| **6** | Control de fatiga automático | 2-3 h |

---

## 🧪 VERIFICAR QUE TODO FUNCIONA

```
1. Abre index.html
2. Llena: nombre, 12 meses experiencia, objetivo "hipertrofia"
3. Click "Generar Rutina"
4. Debes ver: resumen + 4 bloques + validación en verde ✓
```

**Ver VALIDACION_FASE_3.js para checklist completo**

---

## 🚨 TROUBLESHOOTING

| Problema | Solución |
|----------|----------|
| "No funciona" | Abre F12 (consola), verifica errores |
| "Error JSON" | Verifica que sea `with` no `assert` |
| "No genera rutina" | Espera 2 segundos, revisa consola |
| "Rutina muy fácil/difícil" | Cambia experiencia → cambia nivel |

---

## 📞 CONTACTO / SOPORTE

- Revisa **INDICE_DOCUMENTACION.js** para encontrar el documento que necesitas
- Cada documento tiene ejemplos y casos de uso
- Ver **VALIDACION_FASE_3.js** para pruebas

---

## 📄 LICENCIA

Uso educacional y comercial permitido.  
Basado en filosofía NICROSS de entrenamiento.

---

## 🎓 CRÉDITOS

**Sistema NICROSS:**  
Clasificación inteligente por experiencia (N1-N4)  
Estructura científica de bloques  
Límites innegociables validados  

---

**¿DÓNDE EMPEZAR?** → Lee **QUICK_START.js** (5 min)
