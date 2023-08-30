import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Column} from "../../table/model/column.model";
import {CimSmgsPlatel} from "../../../../../model/docs/cimsmgs-platel";
import {Smgs2PaymentPipe} from "../../../../../pipes/pipes/smgs2-payment/smgs2-payment.pipe";
@Component({
  selector: 'app-smgs2-payment-form-table',
  templateUrl: './smgs2-payment-form-table.component.html',
  styleUrls: ['./smgs2-payment-form-table.component.css']
})
export class Smgs2PaymentFormTableComponent {
  columns: Column[] = [
    {dataIndex: 'codDir', width: 49,flex:1, pipe: new Smgs2PaymentPipe()}
  ];
  @Input()
  data: CimSmgsPlatel[] = [];

  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  constructor() {
  }
}
