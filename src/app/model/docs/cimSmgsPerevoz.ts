export class CimSmgsPerevoz {
  admStBeg:string|undefined
  admStEnd:string|undefined
  codStBeg:string|undefined
  codStEnd:string|undefined
  codePer:string|undefined
  hid:number|undefined
  namPer:string|undefined
  sort:number|undefined
  stBeg:string|undefined
  stEnd:string|undefined
  select?:boolean

  constructor(sort: number | undefined) {
    this.sort = sort;
  }
}
