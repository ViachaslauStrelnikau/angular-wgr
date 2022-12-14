import {RouterModule, Routes} from "@angular/router";
import {Smgs2List} from "./smgs2-list.component";
import {AuthGuard} from "../../../../../service/auth/auth-guard";
import {NgModule} from "@angular/core";

const routes: Routes = [
  {
    path: '', component: Smgs2List, canActivate: [AuthGuard],
    children: []
  },
  {path: '**', component: Smgs2List, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class Smgs2RoutingModule {
}
