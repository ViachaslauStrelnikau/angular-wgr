import {CimSmgsPerevoz} from "./cimSmgsPerevoz";
import {CimSmgsDocs} from "./cimsmgs-docs";
import {Route} from "./route.model";
import {PackDoc} from "./packDoc.model";
import {CimSmgsPlatel} from "./cimsmgs-platel";
import {CimSmgsCarlist} from "./cimsmgs-carlist.model";

export class CimSmgs {
  hid:number|undefined
  route:Route|undefined
  packDoc:PackDoc|undefined
  g1r:string|undefined
  g_2inn:string|undefined
  g15_1:string|undefined
  g16r:string|undefined
  g18r_1:string|undefined
  g17_1:string|undefined
  g1_dop_info:string|undefined
  g4r:string|undefined
  g49r:string|undefined
  g48r:string|undefined
  g46r:string|undefined
  g47_1:string|undefined
  g5:string|undefined
  g_5inn:string|undefined
  g4_dop_info:string|undefined
  g19r:string|undefined
  g2_:string|undefined
  g14:string|undefined
  g5_:string|undefined
  g12:string|undefined
  g121:string|undefined
  g101r:string|undefined
  g102r:string|undefined
  g2017:string|undefined
  g162r:string|undefined
  g163r:string|undefined
  g171:string|undefined
  g17:string|undefined
  g16_dop_info:string|undefined
  zayav_otpr:string|undefined
  g24T:number|undefined
  g24B:number|undefined
  g2012:string|undefined
  g11_prim:string|undefined
  g22:string="1"
  gs_48:string|undefined
  g15r:string|undefined
  g281:string|undefined
  g26:string|undefined
  g694:string|undefined
  kind:number|undefined
  sort:number|undefined
  perevozchik:string|undefined
  npoezd:string|undefined
  g1c:number|undefined
  g4c:number|undefined
  g7c:number|undefined
  g9c:number|undefined
  g15c:number|undefined
  g19c:number|undefined
  g25:number|undefined
  type:number|undefined
  docType1:number|undefined
  cimSmgsPerevoz:CimSmgsPerevoz[]=[]
  //6. Пограничные станции переходов
  cimSmgsDocses13:CimSmgsDocs[]=[]
  cimSmgsPlatels:CimSmgsPlatel[]=[]
  cimSmgsCarLists:CimSmgsCarlist[]=[]

  /**
   * Инициализирует СМНС2 накладную
   * @param route HID маршрута
   * @param isCont явлляется линакладная контейнерной
   */
  initSmgs2(route:number, isCont:boolean){
    this.type = 12;
    this.docType1 = 7;
    this.g25 === 2;
    this.route= new Route();
    this.route.hid=route;
    if(isCont){
      this.g25 === 2;
    }
  }
}
