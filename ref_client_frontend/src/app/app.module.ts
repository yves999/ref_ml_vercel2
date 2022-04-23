import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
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

@NgModule({
  declarations: [
    AppComponent,
    ArborescenceComponent,
    ReferentielComponent,
    OngletsComponent,
    ContactsPartenairesComponent,
  ],
  imports: [
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    NgbModule,
    MatIconModule,
    MatTabsModule,
    MatTreeModule,
    MatTableModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
