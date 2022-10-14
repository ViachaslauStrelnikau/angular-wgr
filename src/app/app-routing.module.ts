import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AuthComponent} from "./modules/auth/auth.component";

const routes: Routes = [
  {path: 'main', loadChildren:() => import('./modules/main-panel/main-panel.module').then(value => value.MainPanelModule)},
  {path: 'auth', component: AuthComponent},
  {path: '', component: AuthComponent}
  // {path: '**', redirectTo:'auth'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
