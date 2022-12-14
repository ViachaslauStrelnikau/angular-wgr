import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {NsiEtsng} from "../model/nsi-etsng.model";
import {MatRadioChange} from "@angular/material/radio";
import {Column} from "../../table/model/column.model";

@Component({
  selector: 'app-nsi-etsng',
  templateUrl: './nsi-etsng.component.html',
  styleUrls: ['./nsi-etsng.component.css']
})
export class NsiEtsngComponent {
  selectedRecords: NsiEtsng[] = [];

  url = '/Nsi_etsng_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: "",flag:true}
  columns: Column[] = [
    {name: 'headerCode', dataIndex: 'code', width: 20},
    {name: 'headerName', dataIndex: 'name', width: 20}
  ];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiEtsngComponent>) {
    this.params={...this.params,query:data}
  }
  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    this.dialogRef.close(this.selectedRecords[0])
  }

  dblclick(rec: NsiEtsng) {
    this.dialogRef.close(rec)
  }

  rowsSelected(recordes: NsiEtsng[]) {
    this.selectedRecords = recordes;
  }
  onModeChange(event:MatRadioChange){
    this.params={...this.params,flag: event.value}
  }
}
