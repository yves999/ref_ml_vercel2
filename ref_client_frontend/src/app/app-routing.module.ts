import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeclarerContratsComponent } from './declarer-contrats/declarer-contrats.component';
import { GererActivitesComponent } from './gerer-activites/gerer-activites.component';
import { IdentificationComponent } from './identification/identification.component';
import { MenuComponent } from './menu/menu.component';
import { ReferentielComponent } from './referentiel/referentiel.component';
import { RechercheComponent } from './header/recherche/recherche.component';
import { GestionUtilisateursComponent } from './gestion-utilisateurs/gestion-utilisateurs.component';

const routes: Routes = [
  { path: 'identification', component:  IdentificationComponent },
  { path: 'declarer-contrats', component:  DeclarerContratsComponent },
  { path: 'gerer-activites', component:  GererActivitesComponent },
  { path: 'referentiel', component: ReferentielComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'recherche', component: RechercheComponent },
  { path: 'gestion-utilisateurs', component:  GestionUtilisateursComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
