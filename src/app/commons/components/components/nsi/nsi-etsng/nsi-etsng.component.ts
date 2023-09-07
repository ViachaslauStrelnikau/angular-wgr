import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiEtsng} from "../model/nsi-etsng.model";
import {MatRadioChange} from "@angular/material/radio";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-etsng',
  templateUrl: './nsi-etsng.component.html',
  styleUrls: ['./nsi-etsng.component.css']
})
export class NsiEtsngComponent extends NsiAbstractComponentComponent{
  url = '/Nsi_etsng_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: "", flag: true}
  columns: Column[] = [
    {name: 'headerCodeEtsng', dataIndex: 'code', width: 20, flex: 1},
    {name: 'headerName', dataIndex: 'name', width: 20, flex: 2}
  ];
  selModel = new SelectionModel<NsiEtsng>(false, [], true);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiEtsngComponent>) {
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

  dblclick(rec: NsiEtsng) {
    this.dialogRef.close(rec)
  }

  onModeChange(event: MatRadioChange) {
    this.params = {...this.params, flag: event.value}
  }
}

export function openNsiEtsngSelectDialog(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiEtsngComponent, {
    width: '600px',
    height: '90%',
    panelClass: 'modal-panel',
    disableClose: true,
    data: data ? data : ''
  });
  return dialogRef.afterClosed()
}
