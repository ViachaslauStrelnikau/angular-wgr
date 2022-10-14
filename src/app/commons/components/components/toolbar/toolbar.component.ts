import {Component, Input, OnInit} from '@angular/core';
import {Button} from "../../../../model/Button.model";

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css']
})
export class ToolbarComponent implements OnInit {
  @Input()
  buttons:Button[]=[]
  @Input()
  prefix=''

  constructor() { }

  ngOnInit(): void {
  }

}
