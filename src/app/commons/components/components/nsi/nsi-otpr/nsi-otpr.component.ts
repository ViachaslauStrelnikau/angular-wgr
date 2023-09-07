import {Component, Inject} from '@angular/core';
import {NsiOtpr} from "../model/nsi-otpr.model";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-otpr',
  templateUrl: './nsi-otpr.component.html',
  styleUrls: ['./nsi-otpr.component.css']
})
export class NsiOtprComponent extends NsiAbstractComponentComponent{
  url = '/NsiSmgsG1_list.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerOtprName', dataIndex: 'g1', width: 100},
    {name: 'headerOtprName1', dataIndex: 'g1r', width: 100},
    {name: 'headerCountryCode', dataIndex: 'g_1_5k', width: 100},
    {name: 'headerOtprStrCode', dataIndex: 'g15_1', width: 80},
    {name: 'headerOtprEmail', dataIndex: 'g11', width: 80},
    {name: 'headerOtprPhone', dataIndex: 'g12', width: 80},
    {name: 'headerOtprFax', dataIndex: 'g13', width: 80},
    {name: 'headerOtprStr', dataIndex: 'g16_1', width: 80},
    {name: 'headerOtprStr1', dataIndex: 'g16r', width: 80},
    {name: 'headerOtprZip', dataIndex: 'g17_1', width: 80},
    {name: 'headerOtprCity', dataIndex: 'g18_1', width: 80},
    {name: 'headerOtprCity1', dataIndex: 'g18r_1', width: 80},
    {name: 'headerOtprAdress', dataIndex: 'g19_1', width: 80},
    {name: 'headerOtprAdress1', dataIndex: 'g19r', width: 80},
    {name: 'headerOtprVat', dataIndex: 'g110', width: 80},
    {name: 'headerOtprSendCode', dataIndex: 'g2', width: 80},
    {name: 'headerOtprClCode', dataIndex: 'g3', width: 80},
    {name: 'headerDopInfo', dataIndex: 'dop_info', width: 80},
    {name: 'headerINN', dataIndex: 'g_2inn', width: 80}
  ];
  selModel = new SelectionModel<NsiOtpr>(false, [], true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiOtprComponent>) {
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

  dblclick(otpr: NsiOtpr) {
    this.dialogRef.close(otpr)
  }
}

export function openNsiOtprSelectDialof(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiOtprComponent, {
    width: '90%',
    height: '80%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data ? data : ''
  });
  return dialogRef.afterClosed();
}
