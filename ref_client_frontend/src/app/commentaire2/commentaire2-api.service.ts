


import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';



// import { Injectable } from '@angular/core';
// import { HttpClient,HttpParams } from '@angular/common/http';
// import { catchError, map, Observable, throwError } from 'rxjs';
// import { environment } from 'src/environments/environment';

// @Injectable({



@Injectable({
  providedIn: 'root'
})


export class Commentaire2ApiService {

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {
  
    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }



 getRecherche(): Observable<any> {  

    console.log ('getRecherche ');
   
    return this.http.get(`${this.baseURL}/backend/commentaire2/getRecherche`);
    
  }

}





// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Commentaire2ApiService {

//   constructor() { }
// }
