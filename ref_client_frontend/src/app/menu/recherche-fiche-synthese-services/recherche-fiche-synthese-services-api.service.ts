import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})

export class RechercheFicheSyntheseServicesApiService {

  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
  }


  
    // getAllFrequence

    getAllFrequence(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllFrequence`)    

    } // getAllFrequence

    // getAllType

    getAllType(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllType`) 

    } // getAllType


     // getAllFamille

     getAllFamille(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllFamille`)   

    }  // getAllFamille

    // getAllSens

    getAllSens(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheSyntheseServices/getAllSens`)   

    }  // getAllFamille


    // getRecherche

  getRecherche(frequence:any,type:any,famille:any,sens:any): Observable<any> {       

    // console.log(" famille: " + famille);                
    // console.log ("frequence: " + frequence);
    // console.log ("type: " + type);
    // console.log ("sens: " + sens);


    let  params = new HttpParams()
                      .set('famille', famille)
                      .set('frequence', frequence)
                      .set('type', type)
                      .set('sens', sens);

    // console.log(" params: " + params); 

    return this.http.get(this.baseURL + '/backend/rechercheFicheSyntheseServices/getRechercheSociete',{params});

  }  // getRecherche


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


} // export class RechercheFicheSyntheseServicesApiService



