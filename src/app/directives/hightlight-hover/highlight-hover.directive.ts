import {Directive, ElementRef, HostListener, Renderer2} from '@angular/core';

@Directive({
  selector: '[appHighlightHover]'
})
export class HighlightHoverDirective {

  constructor(private element: ElementRef, private renderer:Renderer2) {
  }

  @HostListener('mouseenter')
  mouseenter() {
      this.renderer.setStyle(this.element.nativeElement,'backgroundColor',"rgba(169, 169, 169, 0.34)");
  }

  @HostListener('mouseleave')
  mouseleave() {
    this.renderer.setStyle(this.element.nativeElement,'backgroundColor','transparent');
  }
}
