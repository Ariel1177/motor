export function generarSemana(perfil){

 const dias = perfil.frecuencia

 if(dias <= 3)
 return ["FULL","DESCANSO","FULL","DESCANSO","FULL"]

 if(dias <= 5)
 return ["SUPERIOR","INFERIOR","DESCANSO","SUPERIOR","INFERIOR"]

 return [
  "SUPERIOR",
  "INFERIOR",
  "METABOLICO",
  "SUPERIOR",
  "INFERIOR",
  "REGENERATIVO"
 ]

}