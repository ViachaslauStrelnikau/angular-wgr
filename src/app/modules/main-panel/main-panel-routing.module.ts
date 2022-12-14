import {RouterModule, Routes} from "@angular/router";
import {NgModule} from "@angular/core";
import {MainPanelComponent} from "./main-panel/main-panel.component";
import {AuthGuard} from "../../service/auth/auth-guard";
import {HomeComponent} from "./components/home/home.component";

const routes: Routes = [
  {
    path: '', component: MainPanelComponent, canActivate: [AuthGuard],
    children: [
      {path:'',component:HomeComponent},
      {path:':project/:route/smgs2',loadChildren:()=>import('./modules/smgs2/smgs2.module').then(value => value.Smgs2Module)},
      {path:':project/:route/smgs2/doc/:packHid/:smgsHid',loadChildren:()=>import('./modules/smgs2/smgs2.module').then(value => value.Smgs2Module)},
      {path:':project/:route/aviso2',loadChildren:()=>import('./modules/aviso2/aviso2.module').then(value => value.Aviso2Module)},
      {path: 'unknown', loadChildren:() => import('./modules/unknown-doc/unknown-doc.module').then(value => value.UnknownDocModule)},
      {path:'**',redirectTo:'unknown'}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainPanelRoutingModule {
}
