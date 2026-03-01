export function calcularFatiga(sesion){

 let fatiga = 0

 for(let bloque of sesion){

  if(bloque.tipo === "FUERZA")
  fatiga += 3

  if(bloque.tipo === "METABOLICO")
  fatiga += 2

 }

 return fatiga

}