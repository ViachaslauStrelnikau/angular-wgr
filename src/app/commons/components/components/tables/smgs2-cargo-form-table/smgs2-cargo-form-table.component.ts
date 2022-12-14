import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Column} from "../../table/model/column.model";
import {CimSmgsGruz} from "../../../../../model/docs/cimsmgs-gruz.model";
import {Smgs2CargoG15Pipe} from "../../../../../pipes/pipes/smgs2-cargo-g15/smgs2-cargo-g15.pipe";

@Component({
  selector: 'app-cargo-form-table',
  templateUrl: './smgs2-cargo-form-table.component.html',
  styleUrls: ['./smgs2-cargo-form-table.component.css']
})
export class Smgs2CargoFormTableComponent implements OnInit {

  columns: Column[] = [
    {dataIndex: 'nzgr', width: 49, pipe: new Smgs2CargoG15Pipe()},
    {dataIndex: 'kypk', width: 16,columnCls:'text-align: center;font-weight:500;'},
    {dataIndex: 'upak', width: 16,columnCls:'text-align: center;font-weight:500;'},
    {dataIndex: 'massa', width: 15,columnCls:'text-align: center;font-weight:500;'}
  ];
  @Input()
  data:CimSmgsGruz[]=[];

  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
  }
}
