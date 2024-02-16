import {Directive, HostListener} from '@angular/core';
import {MatButtonToggle} from "@angular/material/button-toggle";

/**
 * removes check from toggle button
 */
@Directive({
  selector: '[uncheckToggleButtonDirective]'
})
export class UncheckToggleButtonDirectiveDirective {

  constructor(private host:MatButtonToggle) { }


  @HostListener('click')
  mouseenter() {
    this.host.checked=false;
  }

}
