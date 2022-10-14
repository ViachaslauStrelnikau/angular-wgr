import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {AuthGuard} from "../../../../service/auth/auth-guard";
import {Aviso2Component} from "./aviso2/aviso2.component";

const routes: Routes = [
  {
    path: '', component: Aviso2Component, canActivate: [AuthGuard],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Aviso2RoutingModule {
}
