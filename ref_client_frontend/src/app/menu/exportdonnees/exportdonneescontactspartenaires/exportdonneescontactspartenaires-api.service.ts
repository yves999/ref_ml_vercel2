// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ExportdonneescontactspartenairesApiService {

//   constructor() { }
// }



import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})


export class ExportdonneescontactspartenairesApiService {
  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
    
  }



   // getRecherche

      getRecherche(): Observable<any> {    

            return this.http.get(this.baseURL + '/backend/exportDonneesContactsPartenaires/getRecherche');
  
      }

 }

