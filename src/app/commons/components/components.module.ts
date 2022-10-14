import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {LangComboComponent} from "./components/lang-combo/lang-combo.component";
import {MaterialModule} from "../../modules/material/material.module";
import {TranslateModule} from "@ngx-translate/core";
import {TableComponent} from "./components/table/table.component";
import {ToolbarComponent} from "./components/toolbar/toolbar.component";


@NgModule({
  declarations: [
    LangComboComponent,
    TableComponent,
    ToolbarComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    TranslateModule
  ],
  exports: [
    LangComboComponent,
    TableComponent,
    ToolbarComponent
  ]
})
export class ComponentsModule {
}
