import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiPlatel} from "../model/nsi-platel.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-platel',
  templateUrl: './nsi-platel.component.html',
  styleUrls: ['./nsi-platel.component.css']
})
export class NsiPlatelComponent extends NsiAbstractComponentComponent{
  url = '/NsiPlatel_list.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerCodeAdm', dataIndex: 'dorR', width: 20,flex:1},
    {name: 'headerName', dataIndex: 'plat', width: 20,flex:1},
    {name: 'headerName', dataIndex: 'platR', width: 20,flex:1},
    {name: 'headerPayerMeth', dataIndex: 'primR', width: 20,flex:1},
    {name: 'headerPayerCode', dataIndex: 'kplat', width: 20,flex:1},
    {name: 'headerPayerCode1', dataIndex: 'kplat1', width: 20,flex:1},
    {name: 'headerPayerCode2', dataIndex: 'kplat2', width: 20,flex:1}
  ];
  selModel = new SelectionModel<NsiPlatel>(false, [], true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiPlatelComponent>) {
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

  dblclick(rec: NsiPlatel) {
    this.dialogRef.close(rec)
  }
}

export function openNsiPlatelSelectDialog(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiPlatelComponent, {
    width: '70%',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data?data:''
  });
  return dialogRef.afterClosed();
}
