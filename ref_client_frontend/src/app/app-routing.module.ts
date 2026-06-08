import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeclarerContratsComponent } from './declarer-contrats/declarer-contrats.component';
import { GererActivitesComponent } from './gerer-activites/gerer-activites.component';
import { IdentificationComponent } from './identification/identification.component';

import { MenuComponent } from './menu/menu.component';



import { PartenairesComponent } from './referentiel/onglets/partenaires/partenaires.component';

import { ReferentielComponent } from './referentiel/referentiel.component';
import { RechercheComponent } from './header/recherche/recherche.component';
import { GestionUtilisateursComponent } from './gestion-utilisateurs/gestion-utilisateurs.component';
import { MenuSyntheseServicesComponent } from './menu-synthese-services/menu-synthese-services.component';
import { RechercheFicheContactsPartenairesComponent } from './menu/recherche-fiche-contacts-partenaires/recherche-fiche-contacts-partenaires.component';
import { RechercheFicheContactsDsiDgComponent } from './menu/recherche-fiche-contacts-dsi-dg/recherche-fiche-contacts-dsi-dg.component';
import { RechercheFicheContratsSignesComponent } from './menu/recherche-fiche-contrats-signes/recherche-fiche-contrats-signes.component';
import { RechercheFichePartenaireComponent } from './menu/recherche-fiche-partenaire/recherche-fiche-partenaire.component';
import { RechercheFicheSuiviComponent } from './menu/recherche-fiche-suivi/recherche-fiche-suivi.component';
import { RechercheFicheActionComponent } from './menu/recherche-fiche-action/recherche-fiche-action.component';
import { RechercheFicheSyntheseServicesComponent } from './menu/recherche-fiche-synthese-services/recherche-fiche-synthese-services.component';
import { RechercheFichePersonnaliseeComponent } from './menu/recherche-fiche-personnalisee/recherche-fiche-personnalisee.component';
import { ModificationMotPasseComponent } from './menu/modification-mot-passe/modification-mot-passe.component';
import { ModificationMotPasse4Component } from './menu/modification-mot-passe4/modification-mot-passe4.component';
import { ManuelComponent } from './menu/manuel/manuel.component';
import { CommentaireComponent } from './commentaire/commentaire.component';
import { Commentaire2Component } from './commentaire2/commentaire2.component';
import { Commentaire3Component } from './commentaire3/commentaire3.component';
import { ExportdonneesComponent} from './menu/exportdonnees/exportdonnees.component';
import { ExportdonneescontratComponent} from './menu/exportdonnees/exportdonneescontrat/exportdonneescontrat.component';
import { ExportdonneesindicateurComponent} from './menu/exportdonnees/exportdonneesindicateur/exportdonneesindicateur.component';
import { ExportdonneescontactspartenairesComponent } from './menu/exportdonnees/exportdonneescontactspartenaires/exportdonneescontactspartenaires.component';
import { ExportdonneescontactsdsidgComponent } from './menu/exportdonnees/exportdonneescontactsdsidg/exportdonneescontactsdsidg.component';
import { ExportdonneessuiviComponent } from './menu/exportdonnees/exportdonneessuivi/exportdonneessuivi.component';
import { ExportdonneessuiviactionsComponent } from './menu/exportdonnees/exportdonneessuiviactions/exportdonneessuiviactions.component';
import { ExportdonneessyntheseservicesComponent } from './menu/exportdonnees/exportdonneessyntheseservices/exportdonneessyntheseservices.component';
import { OperationexcelComponent } from './menu/operationexcel/operationexcel.component';
import { Operationexcel2Component } from './menu/operationexcel2/operationexcel2.component';
import { Operationexcel3Component } from './menu/operationexcel3/operationexcel3.component';
import { Operationexcel4Component } from './menu/operationexcel4/operationexcel4.component';
import { LoginComponent } from './login/login.component';
import { Operationexcel5Component } from './menu/operationexcel5/operationexcel5.component';
import { Operationexcel6Component } from './menu/operationexcel6/operationexcel6.component';
import { AccederRefContratComponent } from './acceder-ref-contrat/acceder-ref-contrat.component';
import { HistogrammeComponent} from './menu/histogramme/histogramme.component';
import { Histogramme2Component} from './menu/histogramme2/histogramme2.component';
import { Histogramme3Component} from './menu/histogramme3/histogramme3.component';
import { JournalLogComponent} from './menu/journal-log/journal-log.component';




