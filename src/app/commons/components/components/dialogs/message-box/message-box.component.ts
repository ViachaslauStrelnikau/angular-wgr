import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog} from "@angular/material/dialog";

export interface MessageBoxData {
  title: string,
  text: string[]
}

@Component({
  selector: 'app-message-box',
  templateUrl: './message-box.component.html',
  styleUrls: ['./message-box.component.css']
})
export class MessageBoxComponent implements OnInit {
  title = 'title'
  text = ['text']

  constructor(@Inject(MAT_DIALOG_DATA) public data: MessageBoxData) {
    this.title = data.title;
    this.text = data.text;
  }

  ngOnInit(): void {
  }
}

export function showMessageBox(dialog: MatDialog, data: MessageBoxData) {
  dialog.open(MessageBoxComponent, {
    width: "50%",
    data: data
  });
}
