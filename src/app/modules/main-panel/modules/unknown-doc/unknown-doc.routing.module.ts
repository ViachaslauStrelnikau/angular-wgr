import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {UnknownDocumentComponent} from "./unknown-document/unknown-document.component";
import {AuthGuard} from "../../../../service/auth/auth-guard";

const routes: Routes = [
  {
    path: '', component: UnknownDocumentComponent, canActivate: [AuthGuard],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UnknownDocRoutingModule {
}
