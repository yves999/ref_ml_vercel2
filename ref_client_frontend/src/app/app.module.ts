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
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
