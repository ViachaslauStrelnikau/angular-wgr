import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {Smgs2Component} from "./smgs2/smgs2.component";
import {AuthGuard} from "../../../../service/auth/auth-guard";

const routes: Routes = [
  {
    path: '', component: Smgs2Component, canActivate: [AuthGuard],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Smgs2RoutingModule {
}
