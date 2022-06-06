import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IdentificationComponent } from './identification/identification.component';
import { ReferentielComponent } from './referentiel/referentiel.component';

const routes: Routes = [
  // { path: 'referentiel', component: ReferentielComponent },

  { path: 'identification', component:  IdentificationComponent },

  



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
