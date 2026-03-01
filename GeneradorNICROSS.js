import { clasificarNivel } from "./ClasificadorNivel.js"
import { generarSemana } from "./GeneradorSemana.js"
import { generarSesion } from "./GeneradorSesion.js"
import { calcularFatiga } from "./ControlFatiga.js"

export function generarPlanNICROSS(perfil){

 perfil.nivel = clasificarNivel(perfil)

 const estructuraSemana = generarSemana(perfil)

 let plan = []

 let fatigaTotal = 0

 for(let tipoDia of estructuraSemana){

  if(tipoDia === "DESCANSO"){

   plan.push({
    tipo: "DESCANSO"
   })

   continue

  }

  const sesion = generarSesion(tipoDia, perfil)

  const fatiga = calcularFatiga(sesion)

  fatigaTotal += fatiga

  plan.push({

   tipo: tipoDia,
   bloques: sesion,
   fatiga

  })

 }

 return {

  perfil,
  plan,
  fatigaTotal

 }

}