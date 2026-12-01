

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ApiResponse } from '@sharedModels/api.models';


@Injectable({
  providedIn: 'root'
})
export class RechercheApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  //  getRecherche

  getRecherche(indCible: any): Observable<any> {
  
    // console.log ('indCible: ', indCible);
  
    return this.http.get(`${this.baseURL}/backend/recherche/${indCible}`);
    
  } //  getRecherche

  // remplissageHistoriquePage 
    
      remplissageHistoriquePage(page: any): Observable<any> {      
          
          let  params = new HttpParams().set('page', page);
  
          // console.log(" params_OngletsApiService: " + params); 
                                                      
  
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





} // export class RechercheApiService



