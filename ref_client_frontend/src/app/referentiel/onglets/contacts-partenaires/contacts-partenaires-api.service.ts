import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@sharedModels/api.models';
import { ContactPartenaire, CreatedContactPartenaireOutput } from '@sharedModels/contactPartenaire.models';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ContactsPartenairesApiService {

  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    // this.baseURL = `/api`;

  }

  getContactsOfSociete(societeId: number): Observable<ContactPartenaire[]> {
    return this.http.get<ApiResponse<ContactPartenaire[]>>(
      `${this.baseURL}/backend/contactsPartenaires/contactsOfSociete/${societeId}`
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }




  getContactsOfSocieteAsc(societeId: number): Observable<ContactPartenaire[]> {
    return this.http.get<ApiResponse<ContactPartenaire[]>>(
      `${this.baseURL}/backend/contactsPartenaires/contactsOfSocieteAsc/${societeId}`
    )
      .pipe(
        map(response => response.data),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )   
  }



  getContactsOfSocieteDesc(societeId: number): Observable<ContactPartenaire[]> {
    return this.http.get<ApiResponse<ContactPartenaire[]>>(
      `${this.baseURL}/backend/contactsPartenaires/contactsOfSocieteDESC/${societeId}`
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
      `${this.baseURL}/backend/contactsPartenaires/${contactId}`
    )
  }

  updateContact(contactId: number, updatedContact: ContactPartenaire): Observable<Object> {
    return this.http.put(
      `${this.baseURL}/backend/contactsPartenaires/${contactId}`, updatedContact
    )
  }

  createContact(newContact: ContactPartenaire): Observable<number> {

    return this.http.post<ApiResponse<CreatedContactPartenaireOutput>>(
      `${this.baseURL}/backend/contactsPartenaires`, newContact
    )
      .pipe(
        map(response => response.data.createdContactId),
        catchError((error) => {
          console.error(error);
          return throwError(() => error);
        })
      )
  }


    //getStatut

    getStatut(identifiant: any): Observable<any> {

      // console.log( 'identifiantgetStatut: ',identifiant)
      
      return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
    }


    // getAllDataCommunicationDISI
    
 getAllDataCommunicationDISI(): Observable<any> {

     return this.http.get(`${this.baseURL}/backend/contactsPartenaires/allFieldsCommunicationDISI`)

  }


//getFamille

getFamille(idcible: any): Observable<any> {
  // console.log( 'idcible: ',idcible)      
  return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

}


   //getSociete

   getSociete(idcible: any): Observable<any> {

    // console.log( 'idcible: ',idcible)      
    return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

  }

   
    // getRecherche

    getRecherche(societeId: number): Observable<any> {

      console.log( 'societeId: ',societeId)      

      return this.http.get(`${this.baseURL}/backend/contactsPartenaires/getRecherche/${societeId}`);

    }


    // updatePartenaireInfomation

    updatePartenaireInfomation( societeId : number, updatedContact: ContactPartenaire): Observable<any> {

            
      console.log ("societeId_updatePartenaireInfomation : "  + societeId);

      return this.http.put(
        `${this.baseURL}/backend/contactsPartenaires/updatePartenaireInfomation/${societeId}`, updatedContact)
    }


    
    // remplissageHistoriquePage 

    remplissageHistoriquePage(page: any): Observable<any> {      
          
      let  params = new HttpParams().set('page', page);

      // console.log(" params: " + params);  

      return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

    } // remplissageHistoriquePage 

     

    
}









