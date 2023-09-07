import {Component, Inject} from '@angular/core';
import {NsiOtpr} from "../model/nsi-otpr.model";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiSta} from "../model/nsi-sta.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-sta',
  templateUrl: './nsi-sta.component.html',
  styleUrls: ['./nsi-sta.component.css']
})
export class NsiStaComponent extends NsiAbstractComponentComponent{
  url = '/Sta_list.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerStn', dataIndex: 'staName', width: 20, flex:1},
    {name: 'headerStn1', dataIndex: 'staNameCh', width: 20, flex:1},
    {name: 'headerStn2', dataIndex: 'staNameEn', width: 20, flex:1},
    {name: 'headerCode', dataIndex: 'staNo', width: 20, flex:1},
    {name: 'headerZhD', dataIndex: 'mnamerus', width: 20, flex:1},
    {name: 'headerCodeAdm', dataIndex: 'managno', width: 20, flex:1},
    {name: 'headerCountry', dataIndex: 'countryname', width: 20, flex:1}
  ];
  selModel = new SelectionModel<NsiSta>(false, [], true);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiStaComponent>) {
    super();
    console.log(data);
    this.params = {...this.params, query: data ? data : ''}
  }

  onSearch(searchString: string) {
    this.params = {...this.params, query: searchString}
  }

  select() {
    if (this.selModel.selected.length > 0)
      this.dialogRef.close(this.selModel.selected[0])
  }

  dblclick(otpr: NsiOtpr) {
    this.dialogRef.close(otpr)
  }
}

export function openNsiStaSelectDialog(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiStaComponent, {
    width: '90%',
    height: '80%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data ? data : ''
  });
  return dialogRef.afterClosed();
}
