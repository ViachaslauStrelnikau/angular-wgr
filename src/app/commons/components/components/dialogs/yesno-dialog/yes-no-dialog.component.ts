import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

@Component({
  selector: 'app-yesno-dialog',
  templateUrl: './yes-no-dialog.component.html',
  styleUrls: ['./yes-no-dialog.component.css']
})
export class YesNoDialogComponent implements OnInit {

  title = 'title'
  text = 'text'

  constructor(@Inject(MAT_DIALOG_DATA) public data: { title: string, text: string }, private dialogRef: MatDialogRef<YesNoDialogComponent>) {
    this.title = data.title;
    this.text = data.text;
  }

  ngOnInit(): void {
  }

  okHandler() {
    this.dialogRef.close('Ok');
  }

}
