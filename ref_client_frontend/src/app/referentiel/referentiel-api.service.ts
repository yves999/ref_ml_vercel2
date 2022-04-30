import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@sharedModels/api.models';
import { Contact, CreatedContactOutput } from '@sharedModels/contact.models';
import { Famille, SocietesParId } from '@sharedModels/societe.models';
import { BehaviorSubject, catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ReferentielApiService {

  baseURL: string;
  societesByIdSource = new BehaviorSubject<SocietesParId>({});
  societesById = this.societesByIdSource.asObservable();

  constructor(private http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  getArborescenceData(): Observable<Famille[]> {

    return this.http.get<ApiResponse<Famille[]>>(
      `${this.baseURL}/societes/societesParFamille`,
    )
    .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
    )
  }

  getSocietesParId(): Observable<SocietesParId> {
    return this.http.get<ApiResponse<SocietesParId>>(
      `${this.baseURL}/societes/societesParId`,
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

  storeSocietesById(societesById: SocietesParId): void {
    this.societesByIdSource.next(societesById);
  }

  // Contacts functions
  getContactsOfSociete(societeId: number): Observable<Contact[]> {
    return this.http.get<ApiResponse<Contact[]>>(
      `${this.baseURL}/contacts/contactsOfSociete/${societeId}`
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }

  deleteContact(contactId: number): Observable<Object>  {
    return this.http.delete(
      `${this.baseURL}/contacts/${contactId}`
    )
  }

  updateContact(contactId: number, updatedContact: Contact): Observable<Object> {
    return this.http.put(
      `${this.baseURL}/contacts/${contactId}`, updatedContact
    )
  }

  createContact(newContact: Contact): Observable<number> {

    return this.http.post<ApiResponse<CreatedContactOutput>>(
      `${this.baseURL}/contacts`, newContact
    )
      .pipe(
        map(response => response.data.createdContactId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }
}

