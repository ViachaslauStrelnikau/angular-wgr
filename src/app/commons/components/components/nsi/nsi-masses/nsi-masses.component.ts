import {Component, Inject} from '@angular/core';

import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiMass} from "../model/nsi-mass.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-masses',
  templateUrl: './nsi-masses.component.html',
  styleUrls: ['./nsi-masses.component.css']
})
export class NsiMassesComponent extends  NsiAbstractComponentComponent{
  url = '/Nsi_mass_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerCode', dataIndex: 'massName', width: 20, flex: 1},
    {name: 'headerName', dataIndex: 'massNo', width: 20, flex: 1}
  ];
  selModel = new SelectionModel<NsiMass>(false, [], true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiMassesComponent>) {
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

  dblclick(otpr: NsiMass) {
    this.dialogRef.close(otpr)
  }
}

export function openNsiMassesSelectDialog(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiMassesComponent, {
    width: '800px',
    height: '80%',
    panelClass: 'modal-panel',
    disableClose: true,
    data: data
  });
  return dialogRef.afterClosed();
}
