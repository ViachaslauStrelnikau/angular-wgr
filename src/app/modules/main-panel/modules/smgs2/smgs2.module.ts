import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Smgs2Component } from './smgs2/smgs2.component';
import {RouterModule} from "@angular/router";
import {Smgs2RoutingModule} from "./smgs2.routing.module";
import {ComponentsModule} from "../../../../commons/components/components.module";



@NgModule({
  declarations: [
    Smgs2Component
  ],
  imports: [
    CommonModule,
    RouterModule,
    Smgs2RoutingModule,
    ComponentsModule
  ]
})
export class Smgs2Module { }
