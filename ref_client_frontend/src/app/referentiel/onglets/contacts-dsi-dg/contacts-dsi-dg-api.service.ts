import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse } from '@sharedModels/api.models';
// import { ContactDsiDg, CreatedContactDsiDgOutput } from '@sharedModels/contactPartenaire.models';
import { ContactDsiDg, CreatedContactDsiDgOutput } from '@sharedModels/contactsDsiDg.models';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ContactsDsiDgApiService {

  baseURL: string;

  constructor(private http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

   }

  //  getContactsOfSociete

   getContactsOfSociete(societeId: number): Observable<ContactDsiDg[]> {
        return this.http.get<ApiResponse<ContactDsiDg[]>>(
          `${this.baseURL}/backend/contactsDsiDg/contactsOfSociete/${societeId}`
        )
          .pipe(
            map(response => response.data),
            catchError((error) => {
              console.error(error);
              return throwError(() => error);
            })
          )  

    } //  getContactsOfSociete

    // getContactsOfSocieteAsc

    getContactsOfSocieteAsc(societeId: number): Observable<ContactDsiDg[]> {
      return this.http.get<ApiResponse<ContactDsiDg[]>>(
        `${this.baseURL}/backend/contactsDsiDg/contactsOfSocieteAsc/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )   
    }  // getContactsOfSocieteAsc

//  getContactsOfSocieteDesc

    getContactsOfSocieteDesc(societeId: number): Observable<ContactDsiDg[]> {
      return this.http.get<ApiResponse<ContactDsiDg[]>>(
        `${this.baseURL}/backend/contactsDsiDg/contactsOfSocieteDESC/${societeId}`
      )
        .pipe(
          map(response => response.data),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )   
    } //  getContactsOfSocieteDesc

    //  deleteContact

    deleteContact(contactId: number): Observable<Object>  {
      return this.http.delete(
        `${this.baseURL}/backend/contactsDsiDg/${contactId}`
      )
    }  //  deleteContact

    // updateContact

    updateContact(contactId: number, updatedContact: ContactDsiDg): Observable<Object> {
      return this.http.put(
        `${this.baseURL}/backend/contactsDsiDg/${contactId}`, updatedContact
      )
    } // updateContact

    // createContact
  
    createContact(newContact: ContactDsiDg): Observable<number> {
      return this.http.post<ApiResponse<CreatedContactDsiDgOutput>>(
        `${this.baseURL}/backend/contactsDsiDg`, newContact
      )
        .pipe(
          map(response => response.data.createdContactId),
          catchError((error) => {
            console.error(error);
            return throwError(() => error);
          })
        )
    } 
    // createContact
    
    // getStatut

    getStatut(identifiant: any): Observable<any> {

      // console.log( 'identifiantgetStatut: ',identifiant)
      
      return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

    } // getStatut


      // getAbonnement
    
      getAbonnement(): Observable<any> {

        return this.http.get(`${this.baseURL}/backend/contactsDsiDg/abonnement`)

      }  // getAbonnement
    
          


//getFamille

getFamille(idcible: any): Observable<any> {

  // console.log( 'idcible: ',idcible)      
  return this.http.get(`${this.baseURL}/backend/partenaires/getFamille/${idcible}`);

}  // getAbonnement
    

      
    // getSociete

    getSociete(idcible: any): Observable<any> {

      // console.log( 'idcible: ',idcible)      
      return this.http.get(`${this.baseURL}/backend/partenaires/getSociete/${idcible}`);

    }  // getSociete
          
    // getRecherche

    getRecherche(societeId: number): Observable<any> {

      // console.log( 'societeId: ',societeId)      

      return this.http.get(`${this.baseURL}/backend/contactsDsiDg/getRecherche/${societeId}`);

    }   // getRecherche

   // updatePartenaireInfomation

   updatePartenaireInfomation( societeId : number, updatedContact: ContactDsiDg): Observable<any> {
            
        // console.log ("societeId_updatePartenaireInfomation : "  + societeId);

        return this.http.put(
            `${this.baseURL}/backend/contactsDsiDg/updatePartenaireInfomation/${societeId}`, updatedContact)
    }   // updatePartenaireInfomation
        
     // remplissageHistoriquePage 

      remplissageHistoriquePage(page: any): Observable<any> {      
            
        let  params = new HttpParams().set('page', page);

        // console.log(" params: " + params);  

        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

      } // remplissageHistoriquePage 

       // remplissageJournalLog

      remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);
          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

      }   // remplissageJournalLog

      // getNomPrenom
 
      getNomPrenom(identifiant: any): Observable<any> {

              return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

      } // getNomPrenom

}  // export class ContactsDsiDgApiService
