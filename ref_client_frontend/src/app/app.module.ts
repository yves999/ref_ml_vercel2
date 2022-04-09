import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTreeModule } from '@angular/material/tree';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ArborescenceComponent } from './referentiel/arborescence/arborescence.component';
import { ReferentielComponent } from './referentiel/referentiel.component';
import { InformationIndicateursComponent } from './referentiel/information-indicateurs/information-indicateurs.component';

@NgModule({
  declarations: [
    AppComponent,
    ReferentielComponent,
    ArborescenceComponent,
    InformationIndicateursComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    BrowserAnimationsModule,
    MatTabsModule,
    MatTreeModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
