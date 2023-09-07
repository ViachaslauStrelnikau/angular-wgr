import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiFieldOpts} from "../model/nsi-field-opts.model";
import {Column} from "../../table/model/column.model";
import {Icons} from "../../../../icons";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-fields-opt',
  templateUrl: './nsi-fields-opt.component.html',
  styleUrls: ['./nsi-fields-opt.component.css']
})
export class NsiFieldsOptComponent extends NsiAbstractComponentComponent{
  url = '/Nsi_fieldsOpt_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: "", type: 9}
  readonly icons = Icons;

  columns: Column[] = [
    {name: 'headerCoedEdi', dataIndex: 'nsiFNn', width: 20,flex:1},
    {name: 'headerCustCode', dataIndex: 'nsiFNcas', width: 20,flex:1},
    {name: 'headerName1', dataIndex: 'nsiFDesc', width: 20,flex:1},
    {name: 'headerName2', dataIndex: 'nsiFDsc2', width: 20,flex:1},
    {name: 'headerName3', dataIndex: 'nsiFDsc3', width: 20,flex:1}
  ];
  selModel = new SelectionModel<NsiFieldOpts>(false, [], true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiFieldsOptComponent>) {
    super();
    this.params = {...this.params, query: data}
  }

  onSearch(searchString: string) {
    this.params = {...this.params, query: searchString}
  }

  select() {
    this.dialogRef.close(this.selModel.selected[0])
  }

  dblclick(rec: NsiFieldOpts) {
    this.dialogRef.close(rec)
  }
}

export function openNsiDieldOptSelectDialog(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiFieldsOptComponent, {
    width: '60%',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data ? data : ''
  });
  return dialogRef.afterClosed();
}
