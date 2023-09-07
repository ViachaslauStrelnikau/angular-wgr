import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiManagement} from "../model/nsi-management.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-managment',
  templateUrl: './nsi-managment.component.html',
  styleUrls: ['./nsi-managment.component.css']
})
export class NsiManagementComponent extends NsiAbstractComponentComponent{
  url = '/Nsi_management_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerCode', dataIndex: 'managNo', width: 20, flex:1},
    {name: 'headerZhD', dataIndex: 'mnamerus', width: 20, flex:1},
    {name: 'headerZhD', dataIndex: 'mnamelat', width: 20, flex:1},
    {name: 'headerCountry', dataIndex: 'countryname', width: 20, flex:1},
    {name: 'headerManagName', dataIndex: 'managName', width: 20, flex:1}
  ];
  selModel = new SelectionModel<NsiManagement>(false, [], true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiManagementComponent>) {
    super();
    this.params = {...this.params, query: data}
  }

  onSearch(searchString: string) {
    this.params = {...this.params, query: searchString}
  }

  select() {
    if (this.selModel.selected.length > 0)
      this.dialogRef.close(this.selModel.selected[0])
  }

  dblclick(rec: NsiManagement) {
    this.dialogRef.close(rec)
  }
}
export function openNsiManagmentSelectDialog(dialog:MatDialog, data:string|undefined ){
  let       dialogRef = dialog.open(NsiManagementComponent, {
    width: '720px',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data?data:''
  });
  return dialogRef.afterClosed();
}
