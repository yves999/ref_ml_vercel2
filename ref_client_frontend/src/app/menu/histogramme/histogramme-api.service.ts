import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HistogrammeApiService
 {
  http: any;
  baseURL: any;

  constructor() { }

  
        // getStatut
  
        getStatut(identifiant: any): Observable<any> {
  
          // console.log( 'identifiantgetStatut: ',identifiant)
          
          return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
  
        }  // getStatut

}
