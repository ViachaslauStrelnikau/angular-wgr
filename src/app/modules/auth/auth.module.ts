import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AuthComponent} from "./auth.component";
import {MaterialModule} from "../material/material.module";
import {ReactiveFormsModule} from "@angular/forms";
import {DirectivesModule} from "../../directives/directives.module";
import {ComponentsModule} from "../../commons/components/components.module";
import {TranslateModule} from "@ngx-translate/core";

@NgModule({
  declarations: [
    AuthComponent
  ],
  exports: [
    AuthComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    DirectivesModule,
    ComponentsModule,
    TranslateModule
  ]
})
export class AuthModule { }
