import {CimSmgsGruz} from "./cimsmgs-gruz.model";
import {CimSmgsPlomb} from "./cimsmgs-plomb.model";
import {CimSmgsDocs} from "./cimsmgs-docs";

export class CimSmgsKonlist {
  notes:string|undefined
  utiN:string|undefined
  sizeFoot:number|undefined
  taraKont:number|undefined
  sizeMm:number|undefined
  grpod:number|undefined
  utiType:string|undefined
  cimSmgsGruzs:CimSmgsGruz[]=[]
  cimSmgsPlombs:CimSmgsPlomb[]=[]
  // 24. СМГС2 Документы, приложенные отправителем
  cimSmgsDocses9:CimSmgsDocs[]=[]
  select?:boolean

  hid:number|undefined
  sort:number|undefined
}
