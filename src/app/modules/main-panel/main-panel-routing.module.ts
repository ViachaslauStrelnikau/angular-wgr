import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {MainPanelComponent} from "./main-panel/main-panel.component";
import {AuthGuard} from "../../service/auth/auth-guard";

const routes: Routes = [
  {
    path: '', component: MainPanelComponent, canActivate: [AuthGuard],
    children: []
  },
  {path: '**', component: MainPanelComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainPanelRoutingModule {
}
