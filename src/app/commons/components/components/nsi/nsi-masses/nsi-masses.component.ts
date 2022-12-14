import {Component, Inject} from '@angular/core';

import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiMass} from "../model/nsi-mass.model";
import {Column} from "../../table/model/column.model";

@Component({
  selector: 'app-nsi-masses',
  templateUrl: './nsi-masses.component.html',
  styleUrls: ['./nsi-masses.component.css']
})
export class NsiMassesComponent {
  selectedRecords: NsiMass[] = [];

  url = '/Nsi_mass_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerCode', dataIndex: 'massName', width: 20},
    {name: 'headerName', dataIndex: 'massNo', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiMassesComponent>) {
    this.params={...this.params,query:data}
  }
  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(otpr: NsiMass) {
    this.dialogRef.close(otpr)
  }

  rowsSelected(otprs: NsiMass[]) {
    this.selectedRecords = otprs;
  }
}
