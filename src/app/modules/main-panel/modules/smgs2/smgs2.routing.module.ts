import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {Smgs2List} from "./smgs2-list/smgs2-list.component";
import {AuthGuard} from "../../../../service/auth/auth-guard";
import {Smgs2FormComponent} from "./smgs2-form/smgs2-form.component";

const routes: Routes = [
  {path: '', component: Smgs2List, canActivate: [AuthGuard]},
  {path: 'doc/newVag', component: Smgs2FormComponent, canActivate: [AuthGuard]},
  {path: 'doc/newCont', component: Smgs2FormComponent, canActivate: [AuthGuard]},
  {path: 'doc/:packHid/:smgsHid', component: Smgs2FormComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Smgs2RoutingModule {
}
