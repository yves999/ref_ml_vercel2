import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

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
    NgbModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
