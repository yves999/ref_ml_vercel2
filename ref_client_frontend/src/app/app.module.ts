import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTreeModule } from '@angular/material/tree';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ArborescenceComponent } from './referentiel/arborescence/arborescence.component';
import { ContactsPartenairesComponent } from './referentiel/onglets/contacts-partenaires/contacts-partenaires.component';
import { OngletsComponent } from './referentiel/onglets/onglets.component';
import { ReferentielComponent } from './referentiel/referentiel.component';
import { HeaderComponent } from './header/header.component';
import { ContactsDsiDgComponent } from './referentiel/onglets/contacts-dsi-dg/contacts-dsi-dg.component';
import { PartenairesComponent } from './referentiel/onglets/partenaires/partenaires.component';

import { MenuComponent } from './menu/menu.component';




import { IdentificationApiService } from './identification/identification-api.service';
import { IdentificationComponent } from './identification/identification.component';
import { GererActivitesComponent } from './gerer-activites/gerer-activites.component';
import { DeclarerContratsComponent } from './declarer-contrats/declarer-contrats.component';
import { SuiviComponent } from './referentiel/onglets/suivi/suivi.component';
import { ContratSigneClientComponent } from './referentiel/onglets/contrat-signe-client/contrat-signe-client.component';
import { SuiviActionsComponent } from './referentiel/onglets/suivi-actions/suivi-actions.component';
import { SyntheseServicesComponent } from './referentiel/onglets/synthese-services/synthese-services.component';
import { SuiviActions2Component } from './referentiel/onglets/suivi-actions2/suivi-actions2.component';

// import {MatFormFieldModule} from '@angular/material/form-field';

// import {MatButtonModule, MatCheckboxModule} from '@angular/material';

// import { MyFormComponent } from './my-form/my-form.component';

import {MatSelectModule} from '@angular/material/select';
import { RechercheComponent } from './header/recherche/recherche.component';
import { GestionUtilisateursComponent } from './gestion-utilisateurs/gestion-utilisateurs.component';
import { MenuSyntheseServicesComponent } from './menu-synthese-services/menu-synthese-services.component';
import { RechercheFicheContactsPartenairesComponent } from './menu/recherche-fiche-contacts-partenaires/recherche-fiche-contacts-partenaires.component';
import { RechercheFicheContactsDsiDgComponent } from './menu/recherche-fiche-contacts-dsi-dg/recherche-fiche-contacts-dsi-dg.component';
import { RechercheFicheContratsSignesComponent } from './menu/recherche-fiche-contrats-signes/recherche-fiche-contrats-signes.component';
import { RechercheFichePartenaireComponent } from './menu/recherche-fiche-partenaire/recherche-fiche-partenaire.component';
import { RechercheFicheSuiviComponent } from './menu/recherche-fiche-suivi/recherche-fiche-suivi.component';
import { RechercheFicheSyntheseServicesComponent } from './menu/recherche-fiche-synthese-services/recherche-fiche-synthese-services.component';
import { RechercheFicheActionComponent } from './menu/recherche-fiche-action/recherche-fiche-action.component';
import { RechercheFichePersonnaliseeComponent } from './menu/recherche-fiche-personnalisee/recherche-fiche-personnalisee.component';
import { ModificationMotPasseComponent } from './menu/modification-mot-passe/modification-mot-passe.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { ManuelComponent } from './menu/manuel/manuel.component';
import { CommentaireComponent } from './commentaire/commentaire.component';
import { Commentaire2Component } from './commentaire2/commentaire2.component';
import { Commentaire3Component } from './commentaire3/commentaire3.component';
import { ExportdonneesComponent } from './menu/exportdonnees/exportdonnees.component';
import { ExportdonneescontratComponent } from './menu/exportdonnees/exportdonneescontrat/exportdonneescontrat.component';
import { ExportdonneesindicateurComponent } from './menu/exportdonnees/exportdonneesindicateur/exportdonneesindicateur.component';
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
import { HistogrammeComponent } from './menu/histogramme/histogramme.component';

import { NgChartsModule } from 'ng2-charts';
import { Histogramme2Component } from './menu/histogramme2/histogramme2.component';
import { Histogramme3Component } from './menu/histogramme3/histogramme3.component';
import { JournalLogComponent } from './menu/journal-log/journal-log.component';
import { ModificationMotPasse4Component } from './menu/modification-mot-passe4/modification-mot-passe4.component';




@NgModule({
  declarations: [
    AppComponent,
    ArborescenceComponent,
    GererActivitesComponent,
    IdentificationComponent,
    ReferentielComponent,
    OngletsComponent,
    ContactsPartenairesComponent,
    HeaderComponent,
    ContactsDsiDgComponent,
    PartenairesComponent,
    MenuComponent,
    DeclarerContratsComponent,
    SuiviComponent,
    ContratSigneClientComponent,
    SuiviActionsComponent,
    SyntheseServicesComponent,
    SuiviActions2Component,
    RechercheComponent,
    GestionUtilisateursComponent,
    MenuSyntheseServicesComponent,
    RechercheFicheSyntheseServicesComponent,
    RechercheFicheContactsPartenairesComponent,
    RechercheFicheContactsDsiDgComponent,
    RechercheFicheContratsSignesComponent,
    RechercheFichePartenaireComponent,
    RechercheFicheSuiviComponent,
    RechercheFicheActionComponent,
    RechercheFichePersonnaliseeComponent,
    ModificationMotPasseComponent,
    ManuelComponent,
    CommentaireComponent,
    Commentaire2Component,
    Commentaire3Component,
    ExportdonneesComponent,
    ExportdonneescontratComponent,
    ExportdonneesindicateurComponent,
    ExportdonneescontactspartenairesComponent,
    ExportdonneescontactsdsidgComponent,
    ExportdonneessuiviComponent,
    ExportdonneessuiviactionsComponent,    
    ExportdonneessyntheseservicesComponent,
    OperationexcelComponent,
    Operationexcel2Component,
    Operationexcel3Component,
    Operationexcel4Component,
    LoginComponent,  
    Operationexcel5Component,
    Operationexcel6Component,
    AccederRefContratComponent,
    HistogrammeComponent,
    Histogramme2Component,  
    Histogramme3Component,
    JournalLogComponent,
    ModificationMotPasse4Component,
   
    
   
   
    
  ],


  imports: [
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    HttpClientModule,
    NgbModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatTabsModule,
    MatTreeModule,
    MatTableModule,
    ReactiveFormsModule,
    MatSelectModule,
    PdfViewerModule,
    NgChartsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
