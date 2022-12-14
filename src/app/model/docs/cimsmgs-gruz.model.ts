import {CimSmgsDanGruz} from "./cimsmgs-dangruz.model";

export class CimSmgsGruz {
  hid:number|undefined
  sort:number|undefined
  kgvn:string|undefined
  nzgr:string|undefined
  nzgrEu:string|undefined
  ekgvn:string|undefined
  enzgr:string|undefined
  upakForeign:string|undefined
  upak:string|undefined
  kypk:string|undefined
  massa:number|undefined
  places:number|undefined
  placest:string|undefined
  ohr:boolean|undefined
  cimSmgsDanGruzs:CimSmgsDanGruz[]=[]

  select?:boolean
}
