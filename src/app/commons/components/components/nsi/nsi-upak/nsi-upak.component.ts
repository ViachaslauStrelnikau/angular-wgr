import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiUpak} from "../model/nsi-upak.model";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-upak',
  templateUrl: './nsi-upak.component.html',
  styleUrls: ['./nsi-upak.component.css']
})
export class NsiUpakComponent extends NsiAbstractComponentComponent{
  url = '/Nsi_upak_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  columns: Column[] = [
    {name: 'headerUnNumber', dataIndex: 'kodOon', width: 20,flex:1},
    {name: 'headerName', dataIndex: 'nzypRu', width: 20,flex:1},
    {name: 'headerNameDe', dataIndex: 'nzypDe', width: 20,flex:1}
  ];
  selModel= new SelectionModel<NsiUpak>(false,[],true)

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,  private dialogRef: MatDialogRef<NsiUpakComponent>) {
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

  dblclick(otpr: NsiUpak) {
    this.dialogRef.close(otpr)
  }
}

export function openNsiUpakSelectDialog(dialog:MatDialog, data:string|undefined){
  let dialogRef = dialog.open(NsiUpakComponent, {
    width: '600px',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data?data:''
  });
  return dialogRef.afterClosed()
}
