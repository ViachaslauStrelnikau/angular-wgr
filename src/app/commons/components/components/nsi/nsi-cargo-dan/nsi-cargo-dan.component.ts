import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiCargoDan} from "../model/nsi-cargo-dan.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-cargo-dan',
  templateUrl: './nsi-cargo-dan.component.html',
  styleUrls: ['./nsi-cargo-dan.component.css']
})
export class NsiCargoDanComponent extends NsiAbstractComponentComponent{
  selectedRecords: NsiCargoDan[] = [];

  url = '/Nsi_cargoDanV_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerUnNumber', dataIndex: 'numOon', width: 20,flex:1},
    {name: 'headerName', dataIndex: 'carDName', width: 20,flex:2},
    {name: 'headerNameDe', dataIndex: 'carDNameDe', width: 20,flex:2},
    {name: 'headerDanCode', dataIndex: 'codDanger', width: 20,flex:1},
    {name: 'headerDanClas', dataIndex: 'clazz', width: 20,flex:1},
    {name: 'headerDanSign', dataIndex: 'dangSign', width: 20,flex:1},
    {name: 'headerGrUpak', dataIndex: 'groupPack', width: 20,flex:1},
    {name: 'headerEmergenCard', dataIndex: 'emergenCard', width: 20,flex:1},
    {name: 'headerStamps', dataIndex: 'stamps', width: 20,flex:1}
  ];
  selModel = new SelectionModel<NsiCargoDan>(false, [], true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiCargoDanComponent>) {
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

  dblclick(rec: NsiCargoDan) {
    this.dialogRef.close(rec)
  }
}

export function openNsiCargoDanSelectDialog(dialog: MatDialog, data: string | undefined) {

  let dialogRef = dialog.open(NsiCargoDanComponent, {
    width: '80%',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data ? data : ''
  });
  return dialogRef.afterClosed();
}
