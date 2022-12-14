import { Pipe, PipeTransform } from '@angular/core';
import {CimSmgsGruz} from "../../../model/docs/cimsmgs-gruz.model";

@Pipe({
  name: 'smgs2CargoG15'
})
export class Smgs2CargoG15Pipe implements PipeTransform {

  transform(value: string,gryz:CimSmgsGruz): unknown {
    let res='';
    if(gryz.kgvn)
      res+='ГНГ- ' +gryz.kgvn;

    if(gryz.ekgvn) {
      res+=res.length>0?' ':'';
      res += 'ЕТ СНГ- '+gryz.ekgvn;
    }

    if(gryz.nzgr||gryz.nzgrEu){
      res+='<br>';
    }
    if(gryz.nzgr){
      res+=gryz['nzgr']+' ';
    }
    if(gryz.nzgrEu){
      res+=gryz.nzgrEu;
    }
    return res;
  }

}
