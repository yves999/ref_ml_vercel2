
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})

export class RechercheFicheContratsSignesApiService {
  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }

   // getTypeEngagement

    getTypeEngagement(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContratsSignes/getTypeEngagement`)    

    }

     // getTypeEngagement

     getConclu(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContratsSignes/getConclu`)    

     }

     // getEcheance

     getEcheance(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheContratsSignes/getEcheance`)    

    }

     // getAllFamille

     getAllFamille(): Observable<any> {

       return this.http.get(`${this.baseURL}/backend/rechercheFicheContratsSignes/getAllFamille`)    

     }

        // getRecherche

        getRecherche(typeEngagement:any,conclu:any,echeance:any,famille:any): Observable<any> {       

          console.log(" typeEngagement: " + typeEngagement); 
              console.log(" conclu: " + conclu); 
              console.log(" echeance: " + echeance); 
              console.log(" famille: " + famille); 
              
            
            // return this.http.get(`${this.baseURL}/backend/rechercheFicheContactsPartenaires/getRechercheSociete/${nom},${prenom},${fonction},${famille},${direction}`);
      
          let  params = new HttpParams()
            .set('typeEngagement', typeEngagement)
            .set('conclu', conclu)
            .set('echeance', echeance)
            .set('famille', famille);      
      
          console.log(" params: " + params); 
  
          return this.http.get(this.baseURL + '/backend/rechercheFicheContratsSignes/getRechercheSociete',{params});
  
       }

        // remplissageHistoriquePage 

        remplissageHistoriquePage(page: any): Observable<any> {      
                
          let  params = new HttpParams().set('page', page);

          console.log(" params: " + params);  

          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

        } // remplissageHistoriquePage 



}























// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class RechercheFicheContratsSignesApiService {

//   constructor() { }
// }
