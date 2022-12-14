export class CimSmgsPlatel {
  hid:number|undefined
  sort:number|undefined
  codDir:string|undefined
  dorR:string|undefined
  codPer:string|undefined
  namePer:string|undefined
  platR:string|undefined
  primR:string|undefined
  kplat:string|undefined
  kplat1:string|undefined
  kplat3:string|undefined
  prim:string|undefined
  nDog:string|undefined
  datDog:string|undefined
  select?:boolean

  constructor(sort: number | undefined) {
    this.sort = sort;
  }
}
