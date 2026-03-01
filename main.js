import BaseEjerciciosNICROSS from "./data/BaseEjerciciosNICROSS.json" with { type: "json" }

import { generarRutinaNICROSS } from "./engine/generarRutinaNICROSS.js"


const usuario = {

  nivel: "N2",

  objetivo: "hipertrofia"
}


const rutina = generarRutinaNICROSS(

  usuario,

  BaseEjerciciosNICROSS.ejercicios
)


console.log("RUTINA GENERADA:")
console.log(rutina)