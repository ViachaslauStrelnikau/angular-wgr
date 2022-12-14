import {Component, Inject} from '@angular/core';
import {NsiOtpr} from "../model/nsi-otpr.model";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiSta} from "../model/nsi-sta.model";
import {Column} from "../../table/model/column.model";

@Component({
  selector: 'app-nsi-sta',
  templateUrl: './nsi-sta.component.html',
  styleUrls: ['./nsi-sta.component.css']
})
export class NsiStaComponent{
  selectedRecords: NsiSta[] = [];
  url = '/Sta_list.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerStn', dataIndex: 'staName', width: 20},
    {name: 'headerStn1', dataIndex: 'staNameCh', width: 20},
    {name: 'headerStn2', dataIndex: 'staNameEn', width: 20},
    {name: 'headerCode', dataIndex: 'staNo', width: 20},
    {name: 'headerZhD', dataIndex: 'mnamerus', width: 20},
    {name: 'headerCodeAdm', dataIndex: 'managno', width: 20},
    {name: 'headerCountry', dataIndex: 'countryname', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiStaComponent>) {
    console.log(data);
    this.params={...this.params,query:data?data:''}
  }

  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(otpr: NsiOtpr) {
    this.dialogRef.close(otpr)
  }

  rowsSelected(otprs: NsiSta[]) {
    this.selectedRecords = otprs;
  }
}
