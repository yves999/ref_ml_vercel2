import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})


export class MenuApiService {

      service: any;
      baseURL: string;

      constructor(private http: HttpClient) {

        let BACKEND_PORT = environment.backendConfiguration.PORT;
        let BACKEND_HOST = environment.backendConfiguration.HOST;

        this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;
      }

//getStatut

      getStatut(identifiant: any): Observable<any> {

        // console.log( 'identifiantgetStatut: ',identifiant)

        return this.http.get(`${this.baseURL}/backend/menu/statut/${identifiant}`)
      }


 //getNomPrenom
 
      getNomPrenom(identifiant: any): Observable<any> {

          // console.log( 'identifiantgetNomPrenom: ',identifiant)

          return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)
      }

 // remplissageJournalLog

      remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);
          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

      }  




}








// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class MenuApiService {

//   constructor() { }
// }
