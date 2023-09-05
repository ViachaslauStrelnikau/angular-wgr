import {Component, Inject, Input, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog} from "@angular/material/dialog";
import {CimSmgsDocs} from "../../../../../../../model/docs/cimsmgs-docs";
import {
  FileUploadData
} from "../../../../../../../commons/components/components/dialogs/file-upload-dialog/file-upload-data.model";
import {
  openNsiDieldOptSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-fields-opt/nsi-fields-opt.component";
import {NsiFieldOpts} from "../../../../../../../commons/components/components/nsi/model/nsi-field-opts.model";

@Component({
  selector: 'app-g24-file-upload',
  templateUrl: './g24-file-upload.component.html',
  styleUrls: ['./g24-file-upload.component.css']
})
export class G24FileUploadComponent implements OnInit {

  // Префикс перевод. Принимает значение <Имя Объекта>.
  translatePrefix:string='smgs2-g24form.'

  doc: CimSmgsDocs = new CimSmgsDocs();

  constructor(
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: FileUploadData,
  ) {
  }

  ngOnInit(): void {
    this.doc = (<CimSmgsDocs>this.data.object)
  }

  selectFieldOpt() {
    openNsiDieldOptSelectDialog(this.dialog, '').subscribe(
      (value: NsiFieldOpts) => {
        if (value) {
          // console.log('value', value)
          this.doc.ncas = value.nsiFNcas;
          this.doc.text = value.nsiFDesc;
          this.doc.text2 = value.nsiFDsc2;
        }
      });
  }
}
