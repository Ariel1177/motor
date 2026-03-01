import { NIVELES } from "./Constantes.js"

export function clasificarNivel(perfil){

 if(perfil.experienciaMeses < 3)
 return NIVELES.N1

 if(perfil.experienciaMeses < 12)
 return NIVELES.N2

 if(perfil.experienciaMeses < 36)
 return NIVELES.N3

 return NIVELES.N4

}