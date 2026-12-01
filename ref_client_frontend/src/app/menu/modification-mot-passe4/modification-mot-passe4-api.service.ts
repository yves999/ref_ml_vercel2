

import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class ModificationMotPasse4ApiService {
  service: any;
  baseURL: string


  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }

    // getRechercheMotDePasse

    getRechercheMotDePasse(identifiant:any): Observable<any> {       

      console.log(" identifiant: " + identifiant); 

      let  params = new HttpParams().set('identifiant', identifiant)               

      console.log(" params: " + params); 

      return this.http.get(this.baseURL + '/backend/modificationMotPasse/getRechercheMotDePasse',{params});

    }


    
  //  // modifMotDePasse

  // modifMotDePasse(identifiant:any,nouveauMotPasse:any): Observable<any> {       

  //   console.log(" identifiant: " + identifiant); 
  //   console.log(" nouveauMotPasse: " + nouveauMotPasse); 
    
    

  //   let  params = new HttpParams()
  //     .set('identifiant', identifiant)
  //     .set('nouveauMotPasse', nouveauMotPasse)
      
     
  //     console.log(" params: " + params); 

  //     return this.http.put(this.baseURL + '/backend/modificationMotPasse/modifMotDePasse',{params});

  // }


  // modifMotDePasse
      
  modifMotDePasse(data: any, identifiant:any): Observable<any> {

    console.log(" data: " + data); 

    console.log(" identifiant: " + identifiant); 

    return this.http.put(`${this.baseURL}/backend/modificationMotPasse/modifMotDePasse/${identifiant}`, data);

  }
// remplissageHistoriquePage 

     remplissageHistoriquePage(page: any): Observable<any> {      
            
        let  params = new HttpParams().set('page', page);
        return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageHistoriquePage`,{params});

      }   
      
      // remplissageJournalLog

      remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);
          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

      }  

      
      //getNomPrenom
 
      getNomPrenom(identifiant: any): Observable<any> {

              return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)
      }


       // remplissageHistorique 

      remplissageHistorique(data: any): Observable<any> {

          // console.log ('dataRemplissageHistorique: ' + data); 

          return this.http.post(`${this.baseURL}/backend/login/remplissageHistorique`, data);
          

        } // remplissageHistorique 


              
    // getNomUtilisateur

    getNomUtilisateur(identifiant: any): Observable<any> {      
        
          let  params = new HttpParams().set('identifiant', identifiant);

          // console.log(" params: " + params);                                                       

          return this.http.get(`${this.baseURL}/backend/login/getNomUtilisateur/`,{params});

    }  // getNomUtilisateur


}






// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ModificationMotPasseApiService {

//   constructor() { }
// }

















// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ModificationMotPasse4ApiService {

//   constructor() { }
// }
