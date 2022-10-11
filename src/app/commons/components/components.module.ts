import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {LangComboComponent} from "./components/lang-combo/lang-combo.component";
import {MaterialModule} from "../../modules/material/material.module";
import {TranslateModule} from "@ngx-translate/core";



@NgModule({
  declarations: [
    LangComboComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    TranslateModule
  ],
  exports:[LangComboComponent]
})
export class ComponentsModule { }
