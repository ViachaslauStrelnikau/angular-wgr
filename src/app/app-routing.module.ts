import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AuthComponent} from "./modules/auth/auth.component";
import {MainPanelComponent} from "./modules/main-panel/main-panel/main-panel.component";
import {AuthGuard} from "./service/auth/auth-guard";

const routes: Routes = [
  {path: '', component: MainPanelComponent, canActivate:[AuthGuard]},
  {path: 'auth', component: AuthComponent},
  {path: '**', component: MainPanelComponent, canActivate:[AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
