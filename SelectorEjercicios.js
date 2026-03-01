export function seleccionarEjercicios(bloque, ejercicios, perfil){

 return ejercicios.filter(ej => {

  if(ej.tipoBloque !== bloque.tipo)
  return false

  if(ej.nivelMinimo > perfil.nivel)
  return false

  return true

 }).slice(0, 3)

}