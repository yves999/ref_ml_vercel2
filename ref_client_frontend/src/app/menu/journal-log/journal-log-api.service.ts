



import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})


export class JournalLogApiService {
  service: any;
  baseURL: string;


   constructor(private http: HttpClient) {
  
     let BACKEND_PORT = environment.backendConfiguration.PORT;
     let BACKEND_HOST = environment.backendConfiguration.HOST;

     this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
   }
  
     // getAffichage

    getAffichage(): Observable<any> {                            

                      return this.http.get(this.baseURL + '/backend/journal-log/getAffichage');

    }      


    // getEffacer

    getEffacer(): Observable<any> {                             

                      return this.http.get(this.baseURL + '/backend/journal-log/getEffacer');

    }     

    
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
// export class JournalLogApiService {

//   constructor() { }
// }
