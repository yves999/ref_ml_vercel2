import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IdentificationComponent } from './identification/identification.component';
import { MenuComponent } from './menu/menu.component';
import { ReferentielComponent } from './referentiel/referentiel.component';

const routes: Routes = [
  { path: 'identification', component:  IdentificationComponent },
  { path: 'referentiel', component: ReferentielComponent },
  { path: 'menu', component: MenuComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
