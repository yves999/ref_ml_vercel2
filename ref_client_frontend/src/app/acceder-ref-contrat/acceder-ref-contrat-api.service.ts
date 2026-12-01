

import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})


export class AccederRefContratApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  // getAllDataIndicateurFamille

  getAllDataIndicateurFamille(): Observable<any> {
    return this.http.get(`${this.baseURL}/backend/accederRefContrat/indicateurFamille`)
  } // getAllDataIndicateurFamille


    // get Societe

    getSociete(familleCible: any): Observable<any> {      
     
      let  params = new HttpParams().set('familleCible', familleCible);

      // console.log(" params: " + params); 
                                                   

      return this.http.get(`${this.baseURL}/backend/accederRefContrat/indicateurSociete/`,{params});

   } // get Societe

   //  compteur Societe

  compteurSociete(indicateurCible: any): Observable<any> {      
     
    let  params = new HttpParams().set('indicateurCible', indicateurCible);

    // console.log(" params: " + params); 
                                                 

    return this.http.get(`${this.baseURL}/backend/accederRefContrat/indicateurCompteur`,{params});

   } //  compteur Societe

   
    // get Famille

    getFamille(societeCible: any): Observable<any> {      

      let  params = new HttpParams().set('societeCible', societeCible);

      // console.log(" params: " + params);                                                     

      return this.http.get(`${this.baseURL}/backend/accederRefContrat/indicateurFamille2`,{params});

    } // get Famille



   // getId

   getId(indicateurCible: any): Observable<any> {      

        let  params = new HttpParams().set('indicateurCible', indicateurCible);

        // console.log(" params: " + params); 
                                                      

        return this.http.get(`${this.baseURL}/backend/accederRefContrat/indicateurId`,{params});

  } // getId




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
// export class AccederRefContratApiService {

//   constructor() { }
// }
