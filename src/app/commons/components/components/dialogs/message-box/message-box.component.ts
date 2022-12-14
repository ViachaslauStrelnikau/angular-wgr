import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA} from "@angular/material/dialog";

@Component({
  selector: 'app-message-box',
  templateUrl: './message-box.component.html',
  styleUrls: ['./message-box.component.css']
})
export class MessageBoxComponent implements OnInit {
  title = 'title'
  text = ['text']

  constructor(@Inject(MAT_DIALOG_DATA) public data: { title: string, text: string[] }) {
    this.title = data.title;
    this.text = data.text;
  }

  ngOnInit(): void {
  }
}
