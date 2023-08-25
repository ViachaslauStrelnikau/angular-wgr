import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Column} from "../../table/model/column.model";
import {CimSmgsCarlist} from "../../../../../model/docs/cimsmgs-carlist.model";

@Component({
  selector: 'app-vagon-form-table',
  templateUrl: './vagon-form-table.component.html',
  styleUrls: ['./vagon-form-table.component.css']
})
export class VagonFormTableComponent implements OnInit {
  columns: Column[] = [
    {dataIndex: 'nvag', width: 49},
    {dataIndex: 'rod', width: 18},
    {dataIndex: 'klientName', width: 18},
    {dataIndex: 'vagOtm', width: 15},
    {dataIndex: 'grPod', width: 19},
    {dataIndex: 'kolOs', width: 15},
    {dataIndex: 'taraVag', width: 28},
    {dataIndex: 'cicternType', width:18}
  ];
  @Input()
  data:CimSmgsCarlist[]=[];

  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
  }
}
