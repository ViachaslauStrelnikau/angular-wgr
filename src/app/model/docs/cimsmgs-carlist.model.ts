import {CimSmgsKonlist} from "./cimsgs-konlist.model";
import {CimSmgsPlomb} from "./cimsmgs-plomb.model";
import {CimSmgsGruz} from "./cimsmgs-gruz.model";
import {CimSmgsDocs} from "./cimsmgs-docs";

export class CimSmgsCarlist {
  nvag:string|undefined
  vagOtm:string|undefined
  klientName:string|undefined
  klientName2:string|undefined
  rod:string|undefined
  grPod:number|undefined
  taraVag:number|undefined
  taraVagPr:number|undefined
  cicternType:string|undefined
  kolOs:number|undefined

  cimSmgsKonLists:CimSmgsKonlist[]=[]
  cimSmgsGruzs:CimSmgsGruz[]=[]
  cimSmgsPlombs:CimSmgsPlomb[]=[]
  // 24. СМГС2 Документы, приложенные отправителем
  cimSmgsDocses9:CimSmgsDocs[]=[]
  select?:boolean

  hid:number|undefined
  sort:number|undefined
}
