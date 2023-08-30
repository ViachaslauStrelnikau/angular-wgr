import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Column} from "../../table/model/column.model";
import {CimSmgsPerevoz} from "../../../../../model/docs/cimSmgsPerevoz";

@Component({
  selector: 'app-perevoz-form-table',
  templateUrl: './perevoz-form-table.component.html',
  styleUrls: ['./perevoz-form-table.component.css']
})
export class PerevozFormTableComponent{
  columns: Column[] = [
    {dataIndex: 'namPer', width: 16,flex:3},
    {dataIndex: 'codePer', width: 16,flex:2},
    {dataIndex: 'stBeg', width: 25,flex:5},
    {dataIndex: 'stEnd', width: 25,flex:5},
    {dataIndex: 'codStBeg', width: 16,flex:2},
    {dataIndex: 'codStEnd', width: 16,flex:2}
  ];
  @Input()
  data:CimSmgsPerevoz[]=[];

  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }
}
