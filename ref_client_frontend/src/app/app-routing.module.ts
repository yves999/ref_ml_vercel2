import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReferentielComponent } from './referentiel/referentiel.component';

const routes: Routes = [
  { path: 'referentiel', component: ReferentielComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
