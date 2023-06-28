import {Directive, EventEmitter, Output, Renderer2, ViewChild, ViewContainerRef} from '@angular/core';
import {MatMenu} from "@angular/material/menu";
import {MatPaginator} from "@angular/material/paginator";

@Directive({
  selector: '[appCustomPagginator]'
})
export class CustomPagginatorDirective {

  @ViewChild('columnMenu')
  settingMenu!: MatMenu

  @Output()
  settingsClick= new EventEmitter<Event>();
  constructor(private paginator: MatPaginator, private viewContainerRef: ViewContainerRef, private renderer: Renderer2) { }

  ngAfterViewInit(): void {
    const navButton = this.renderer.createElement('button');

    const icon = this.renderer.createElement('mat-icon');
    this.renderer.setAttribute(navButton,'matMenuTriggerFor','columnMenu')
    // this.renderer.addClass(navButton, 'mat-icon-button');
    this.renderer.setStyle(navButton,'margin-left','40px');
    // this.renderer.setStyle(navButton,'height','20px');
    this.renderer.setStyle(navButton,'backgroundColor','lightgrey');
    // this.renderer.setStyle(navButton,'color','dimgrey');
    // this.renderer.setStyle(navButton,'border','1px dimgrey solid');
    this.renderer.setStyle(navButton,'border-radius','3px');
    this.renderer.setAttribute(navButton, 'ref', 'tableSettings');

    this.renderer.appendChild(icon, this.renderer.createText('settings'));
    this.renderer.addClass(icon, 'material-icons');
    this.renderer.appendChild(navButton, icon);

    this.renderer.listen(navButton, 'click', (event) => {
      this.settingsClick.emit(event);
    });
    this.renderer.appendChild(this.viewContainerRef.element.nativeElement, navButton);
  }
}
