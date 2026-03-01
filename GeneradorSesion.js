import { BLOQUES } from "./Constantes.js"

export function generarSesion(tipoDia, perfil){

 let sesion = []

 sesion.push({
  tipo: BLOQUES.ACTIVACION
 })

 if(tipoDia === "SUPERIOR" || tipoDia === "INFERIOR"){

  sesion.push({
   tipo: BLOQUES.FUERZA,
   foco: tipoDia
  })

  sesion.push({
   tipo: BLOQUES.COMPLEMENTARIO,
   foco: tipoDia
  })

  if(perfil.objetivo !== "fuerza"){
   sesion.push({
    tipo: BLOQUES.METABOLICO
   })
  }

 }

 if(tipoDia === "METABOLICO"){

  sesion.push({
   tipo: BLOQUES.METABOLICO
  })

 }

 if(tipoDia === "REGENERATIVO"){

  sesion.push({
   tipo: BLOQUES.REGENERATIVO
  })

 }

 sesion.push({
  tipo: BLOQUES.CORE
 })

 return sesion

}