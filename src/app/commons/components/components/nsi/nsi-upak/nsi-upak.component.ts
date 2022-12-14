import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiUpak} from "../model/nsi-upak.model";
import {Column} from "../../table/model/column.model";

@Component({
  selector: 'app-nsi-upak',
  templateUrl: './nsi-upak.component.html',
  styleUrls: ['./nsi-upak.component.css']
})
export class NsiUpakComponent {
  selectedRecords: NsiUpak[] = [];
  url = '/Nsi_upak_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'kodOon', dataIndex: 'kodOon', width: 20},
    {name: 'nzypRu', dataIndex: 'nzypRu', width: 20},
    {name: 'nzypDe', dataIndex: 'nzypDe', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiUpakComponent>) {
    this.params={...this.params,query:data}
  }

  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(otpr: NsiUpak) {
    this.dialogRef.close(otpr)
  }

  rowsSelected(otprs: NsiUpak[]) {
    this.selectedRecords = otprs;
  }
}
