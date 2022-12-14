import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {HighlightPipe} from "./pipes/highlight/highlight.pipe";
import {Smgs2PaymentPipe} from "./pipes/smgs2-payment/smgs2-payment.pipe";
import {Smgs2CargoG15Pipe} from "./pipes/smgs2-cargo-g15/smgs2-cargo-g15.pipe";



@NgModule({
  declarations: [HighlightPipe,Smgs2PaymentPipe,Smgs2CargoG15Pipe],
  imports: [
    CommonModule
  ],
  exports:[HighlightPipe,Smgs2PaymentPipe,Smgs2CargoG15Pipe]
})
export class PipesModule { }
