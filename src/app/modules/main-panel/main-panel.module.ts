import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MainPanelComponent} from "./main-panel/main-panel.component";
import {MaterialModule} from "../material/material.module";
import {MenuTreeComponent} from "./menu-tree/menu-tree.component";
import {TableComponent} from "./components/table/table.component";


@NgModule({
  declarations: [MainPanelComponent,
    MenuTreeComponent,
    TableComponent
  ],
  exports: [MainPanelComponent,MenuTreeComponent],
  imports: [
    CommonModule,
    MaterialModule
  ]
})
export class MainPanelModule {
}
