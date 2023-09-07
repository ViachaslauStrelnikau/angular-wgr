import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {NsiGng} from "../model/nsi-gng.model";
import {MatRadioChange} from "@angular/material/radio";
import {Column} from "../../table/model/column.model";
import {SelectionModel} from "@angular/cdk/collections";
import {NsiAbstractComponentComponent} from "../nsi-abstract-component.component";

@Component({
  selector: 'app-nsi-gng',
  templateUrl: './nsi-gng.component.html',
  styleUrls: ['./nsi-gng.component.css']
})
export class NsiGngComponent extends NsiAbstractComponentComponent{
  url = '/Nsi_gng_view.do'
  params = {"page": 1, "start": 0, "limit": 50, query: ""}
  selectedLang = 'pl'
  selectedLangs = []
  columns: Column[] = [];
  selModel = new SelectionModel<NsiGng>(false, [], true)

  private columnsSetUp() {
    this.columns = [
      {name: 'headerCodeNHM', dataIndex: 'code', width: 20, flex:1},
      {name: 'headerName', dataIndex: 'name', width: 20, flex:1},
    ]
    switch (this.selectedLang) {
      case 'pl':
        this.columns.push(
          {name: 'headerNamePl', dataIndex: 'namePl', width: 20, flex:1},
          {name: 'headerUwagi', dataIndex: 'uwagi', width: 20, flex:1}
        );
        break;
      case 'de':
        this.columns.push({name: 'headerNameDe', dataIndex: 'nameDe', width: 20, flex:1});
        break;
      case 'en':
        this.columns.push({name: 'headerNameEn', dataIndex: 'nameEn', width: 20, flex:1});
        break;
      case 'cz':
        this.columns.push({name: 'headerNameCz', dataIndex: 'nameCz', width: 20, flex:1});
        break;
    }
  }

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string, private dialogRef: MatDialogRef<NsiGngComponent>) {
    super();
    this.columnsSetUp();
    this.params = {...this.params, query: data}
  }

  onSearch(searchString: string) {
    this.params = {...this.params, query: searchString}
  }

  onModeLangChange(event: MatRadioChange) {
    // console.log('onModeLangChange', event)
    this.selectedLang = event.value;
    this.columnsSetUp();
  }

  select() {
    if (this.selModel.selected.length > 0)
      this.selectAndExit(this.selModel.selected[0]);
  }

  dblclick(rec: NsiGng) {
    this.selectAndExit(rec);
  }

  selectAndExit(record: NsiGng) {
    const rec = {...record},
      nzgrEu = [];
    for (const lang of this.selectedLangs) {
      const val: string = rec[`name${lang}`];
      if (val && val.length > 0)
        nzgrEu.push(val)
    }
    // console.log(nzgrEu.join("\n"));
    rec.nameEn = nzgrEu.join("\n");
    this.dialogRef.close(rec);
  }
}

export function openNsiGngSelectDialog(dialog: MatDialog, data: string | undefined) {
  let dialogRef = dialog.open(NsiGngComponent, {
    width: '70%',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: data ? data : ''
  });
  return dialogRef.afterClosed();
}
