
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class RechercheFicheSuiviApiService {
  service: any;
  baseURL: string;


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }


    // getAllFamille

    getAllFamille(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheAction/getAllFamille`)    

    }

    
    // getAllOrigine

    getAllOrigine(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheAction/getAllOrigine`)    

    }

    // getAllResponsable

    getAllResponsable(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheAction/getAllResponsable`)    

    }

    // getAllEtat

    getAllEtat(): Observable<any> {

      return this.http.get(`${this.baseURL}/backend/rechercheFicheAction/getAllEtat`)    

    }

    // getRecherche

  getRecherche(famille:any,origine:any,responsable:any,etat:any): Observable<any> {       

    console.log(" famille: " + famille); 
    console.log(" origine: " + origine); 
    console.log(" responsable: " + responsable); 
    console.log(" etat: " + etat); 
    

    let  params = new HttpParams()
      .set('famille', famille)
      .set('origine', origine)
      .set('responsable', responsable)
      .set('etat', etat)
     
      console.log(" params: " + params); 

      return this.http.get(this.baseURL + '/backend/rechercheFicheAction/getRechercheSociete',{params});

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
// export class RechercheFicheActionApiService {

//   constructor() { }
// }
