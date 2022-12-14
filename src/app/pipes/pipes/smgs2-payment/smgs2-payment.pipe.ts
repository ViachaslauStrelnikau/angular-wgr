import { Pipe, PipeTransform } from '@angular/core';
import {CimSmgsPlatel} from "../../../model/docs/cimsmgs-platel";

@Pipe({
  name: 'paymentSmgs2'
})
export class Smgs2PaymentPipe implements PipeTransform {

  transform(value: string, platel:CimSmgsPlatel): unknown {
    let res='';
    res+=platel.dorR?(platel.dorR+' '):'';
    res+=platel.platR?(platel.platR+' '):'';
    res+=platel.primR?(platel.primR+' '):'';
    res+=platel.kplat?('код: '+platel.kplat):'';
    res+=platel.kplat&&platel.kplat1?('/'):'';
    res+=platel.kplat1?(platel.kplat1):'';
    res+=platel.kplat3&&(platel.kplat||platel.kplat1)?('/'):'';
    res+=platel.kplat3?(platel.kplat3+' '):'';
    res+=platel.prim?(platel.prim+' '):'';
    res+=platel.nDog?(platel.nDog+' '):'';
    res+=platel.datDog?(platel.datDog):'';
    return res;
  }

}
