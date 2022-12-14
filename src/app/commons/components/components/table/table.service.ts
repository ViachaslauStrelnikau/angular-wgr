import { Injectable } from '@angular/core';
import {TableComponent} from "./table.component";

@Injectable()
export class TableService {

  table:TableComponent|undefined;

  constructor() { }
  refresh(){
    if(this.table)
      this.table.dataSource.load();
  }
}
