import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Smgs2List } from './smgs2-list/smgs2-list.component';
import {RouterModule} from "@angular/router";
import {Smgs2RoutingModule} from "./smgs2.routing.module";
import {ComponentsModule} from "../../../../commons/components/components.module";
import {G1formComponent} from "./forms/g1form/g1form.component";
import {MaterialModule} from "../../../material/material.module";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {G4formComponent} from "./forms/g4form/g4form.component";
import {G6formComponent} from "./forms/g6form/g6form.component";
import {G22formComponent} from "./forms/g22form/g22form.component";
import {G23formComponent} from "./forms/g23form/g23form.component";
import {G24formComponent} from "./forms/g24form/g24form.component";
import {DialogModule} from "@angular/cdk/dialog";
import {PlombsFormComponent} from "./forms/plombs-form/plombs-form.component";
import {VgctgrFormComponent} from "./forms/vgctgr-form/vgctgr-form.component";
import {VgctgrVgDetailsComponent} from "./forms/vgctgr-form/vgctgr-vg-details/vgctgr-vg-details.component";
import {G24TreeComponent} from "./forms/g24form/g24-tree/g24-tree.component";
import {G24FileUploadComponent} from "./forms/g24form/g24-file-upload/g24-file-upload.component";
import {G24DetailsComponent} from "./forms/g24form/g24-details/g24-details.component";
import {PlombsTreeComponent} from "./forms/plombs-form/plombs-tree/plombs-tree.component";
import {PlombDetailsComponent} from "./forms/plombs-form/plomb-details/plomb-details.component";
import {VgctgrCtDetailsComponent} from "./forms/vgctgr-form/vgctgr-ct-details/vgctgr-ct-details.component";
import {VgctgrDangrDetailsComponent} from "./forms/vgctgr-form/vgctgr-dangr-details/vgctgr-dangr-details.component";
import {VgctgrGrDetailsComponent} from "./forms/vgctgr-form/vgctgr-gr-details/vgctgr-gr-details.component";
import {VgctgrTreeComponent} from "./forms/vgctgr-form/vgctgr-tree/vgctgr-tree.component";
import {Smgs2FormComponent} from "./smgs2-form/smgs2-form.component";
import {DragDropModule} from "@angular/cdk/drag-drop";
import {G23formItemComponent} from "./forms/g23form/g23form-item/g23form-item.component";
import {G22formItemComponent} from "./forms/g22form/g22form-item/g22form-item.component";
import {G6formItemComponent} from "./forms/g6form/g6form-item/g6form-item.component";
import {TranslateModule, TranslatePipe} from "@ngx-translate/core";


@NgModule({
  declarations: [
    Smgs2List,
    G1formComponent,
    G4formComponent,
    G6formComponent,
    G6formItemComponent,
    G22formComponent,
    G22formItemComponent,
    G23formComponent,
    G23formItemComponent,
    G24formComponent,
    PlombsFormComponent,
    VgctgrFormComponent,
    VgctgrVgDetailsComponent,
    G24TreeComponent,
    G24FileUploadComponent,
    G24DetailsComponent,
    PlombsTreeComponent,
    PlombDetailsComponent,
    VgctgrCtDetailsComponent,
    VgctgrDangrDetailsComponent,
    VgctgrGrDetailsComponent,
    VgctgrTreeComponent,
    Smgs2FormComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    Smgs2RoutingModule,
    ComponentsModule,
    MaterialModule,
    ReactiveFormsModule,
    DialogModule,
    FormsModule,
    DragDropModule,
    TranslateModule
  ],
  exports: [
    Smgs2FormComponent,
    Smgs2List
  ],
  providers: [TranslatePipe]
})
export class Smgs2Module { }
