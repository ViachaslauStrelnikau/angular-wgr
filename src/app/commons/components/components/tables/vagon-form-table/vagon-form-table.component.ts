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
    {dataIndex: 'nvag', width: 126},
    {dataIndex: 'rod', width: 36},
    {dataIndex: 'klientName', width: 101},
    {dataIndex: 'vagOtm', width: 47},
    {dataIndex: 'grPod', width: 58},
    {dataIndex: 'kolOs', width: 47},
    {dataIndex: 'taraVag', width: 88},
    {dataIndex: 'cicternType', width:47}
  ];
  @Input()
  data:CimSmgsCarlist[]=[];

  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
  }
}
