import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiPlatel} from "../model/nsi-platel.model";
import {Column} from "../../table/model/column.model";

@Component({
  selector: 'app-nsi-platel',
  templateUrl: './nsi-platel.component.html',
  styleUrls: ['./nsi-platel.component.css']
})
export class NsiPlatelComponent {
  selectedRecords: NsiPlatel[] = [];

  url = '/NsiPlatel_list.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerCodeAdm', dataIndex: 'dorR', width: 20},
    {name: 'headerName', dataIndex: 'plat', width: 20},
    {name: 'headerName', dataIndex: 'platR', width: 20},
    {name: 'headerPayerMeth', dataIndex: 'primR', width: 20},
    {name: 'headerPayerCode', dataIndex: 'kplat', width: 20},
    {name: 'headerPayerCode', dataIndex: 'kplat1', width: 20},
    {name: 'headerPayerCode', dataIndex: 'kplat2', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiPlatelComponent>) {
    this.params={...this.params,query:data}
  }
  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(rec: NsiPlatel) {
    this.dialogRef.close(rec)
  }

  rowsSelected(recordes: NsiPlatel[]) {
    this.selectedRecords = recordes;
  }
}
