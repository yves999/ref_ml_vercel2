
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ApiResponse } from '@sharedModels/api.models';

const httpOptions = { headers : new HttpHeaders({'Content-Type' : 'application/json' }) };



@Injectable({
  providedIn: 'root'
})

export class LoginApiService { 

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {

    let BACKEND_PORT = environment.backendConfiguration.PORT;
    let BACKEND_HOST = environment.backendConfiguration.HOST;

    this.baseURL = `http://${BACKEND_HOST}:${BACKEND_PORT}`;

  }

  // checkUtilisateurExistance (ancienne version)

  // checkUtilisateurExistance(data:any): Observable<Boolean> {

  //   // Initialize Params Object
  //   let params = new HttpParams();

  //   // Begin assigning parameters
  //   params = params.append('identifiant', data.identifiant);
    

  //   return this.http.get<ApiResponse<Boolean>>(
  //     `${ this.baseURL}/backend/login/utilisateurExists`,
  //     { params: params }
  //   )
  //   .pipe(
  //     map(response => response.data),
  //     catchError((error) => {
  //       console.error(error);
  //       return throwError(() => error);
  //     })
  //   )

  // } // checkUtilisateurExistance


  
  checkUtilisateurExistance(data:any): Observable<Boolean> {

    // Initialize Params Object
    let params = new HttpParams();

    // Begin assigning parameters
    params = params.append('identifiant', data.identifiant);
    params = params.append('motDePasse', data.motDePasse);

    return this.http.get<ApiResponse<Boolean>>(
      `${ this.baseURL}/backend/identifiants/utilisateurExists`,
      { params: params }
    )
    .pipe(
      map(response => response.data),
      catchError((error) => {
        console.error(error);
        return throwError(() => error);
      })
    )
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

         
    // getPrenomUtilisateur

    getPrenomUtilisateur(identifiant: any): Observable<any> {      
        
      let  params = new HttpParams().set('identifiant', identifiant);

      // console.log(" params: " + params); 
                                                  

      return this.http.get(`${this.baseURL}/backend/login/getPrenomUtilisateur/`,{params});

    }  // getPrenomUtilisateur
    
      // getNomPrenom
 
      getNomPrenom(identifiant: any): Observable<any> {

              // let  params = new HttpParams().set('identifiant', identifiant);

              // return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom`,{params});

              return this.http.get(`${this.baseURL}/backend/menu/getNomPrenom/${identifiant}`)

      }  // getNomPrenom


      // remplissageJournalLog

      remplissageJournalLog(log: any): Observable<any> {      
            
          let  params = new HttpParams().set('log', log);
          return this.http.get(`${this.baseURL}/backend/declarerContrats/remplissageJournalLog`,{params});

      }  // remplissageJournalLog


}







// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class LoginApiService {

//   constructor() { }
// }


