import {Component, Inject, Input, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {FileUploadData} from "./file-upload-data.model";
import {environment} from "../../../../../../environments/environment";
import {Icons} from "../../../../icons";

@Component({
  selector: 'app-file-upload-dialog',
  templateUrl: './file-upload-dialog.component.html',
  styleUrls: ['./file-upload-dialog.component.css']
})
export class FileUploadDialogComponent implements OnInit {

  @Input()
  title = 'fileUpload'
  // acceptedTypes = ['application/pdf']
  // multifile = true
  templateUrl=''
  icons=Icons;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: FileUploadData,
    private dialogRef: MatDialogRef<FileUploadDialogComponent>) {
    data.selectedFiles=[];
  }

  ngOnInit(): void {
    if(!this.data)
      return

    if (this.data.title)
      this.title = this.data?.title;
    // if (this.data.multifile!==undefined)
    //   this.multifile = this.data.multifile;
    // if (this.data.acceptedTypes)
    //   this.acceptedTypes = this.data.acceptedTypes;
    if(this.data.templateUrl)
      this.templateUrl=this.data.templateUrl;
  }

  onFileSelected(event: any): void {
    if (event.target.files) {
      this.data.selectedFiles = [...event.target.files];
    }
  }

  deleteFile(idx: number) {
    this.data.selectedFiles.splice(idx, 1);
  }

  upload() {

      this.dialogRef.close(this.data)
  }
  downloadTemplate(){
    if(this.templateUrl.length>0){
      window.open(environment.baseUrl+this.templateUrl,
        '_self','');
    }
  }

  protected readonly Icons = Icons;
}
export function openFileUploadDialog(dialog:MatDialog, data: FileUploadData){
  let uploadDialog = dialog.open(FileUploadDialogComponent, {
    width: '600px',
    data: data
  });

  return uploadDialog.afterClosed()
}
