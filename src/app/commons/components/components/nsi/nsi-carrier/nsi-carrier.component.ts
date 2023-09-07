import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiCarrier} from "../model/nsi-carrier.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-carrier',
  templateUrl: './nsi-carrier.component.html',
  styleUrls: ['./nsi-carrier.component.css']
})
export class NsiCarrierComponent extends NsiAbstractComponentComponent{
  url = '/Carrier_list.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerSt', dataIndex: 'countryNo', width: 20, flex:1},
    {name: 'headerCar', dataIndex: 'carrNo', width: 20, flex:1},
    {name: 'headerCarShort', dataIndex: 'carrNameShort', width: 20, flex:1},
    {name: 'headerCarName', dataIndex: 'carrName', width: 20, flex:1}
  ];
  selModel= new SelectionModel<NsiCarrier>(false,[],true);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiCarrier>) {
    super();
    this.params={...this.params,query:data}
  }
  onSearch(searchString:string){
    this.params={...this.params,query:searchString}
  }

  select() {
    if(this.selModel.selected.length>0)
      this.dialogRef.close(this.selModel.selected[0])
  }

  dblclick(rec: NsiCarrier) {
    this.dialogRef.close(rec)
  }
}

export function openNsiCarrierSelectDialog(dialog:MatDialog, data:string){
  let dialogRef = dialog.open(NsiCarrierComponent, {
    width: '720px',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data
  });
  return dialogRef.afterClosed();
}
