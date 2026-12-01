import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})

export class Commentaire2ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

 // getRecherche

 getRecherche(): Observable<any> {  
   
    return this.http.get(`${this.baseURL}/backend/commentaire2/getRecherche`);
    
  }

  // deleteCommentaire2

  deleteCommentaire2(id: number): Observable<Object>  {

    return this.http.delete(
      `${this.baseURL}/backend/commentaire2/${id}`
    )
  }

  // deleteCommentaire2Pj

  deleteCommentaire2Pj(id: number): Observable<Object>  {

    return this.http.delete(
      `${this.baseURL}/backend/commentaire2/deleteCommentaire2Pj/${id}`
    )
  }

 // getRechercheNbFichesCommNonTraitee

  getRechercheNbFichesComNonTraitee(): Observable<any> {  

        return this.http.get(`${this.baseURL}/backend/commentaire2/getRechercheNbFichesComNonTraitee`);
        
  }

  // remplissageHistoriquePage 

   remplissageHistoriquePage(page: any): Observable<any> {      
            
        let  params = new HttpParams().set('page', page);

        // console.log(" params: " + params);  

        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

   } // remplissageHistoriquePage 

   //getNomPrenom
 
    getNomPrenom(identifiant: any): Observable<any> {

              return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

    }  //getNomPrenom

   // remplissageJournalLog

   remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);
          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

   }  // remplissageJournalLog


   
    // getStatut

          getStatut(identifiant: any): Observable<any> {

            // console.log( 'identifiantgetStatut: ',identifiant)
            
            return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

          }  // getStatut



}









// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Commentaire2ApiService {

//   constructor() { }
// }
