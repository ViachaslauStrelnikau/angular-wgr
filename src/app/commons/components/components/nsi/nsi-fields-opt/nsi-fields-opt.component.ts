import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiFieldOpts} from "../model/nsi-field-opts.model";
import {Column} from "../../table/model/column.model";
import {Icons} from "../../../../icons";

@Component({
  selector: 'app-nsi-fields-opt',
  templateUrl: './nsi-fields-opt.component.html',
  styleUrls: ['./nsi-fields-opt.component.css']
})
export class NsiFieldsOptComponent {

  selectedRecords: NsiFieldOpts[] = [];

  url = '/Nsi_fieldsOpt_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: "",type:9}
  readonly icons=Icons;

  columns: Column[] = [
    {name: 'headerCoedEdi', dataIndex: 'nsiFNn', width: 20},
    {name: 'headerCustCode', dataIndex: 'nsiFNcas', width: 20},
    {name: 'headerName1', dataIndex: 'nsiFDesc', width: 20},
    {name: 'headerName2', dataIndex: 'nsiFDsc2', width: 20},
    {name: 'headerName3', dataIndex: 'nsiFDsc3', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiFieldsOptComponent>) {
    this.params = {...this.params, query: data}
  }

  onSearch(searchString: string) {
    this.params = {...this.params, query: searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(rec: NsiFieldOpts) {
    this.dialogRef.close(rec)
  }

  rowsSelected(recordes: NsiFieldOpts[]) {
    this.selectedRecords = recordes;
  }

}
