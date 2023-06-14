import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightHoverDirective } from './hightlight-hover/highlight-hover.directive';


@NgModule({
  declarations: [
    HighlightHoverDirective
  ],
  imports: [
    CommonModule
  ],
  exports: [
    HighlightHoverDirective
  ]
})
export class DirectivesModule { }
