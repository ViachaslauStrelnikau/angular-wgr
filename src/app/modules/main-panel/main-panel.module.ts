import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MainPanelComponent} from "./main-panel/main-panel.component";
import {MaterialModule} from "../material/material.module";
import {MenuTreeComponent} from "./menu-tree/menu-tree.component";
import {RouterModule} from "@angular/router";
import {MainPanelRoutingModule} from "./main-panel-routing.module";
import {ComponentsModule} from "../../commons/components/components.module";
import {TranslateModule} from "@ngx-translate/core";
import { HomeComponent } from './components/home/home.component';
import {PipesModule} from "../../pipes/pipes.module";
import {DirectivesModule} from "../../directives/directives.module";


@NgModule({
  declarations: [MainPanelComponent,
    MenuTreeComponent,
    HomeComponent
  ],
  exports: [MainPanelComponent,MenuTreeComponent],
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    MainPanelRoutingModule,
    ComponentsModule,
    TranslateModule,
    PipesModule,
    DirectivesModule
  ]
})
export class MainPanelModule {
}
