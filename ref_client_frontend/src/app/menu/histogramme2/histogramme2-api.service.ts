import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class Exporthistogramme2ApiService {

      service: any;
      baseURL: string;

      constructor(private http: HttpClient) {

        let BACKEND_PORT = environment.backendConfiguration.PORT;
        let BACKEND_HOST = environment.backendConfiguration.HOST;

        this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;
      }

    //getUtilisateur
 
      getUtilisateur(): Observable<any> {        
          return this.http.get(`${this.baseURL}/backend/histogramme2/getUtilisateur`)
      }

      // getStatut

      getStatut(identifiant: any): Observable<any> {

         console.log( 'identifiantgetStatut: ',identifiant)
        
        return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)

      }  // getStatut


}








// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class MenuApiService {

//   constructor() { }
// }















// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class Histogramme2ApiService {

//   constructor() { }
// }
