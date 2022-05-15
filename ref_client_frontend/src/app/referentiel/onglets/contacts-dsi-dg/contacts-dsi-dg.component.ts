import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ContactPartenaire, ContactPartenaireOfTable } from '@sharedModels/contactPartenaire.models';
import { map, Observable, switchMap } from 'rxjs';
import { ReferentielInternalService } from '../../referentiel-internal.service';
import { ContactsDsiDgApiService } from './contacts-dsi-dg-api.service';

@Component({
  selector: 'app-contacts-dsi-dg',
  templateUrl: './contacts-dsi-dg.component.html',
  styleUrls: ['./contacts-dsi-dg.component.scss']
})
export class ContactsDsiDgComponent implements OnInit {

  selectedSocieteId: number = Infinity;
  selectedSocieteName$: Observable<string>;
  selectedFamilleName$: Observable<string>;
  selectedContactId: number = Infinity;

  contactFormAttributes: string[];
  displayedColumns: string[];
  contactsData: ContactPartenaireOfTable[];
  editingContractForm: FormGroup;
  contactsPartenairesApiService: any;

  constructor(
    private contactsDsiDgApiService: ContactsDsiDgApiService,
    private referentielInternalService: ReferentielInternalService,
    private formBuilder: FormBuilder,
  ) {

    this.referentielInternalService.selectedSocieteId$.subscribe(
      (selectedSocieteId: number) => this.selectedSocieteId = selectedSocieteId
    )
    this.selectedSocieteName$ = this.referentielInternalService.selectedSocieteName$;
    this.selectedFamilleName$ = this.referentielInternalService.selectedFamilleName$;

    this.contactFormAttributes = [
      "nom",
      "prenom",
      "fonction",
      "direction",
      "email",
      "telephoneMobile",
      "telephoneFixe",
      "probleme",
    ];

    this.displayedColumns = [... this.contactFormAttributes];
    this.displayedColumns.push("buttons");

    this.contactsData = [];

    this.editingContractForm = this.formBuilder.group({
      nom: "",
      prenom: "",
      fonction: "",
      direction: "",
      email: "",
      telephoneMobile: "",
      telephoneFixe: "",
      probleme: "",
    })

   }

  ngOnInit(): void {

    let contactsData$ = this.referentielInternalService.selectedSocieteId$.pipe(
      switchMap((selectedSocieteId: number) =>
        this.contactsDsiDgApiService.getContactsOfSociete(selectedSocieteId).pipe(
          map((contacts: ContactPartenaire[]) =>
            // Add a isInDatabaseParam
            contacts.map((contact: ContactPartenaire): ContactPartenaireOfTable => {
              let contactTable = {} as ContactPartenaireOfTable;
              contactTable = { ...contact, isInDatabase: true }
              return contactTable;
            })
          )
        )
      )
    )

    contactsData$.subscribe((contactsData: ContactPartenaireOfTable[]) => {
      this.contactsData = contactsData;
    });
  }

}