const routes: Routes = [
  // { path: '', component: LoginComponent },
  { path: 'identification', component: LoginComponent },
  // { path: 'identification', component:  IdentificationComponent },
  // { path: 'identification', component:  MenuComponent },
  { path: 'declarer-contrats', component:  DeclarerContratsComponent },
  { path: 'gerer-activites', component:  GererActivitesComponent },
  { path: 'referentiel', component: ReferentielComponent },

  { path: 'menu', component: MenuComponent },

  { path: 'partenaires', component: PartenairesComponent },

  
  { path: 'recherche', component: RechercheComponent },
  { path: 'gestion-utilisateurs', component:  GestionUtilisateursComponent },
  { path: 'menu-synthese-services', component:  MenuSyntheseServicesComponent },
  { path: 'recherche-fiche-synthese-services', component:  RechercheFicheSyntheseServicesComponent },
  { path: 'recherche-fiche-contacts-partenaires', component:  RechercheFicheContactsPartenairesComponent },
  { path: 'recherche-fiche-contacts-dsi-dg', component:  RechercheFicheContactsDsiDgComponent },
  { path: 'recherche-fiche-contrats-signes', component:  RechercheFicheContratsSignesComponent},
  { path: 'recherche-fiche-partenaire', component:  RechercheFichePartenaireComponent },
  { path: 'recherche-fiche-suivi', component:  RechercheFicheSuiviComponent },  
  { path: 'recherche-fiche-action', component:  RechercheFicheActionComponent }, 
  { path: 'recherche-fiche-personnalisee', component:  RechercheFichePersonnaliseeComponent }, 
  { path: 'modification-mot-passe', component:  ModificationMotPasseComponent }, 
  { path: 'modification-mot-passe4', component:  ModificationMotPasse4Component }, 
  { path: 'manuel', component:  ManuelComponent },
  { path: 'commentaire', component:  CommentaireComponent },
  { path: 'commentaire2', component:  Commentaire2Component },
  { path: 'commentaire3', component:  Commentaire3Component },
  { path: 'exportdonnees', component:  ExportdonneesComponent },
  { path: 'exportdonneescontrat', component:  ExportdonneescontratComponent },
  { path: 'exportdonneesindicateur', component:  ExportdonneesindicateurComponent },
  { path: 'exportdonneescontactspartenaires', component:  ExportdonneescontactspartenairesComponent },
  { path: 'exportdonneescontactsdsidg', component:  ExportdonneescontactsdsidgComponent },
  { path: 'exportdonneessuivi', component:  ExportdonneessuiviComponent },
  { path: 'exportdonneessuiviactions', component:  ExportdonneessuiviactionsComponent },
  { path: 'exportdonneessyntheseservices', component:  ExportdonneessyntheseservicesComponent },
  { path: 'operationexcel', component:  OperationexcelComponent },
  { path: 'operationexcel2', component:  Operationexcel2Component },
  { path: 'operationexcel3', component:  Operationexcel3Component },
  { path: 'operationexcel4', component:  Operationexcel4Component },
  { path: 'login', component: LoginComponent },
  { path: 'operationexcel5', component:  Operationexcel5Component },
  { path: 'operationexcel6', component:  Operationexcel6Component },
  { path: 'acceder-ref-contrat', component:  AccederRefContratComponent },
  { path: 'histogramme', component:  HistogrammeComponent },
  { path: 'histogramme2', component:  Histogramme2Component },
  { path: 'histogramme3', component:  Histogramme3Component },
  { path: 'journal-log', component:  JournalLogComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
