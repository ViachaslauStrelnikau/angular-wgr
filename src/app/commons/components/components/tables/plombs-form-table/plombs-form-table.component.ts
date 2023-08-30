import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Column} from "../../table/model/column.model";
import {CimSmgsPlomb} from "../../../../../model/docs/cimsmgs-plomb.model";

@Component({
  selector: 'app-plombs-form-table',
  templateUrl: './plombs-form-table.component.html',
  styleUrls: ['./plombs-form-table.component.css']
})
export class PlombsFormTableComponent {
  columns: Column[] = [
    {dataIndex: 'znak', width: 57},
    {dataIndex: 'kpl', width: 186}
  ];
  @Input()
  data:CimSmgsPlomb[]=[];

  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }
}
