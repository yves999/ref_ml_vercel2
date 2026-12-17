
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

  
  // sendMail(expediteur: string, destinataire: string, sujet: string, arg3: string) {
  //   throw new Error('Method not implemented.');
  // } 

  service: any;
  baseURL: string;

  constructor(private http: HttpClient) {


    console.log ("Nadal: " );


      // let BACKEND_PORT = environment.backendConfiguration.PORT;
    // let BACKEND_HOST = environment.backendConfiguration.HOST;

    

    //  console.log ("BACKEND_PORT: " + BACKEND_PORT );

    //  console.log ("BACKEND_HOST: " + BACKEND_HOST );

    //   console.log ("environment.production_login-api.service: " + environment.production );


      // console.log ("environment.development_login-api.service : " + environment.development


      
    // this.baseURL = "";

      //  this.baseURL = environment.production
      // ? ''
      // : `http://${BACKEND_HOST}:${BACKEND_PORT}`;


      // this.baseURL = `http://localhost:443`;

    //  this.baseURL = `http://localhost`;

    //  this.baseURL = `https://refmlvercel2.vercel.app:443`;

      // console.log ("this.baseURL: " + this.baseURL );

      // this.baseURL = environment.production
      //   ? 'https://refmlvercel2.vercel.app'
      //   : `http://${BACKEND_HOST}:${BACKEND_PORT}`;

    // this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;


    // let BACKEND_PORT = 443;
    // let BACKEND_HOST = 'refmlvercel2.vercel.app';

      // this.baseURL = `https://${BACKEND_HOST}:${BACKEND_PORT}`;

      //  let BACKEND_HOST = `localhost`;


      // this.baseURL = `http://${BACKEND_HOST}`;


    const BACKEND_HOST = environment.backendConfiguration.HOST;
    const BACKEND_PORT = environment.backendConfiguration.PORT;

    this.baseURL = environment.production ? "" : `http://${BACKEND_HOST}:${BACKEND_PORT}`;


       console.log ("this.baseURL: " + this.baseURL );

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

  //  checkUtilisateurExistance
    
  checkUtilisateurExistance(data:any): Observable<Boolean> {

    // Initialize Params Object
    let params = new HttpParams();

    // Begin assigning parameters
    params = params.append('identifiant', data.identifiant);
    params = params.append('motDePasse', data.motDePasse);

    return this.http.get<ApiResponse<Boolean>>(
      `${this.baseURL}/backend/identifiants/utilisateurExists`,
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

      
    // getMotPasse

    getMotPasse(identifiantCible: any): Observable<any> {
      
      console.log ('identifiantCible: ', identifiantCible );

      return this.http.get(`${this.baseURL}/backend/identifiants/utilisateurMotPasse/${identifiantCible}`);

    } // getMotPasse

    
    // sendMail

    sendMail(expediteurCible: any,destinataireCible: any,sujetCible: any,messageCible: any): Observable<any> {
          
            console.log ('expediteurCibleSendMail: ', expediteurCible );

            console.log ('destinataireCibleSendMail: ', destinataireCible );

            console.log ('sujetCibleSendMail: ', sujetCible);

            console.log ('messageCibleSendMail: ', messageCible );

            // const email = {to: expediteurCible, subject: sujetCible, htmlbody: messageCible};

            const email = {from: expediteurCible, to: destinataireCible, subject: sujetCible, htmlbody: messageCible};



             // return this.http.put(`${this.baseURL}/backend/identifiants/mail/${expediteurCible},${destinataireCible},${sujetCible},${messageCible}`, email);

             return this.http.put( this.baseURL + '/backend/identifiants/mail/', email);
        
    }



}







// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class LoginApiService {

//   constructor() { }
// }


