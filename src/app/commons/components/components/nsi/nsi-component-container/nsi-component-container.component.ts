import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-nsi-component-container',
  templateUrl: './nsi-component-container.component.html',
  styleUrls: ['./nsi-component-container.component.css']
})
export class NsiComponentContainerComponent implements OnInit {

  @Input()
  title:string='';
  @Input()
  toolbar2line=false;
  constructor() { }

  ngOnInit(): void {
  }

}
