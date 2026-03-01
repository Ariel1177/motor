import { generarPlanNICROSS } from "./GeneradorNICROSS.js"

const perfil = {

 sexo: "M",
 edad: 48,

 experienciaMeses: 24,

 frecuencia: 4,

 objetivo: "hipertrofia"

}

const plan = generarPlanNICROSS(perfil)

console.log(plan)