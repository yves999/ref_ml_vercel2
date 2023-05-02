import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
<<<<<<< HEAD
import { DeclarerContratsComponent } from './declarer-contrats/declarer-contrats.component';
import { GererActivitesComponent } from './gerer-activites/gerer-activites.component';
import { IdentificationComponent } from './identification/identification.component';
import { MenuComponent } from './menu/menu.component';
=======
import { IdentificationComponent } from './identification/identification.component';
>>>>>>> backup
import { ReferentielComponent } from './referentiel/referentiel.component';
import { RechercheComponent } from './header/recherche/recherche.component';
import { GestionUtilisateursComponent } from './gestion-utilisateurs/gestion-utilisateurs.component';
import { MenuSyntheseServicesComponent } from './menu-synthese-services/menu-synthese-services.component';
import { RechercheFicheSyntheseServicesComponent } from './recherche-fiche-synthese-services/recherche-fiche-synthese-services.component';

const routes: Routes = [
<<<<<<< HEAD
  { path: 'identification', component:  IdentificationComponent },
  { path: 'declarer-contrats', component:  DeclarerContratsComponent },
  { path: 'gerer-activites', component:  GererActivitesComponent },
  { path: 'referentiel', component: ReferentielComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'recherche', component: RechercheComponent },
  { path: 'gestion-utilisateurs', component:  GestionUtilisateursComponent },
  { path: 'menu-synthese-services', component:  MenuSyntheseServicesComponent },
  { path: 'recherche-fiche-synthese-services', component:  RechercheFicheSyntheseServicesComponent }
=======
  // { path: 'referentiel', component: ReferentielComponent },

  { path: 'identification', component:  IdentificationComponent },

  



>>>>>>> backup
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
