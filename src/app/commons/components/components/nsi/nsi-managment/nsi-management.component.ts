import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiManagement} from "../model/nsi-management.model";
import {Column} from "../../table/model/column.model";

@Component({
  selector: 'app-nsi-managment',
  templateUrl: './nsi-managment.component.html',
  styleUrls: ['./nsi-managment.component.css']
})
export class NsiManagementComponent {
  selectedRecords: NsiManagement[] = [];

  url = '/Nsi_management_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerCode', dataIndex: 'managNo', width: 20},
    {name: 'headerZhD', dataIndex: 'mnamerus', width: 20},
    {name: 'headerZhD', dataIndex: 'mnamelat', width: 20},
    {name: 'headerCountry', dataIndex: 'countryname', width: 20},
    {name: 'managName', dataIndex: 'managName', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiManagementComponent>) {
    this.params={...this.params,query:data}
  }
  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(rec: NsiManagement) {
    this.dialogRef.close(rec)
  }

  rowsSelected(recordes: NsiManagement[]) {
    this.selectedRecords = recordes;
  }
}
