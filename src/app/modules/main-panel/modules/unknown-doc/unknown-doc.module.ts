import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnknownDocumentComponent } from './unknown-document/unknown-document.component';
import {RouterModule} from "@angular/router";
import {UnknownDocRoutingModule} from "./unknown-doc.routing.module";



@NgModule({
  declarations: [
    UnknownDocumentComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    UnknownDocRoutingModule
  ]
})
export class UnknownDocModule { }
