import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MainPanelComponent} from "./main-panel/main-panel.component";
import {MaterialModule} from "../material/material.module";
import {MenuTreeComponent} from "./menu-tree/menu-tree.component";
import {TableComponent} from "./components/table/table.component";
import {ToolbarComponent} from "./components/toolbar/toolbar.component";
import {RouterModule} from "@angular/router";
import {MainPanelRoutingModule} from "./main-panel-routing.module";
import {ComponentsModule} from "../../commons/components/components.module";
import {TranslateModule} from "@ngx-translate/core";


@NgModule({
  declarations: [MainPanelComponent,
    MenuTreeComponent,
    TableComponent,
    ToolbarComponent
  ],
  exports: [MainPanelComponent,MenuTreeComponent],
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    MainPanelRoutingModule,
    ComponentsModule,
    TranslateModule
  ]
})
export class MainPanelModule {
}
