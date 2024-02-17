import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {LangComboComponent} from "./components/lang-combo/lang-combo.component";
import {MaterialModule} from "../../modules/material/material.module";
import {TranslateModule} from "@ngx-translate/core";
import {TableComponent} from "./components/table/table.component";
import {ToolbarComponent} from "./components/toolbar/toolbar.component";
import {SearchFieldComponent} from "./components/search-field/search-field.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {NsiCargoDanComponent} from "./components/nsi/nsi-cargo-dan/nsi-cargo-dan.component";
import {NsiCarrierComponent} from "./components/nsi/nsi-carrier/nsi-carrier.component";
import {NsiEtsngComponent} from "./components/nsi/nsi-etsng/nsi-etsng.component";
import {YesNoDialogComponent} from "./components/dialogs/yesno-dialog/yes-no-dialog.component";
import {MessageBoxComponent} from "./components/dialogs/message-box/message-box.component";
import {FileUploadDialogComponent} from "./components/dialogs/file-upload-dialog/file-upload-dialog.component";
import {NsiFieldsOptComponent} from "./components/nsi/nsi-fields-opt/nsi-fields-opt.component";
import {NsiGngComponent} from "./components/nsi/nsi-gng/nsi-gng.component";
import {NsiManagementComponent} from "./components/nsi/nsi-managment/nsi-management.component";
import {NsiMassesComponent} from "./components/nsi/nsi-masses/nsi-masses.component";
import {NsiOtprComponent} from "./components/nsi/nsi-otpr/nsi-otpr.component";
import {NsiPlatelComponent} from "./components/nsi/nsi-platel/nsi-platel.component";
import {NsiStaComponent} from "./components/nsi/nsi-sta/nsi-sta.component";
import {NsiUpakComponent} from "./components/nsi/nsi-upak/nsi-upak.component";
import {PerevozFormTableComponent} from "./components/tables/perevoz-form-table/perevoz-form-table.component";
import {PlombsFormTableComponent} from "./components/tables/plombs-form-table/plombs-form-table.component";
import {Smgs2CargoFormTableComponent} from "./components/tables/smgs2-cargo-form-table/smgs2-cargo-form-table.component";
import {Smgs2PaymentFormTableComponent} from "./components/tables/smgs2-payment-form-table/smgs2-payment-form-table.component";
import {VagonFormTableComponent} from "./components/tables/vagon-form-table/vagon-form-table.component";
import { NsiComponentContainerComponent } from './components/nsi/nsi-component-container/nsi-component-container.component';
import { ColumnSorterComponent } from './components/table/column-sorter/column-sorter.component';
import {DragDropModule} from "@angular/cdk/drag-drop";
import {DirectivesModule} from "../../directives/directives.module";
import { CustomPagginatorDirective } from './components/table/custom-pagginator-directive/custom-pagginator.directive';
import {AbstractBaseComponent} from "./components/abstract-base-component/abstract-base-component";
import {NsiAbstractComponentComponent} from "./components/nsi/nsi-abstract-component.component";
import { AuthDialogComponent } from './components/dialogs/auth-dialog/auth-dialog.component';
import { UncheckToggleButtonDirectiveDirective } from './components/toolbar/uncheck-toggle-button-directive.directive';


@NgModule({
  declarations: [
    LangComboComponent,
    AbstractBaseComponent,
    NsiAbstractComponentComponent,
    TableComponent,
    ToolbarComponent,
    SearchFieldComponent,
    YesNoDialogComponent,
    MessageBoxComponent,
    FileUploadDialogComponent,
    NsiCargoDanComponent,
    NsiCarrierComponent,
    NsiEtsngComponent,
    NsiFieldsOptComponent,
    NsiGngComponent,
    NsiManagementComponent,
    NsiMassesComponent,
    NsiOtprComponent,
    NsiPlatelComponent,
    NsiStaComponent,
    NsiUpakComponent,
    PerevozFormTableComponent,
    PlombsFormTableComponent,
    Smgs2CargoFormTableComponent,
    Smgs2PaymentFormTableComponent,
    VagonFormTableComponent,
    NsiComponentContainerComponent,
    ColumnSorterComponent,
    CustomPagginatorDirective,
    AuthDialogComponent,
    UncheckToggleButtonDirectiveDirective,
  ],
  imports: [
    CommonModule,
    MaterialModule,
    TranslateModule,
    FormsModule,
    DragDropModule,
    DirectivesModule,
    ReactiveFormsModule
  ],
  exports: [
    LangComboComponent,
    TableComponent,
    ToolbarComponent,
    SearchFieldComponent,
    YesNoDialogComponent,
    MessageBoxComponent,
    FileUploadDialogComponent,
    NsiCargoDanComponent,
    NsiCarrierComponent,
    NsiEtsngComponent,
    NsiFieldsOptComponent,
    NsiGngComponent,
    NsiManagementComponent,
    NsiMassesComponent,
    NsiOtprComponent,
    NsiPlatelComponent,
    NsiStaComponent,
    NsiUpakComponent,
    PerevozFormTableComponent,
    PlombsFormTableComponent,
    Smgs2CargoFormTableComponent,
    Smgs2PaymentFormTableComponent,
    VagonFormTableComponent
  ]
})
export class ComponentsModule {
}
