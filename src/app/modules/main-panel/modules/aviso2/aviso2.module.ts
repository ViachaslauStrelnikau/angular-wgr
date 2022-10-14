import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Aviso2Component } from './aviso2/aviso2.component';
import {ComponentsModule} from "../../../../commons/components/components.module";
import {RouterModule} from "@angular/router";
import {Aviso2RoutingModule} from "./aviso2.routing.module";



@NgModule({
  declarations: [
    Aviso2Component
  ],
  imports: [
    CommonModule,
    ComponentsModule,
    RouterModule,
    Aviso2RoutingModule,
  ]
})
export class Aviso2Module { }
